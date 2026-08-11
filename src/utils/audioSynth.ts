/**
 * Web Audio API Synthesizer for Odia Bus Radio
 * Handles ambient bus engine, road noise, rain drops, bus horn,
 * and fallback musical synthesizer streams when external audio files aren't loaded.
 */

const ODIA_PHONETIC_MAP: Record<string, string> = {
  'କଟକ': 'Cuttack',
  'ଭୁବନେଶ୍ୱର': 'Bhubaneswar',
  'ବାଦାମବାଡ଼ି': 'Badambadi',
  'ଏକ୍ସପ୍ରେସ୍': 'Express',
  'ପୁରୀ': 'Puri',
  'ସମ୍ବଲପୁର': 'Sambalpur',
  'ଟିକେଟ୍': 'Ticket',
  'ନିଅନ୍ତୁ': 'niantu',
  'ଆସନ୍ତୁ': 'aasantu',
  'ଭାଇ': 'Bhai',
  'କେଉଁଠି': 'kouthi',
  'ଯିବେ': 'jibe',
  'ଚୁପଚାପ୍': 'chupchap',
  'ବସନ୍ତୁ': 'basantu',
  'ଗାଡ଼ି': 'gaadi',
  'ଛାଡ଼ିଲା': 'chhadila',
  'ଭାଇମାନେ': 'bhaimane',
  'ଆଗକୁ': 'aagaku',
  'ଯାଆନ୍ତୁ': 'yaantu',
  'ପଛରେ': 'pachhare',
  'ସିଟ୍': 'seat',
  'ଖାଲି': 'khali',
  'ଅଛି': 'achhi',
  'ଆଉ': 'aau',
  'ଦୁଇଟା': 'duita',
  'ଦୁଆର': 'Duara',
  'ପାଖରେ': 'paakhare',
  'ଠିଆ': 'thia',
  'ହୁଅନ୍ତୁ': 'huantu',
  'ନାହିଁ': 'naahi',
  'ଭିତରକୁ': 'bhitaraku',
  'ପରବର୍ତ୍ତୀ': 'parabartti',
  'ଷ୍ଟପ୍ରେ': 'stop re',
  'ଓହ୍ଲାଇବାକୁ': 'ohlai baaku',
  'ପ୍ରସ୍ତୁତ': 'prastuta',
  'ଭାଡ଼ା': 'bhaada',
  'ରେଡି': 'ready',
  'ରଖନ୍ତୁ': 'rakhantu',
  'ମାଷ୍ଟର': 'Master',
  'କ୍ୟାଣ୍ଟିନ୍': 'Canteen',
  'ଛକ': 'Chhak',
  'ରାଜମହଲ': 'Rajmahal',
  'ଫ୍ଲାଏଓଭର': 'Flyover',
  'ଲିଙ୍ଗରାଜ': 'Lingaraj',
  'ମନ୍ଦିର': 'Mandira',
  'ରୋଡ୍': 'Road',
  'ଜୟଦେବ': 'Jayadev',
  'ବିହାର': 'Vihar',
  'ଜଙ୍କସନ୍': 'Junction',
  'କଳିଙ୍ଗ': 'Kalinga',
  'ଷ୍ଟାଡିୟମ୍': 'Stadium',
  'କିଟ୍': 'KIIT',
  'ସ୍କୋୟାର': 'Square',
  'ପଟିଆ': 'Patia',
  'ବରମୁଣ୍ଡା': 'Baramunda',
  'ଟର୍ମିନାଲ୍': 'Terminal',
  'ସ୍ୱାଗତ': 'Swagatam',
  'ଯାତ୍ରା': 'Yatra',
  'ଓଡ଼ିଆ': 'Odia',
  'ବସ୍': 'Bus'
};

function getPhoneticUtteranceText(text: string): string {
  let result = text;
  Object.keys(ODIA_PHONETIC_MAP).forEach((odiaKey) => {
    result = result.replaceAll(odiaKey, ODIA_PHONETIC_MAP[odiaKey]);
  });
  return result;
}

class BusAudioEngine {
  private ctx: AudioContext | null = null;
  private engineGain: GainNode | null = null;
  private engineOsc1: OscillatorNode | null = null;
  private engineOsc2: OscillatorNode | null = null;
  
  private roadGain: GainNode | null = null;
  private roadNoiseNode: AudioBufferSourceNode | null = null;

  private rainGain: GainNode | null = null;
  private rainNoiseNode: AudioBufferSourceNode | null = null;

  private musicSynthGain: GainNode | null = null;
  private musicOsc: OscillatorNode | null = null;
  private isMusicSynthPlaying = false;
  private musicSynthInterval: number | null = null;

  private analyserNode: AnalyserNode | null = null;

  public initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public getContext(): AudioContext | null {
    return this.ctx;
  }

  public getAnalyser(): AnalyserNode | null {
    if (!this.ctx) return null;
    if (!this.analyserNode) {
      this.analyserNode = this.ctx.createAnalyser();
      this.analyserNode.fftSize = 64;
    }
    return this.analyserNode;
  }

  // --- ENGINE HUM ---
  public setEngine(enabled: boolean, volume: number = 0.3) {
    this.initContext();
    if (!this.ctx) return;

    if (enabled) {
      if (!this.engineGain) {
        this.engineGain = this.ctx.createGain();
        this.engineGain.gain.value = volume;

        // Low frequency diesel engine rumble (dual oscillator for beat frequency)
        this.engineOsc1 = this.ctx.createOscillator();
        this.engineOsc1.type = 'sawtooth';
        this.engineOsc1.frequency.setValueAtTime(52, this.ctx.currentTime); // ~52 Hz idle rumble

        this.engineOsc2 = this.ctx.createOscillator();
        this.engineOsc2.type = 'triangle';
        this.engineOsc2.frequency.setValueAtTime(104, this.ctx.currentTime);

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(180, this.ctx.currentTime);

        this.engineOsc1.connect(filter);
        this.engineOsc2.connect(filter);
        filter.connect(this.engineGain);
        this.engineGain.connect(this.ctx.destination);

        this.engineOsc1.start();
        this.engineOsc2.start();
      } else {
        this.engineGain.gain.setTargetAtTime(volume, this.ctx.currentTime, 0.1);
      }
    } else {
      if (this.engineGain) {
        this.engineGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.1);
        setTimeout(() => {
          this.engineOsc1?.stop();
          this.engineOsc2?.stop();
          this.engineGain?.disconnect();
          this.engineGain = null;
        }, 150);
      }
    }
  }

  // --- ROAD & WIND NOISE ---
  public setRoadNoise(enabled: boolean, volume: number = 0.25) {
    this.initContext();
    if (!this.ctx) return;

    if (enabled) {
      if (!this.roadGain) {
        this.roadGain = this.ctx.createGain();
        this.roadGain.gain.value = volume;

        // Pink noise buffer
        const bufferSize = this.ctx.sampleRate * 2;
        const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.96900 * b2 + white * 0.1538520;
          b3 = 0.86650 * b3 + white * 0.3104856;
          b4 = 0.55000 * b4 + white * 0.5329522;
          b5 = -0.7616 * b5 - white * 0.0168980;
          output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
          output[i] *= 0.05;
          b6 = white * 0.115926;
        }

        this.roadNoiseNode = this.ctx.createBufferSource();
        this.roadNoiseNode.buffer = noiseBuffer;
        this.roadNoiseNode.loop = true;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(320, this.ctx.currentTime);
        filter.Q.setValueAtTime(0.8, this.ctx.currentTime);

        this.roadNoiseNode.connect(filter);
        filter.connect(this.roadGain);
        this.roadGain.connect(this.ctx.destination);

        this.roadNoiseNode.start();
      } else {
        this.roadGain.gain.setTargetAtTime(volume, this.ctx.currentTime, 0.1);
      }
    } else {
      if (this.roadGain) {
        this.roadGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.1);
        setTimeout(() => {
          this.roadNoiseNode?.stop();
          this.roadGain?.disconnect();
          this.roadGain = null;
        }, 150);
      }
    }
  }

  // --- RAIN SOUND ---
  public setRainSound(enabled: boolean, volume: number = 0.3) {
    this.initContext();
    if (!this.ctx) return;

    if (enabled) {
      if (!this.rainGain) {
        this.rainGain = this.ctx.createGain();
        this.rainGain.gain.value = volume;

        const bufferSize = this.ctx.sampleRate * 2;
        const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          output[i] = (Math.random() * 2 - 1) * 0.1;
        }

        this.rainNoiseNode = this.ctx.createBufferSource();
        this.rainNoiseNode.buffer = noiseBuffer;
        this.rainNoiseNode.loop = true;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'highpass';
        filter.frequency.setValueAtTime(1000, this.ctx.currentTime);

        this.rainNoiseNode.connect(filter);
        filter.connect(this.rainGain);
        this.rainGain.connect(this.ctx.destination);

        this.rainNoiseNode.start();
      } else {
        this.rainGain.gain.setTargetAtTime(volume, this.ctx.currentTime, 0.1);
      }
    } else {
      if (this.rainGain) {
        this.rainGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.1);
        setTimeout(() => {
          this.rainNoiseNode?.stop();
          this.rainGain?.disconnect();
          this.rainGain = null;
        }, 150);
      }
    }
  }

  // --- BUS AIR HORN (Poo-Pooo!) ---
  public playHorn() {
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const hornGain = this.ctx.createGain();
    hornGain.gain.setValueAtTime(0, now);
    hornGain.gain.linearRampToValueAtTime(0.4, now + 0.05);
    hornGain.gain.setValueAtTime(0.4, now + 0.6);
    hornGain.gain.exponentialRampToValueAtTime(0.001, now + 0.85);

    // Dual tone horn: ~370Hz and ~440Hz
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();

    osc1.type = 'sawtooth';
    osc2.type = 'square';

    osc1.frequency.setValueAtTime(370, now);
    osc2.frequency.setValueAtTime(444, now);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1200, now);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(hornGain);
    hornGain.connect(this.ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.9);
    osc2.stop(now + 0.9);
  }

  // --- SPEECH SYNTHESIS FOR CONDUCTOR ANNOUNCEMENT ---
  public speakConductor(
    text: string,
    phoneticText?: string,
    onStart?: () => void,
    onEnd?: () => void
  ) {
    this.initContext();
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    // 1. Always play authentic conductor megaphone call chime
    this.playMegaphoneChime();

    // 2. Always play Web Audio Vocal Formant Synth for 100% guaranteed audible sound
    this.playConductorVocalChantFallback(text);

    let hasHandledEnd = false;
    const triggerEnd = () => {
      if (!hasHandledEnd) {
        hasHandledEnd = true;
        if (onEnd) onEnd();
      }
    };

    if (onStart) onStart();

    const spokenText = phoneticText || getPhoneticUtteranceText(text);

    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.resume();
        window.speechSynthesis.cancel();

        const voices = window.speechSynthesis.getVoices();
        const getBestMaleVoice = (): SpeechSynthesisVoice | null => {
          if (!voices || voices.length === 0) return null;

          const maleIndianVoice = voices.find(
            (v) =>
              (v.lang.includes('or') || v.lang.includes('hi') || v.lang.includes('en-IN') || v.lang.includes('bn')) &&
              (v.name.toLowerCase().includes('male') ||
                v.name.includes('Ravi') ||
                v.name.includes('Hemant') ||
                v.name.includes('Google हिन्दी') ||
                v.name.includes('India'))
          );
          if (maleIndianVoice) return maleIndianVoice;

          const genericMaleVoice = voices.find(
            (v) =>
              v.name.toLowerCase().includes('male') ||
              v.name.toLowerCase().includes('david') ||
              v.name.toLowerCase().includes('george')
          );
          if (genericMaleVoice) return genericMaleVoice;

          return voices.find((v) => v.default) || voices[0];
        };

        const speakWithVoice = () => {
          const utterance = new SpeechSynthesisUtterance(spokenText);
          const bestVoice = getBestMaleVoice();
          if (bestVoice) {
            utterance.voice = bestVoice;
          }
          utterance.lang = bestVoice ? bestVoice.lang : 'en-IN';
          utterance.rate = 1.1; // Energetic conductor speed
          utterance.pitch = 0.85; // Deep male pitch
          utterance.volume = 1.0;

          utterance.onend = () => {
            triggerEnd();
          };

          utterance.onerror = () => {
            triggerEnd();
          };

          window.speechSynthesis.speak(utterance);
        };

        if (voices && voices.length > 0) {
          setTimeout(speakWithVoice, 50);
        } else {
          window.speechSynthesis.onvoiceschanged = () => {
            window.speechSynthesis.onvoiceschanged = null;
            speakWithVoice();
          };
          setTimeout(speakWithVoice, 100);
        }
      } catch (e) {
        console.warn('SpeechSynthesis error:', e);
      }
    }

    // Safety fallback timeout to reset UI
    setTimeout(() => {
      triggerEnd();
    }, 3200);
  }

  // --- MEGAPHONE ANNOUNCEMENT CHIME ---
  private playMegaphoneChime() {
    this.initContext();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    // Double chime ding-dong (880Hz -> 1108Hz) with megaphone distortion filter
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc1.type = 'sine';
    osc2.type = 'triangle';

    osc1.frequency.setValueAtTime(784, now); // G5
    osc1.frequency.setValueAtTime(1046.5, now + 0.12); // C6

    osc2.frequency.setValueAtTime(392, now);
    osc2.frequency.setValueAtTime(523.25, now + 0.12);

    gain.gain.setValueAtTime(0.0, now);
    gain.gain.linearRampToValueAtTime(0.35, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

    // Megaphone bandpass filter to give authentic PA speaker quality
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.Q.setValueAtTime(2.5, now);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.38);
    osc2.stop(now + 0.38);
  }

  // --- VOCAL FORMANT SYNTHESIZER FALLBACK FOR CONDUCTOR CHANT ---
  private playConductorVocalChantFallback(text: string) {
    this.initContext();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    // Deep male vocal fundamental frequencies (F0: ~110Hz - 140Hz for rugged Odia conductor voice)
    const maleF0Notes = [110, 123.47, 130.81, 110, 146.83, 130.81];
    
    maleF0Notes.forEach((f0Freq, idx) => {
      const startTime = now + idx * 0.24;
      const osc = this.ctx!.createOscillator();
      const subOsc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f0Freq, startTime);

      subOsc.type = 'triangle';
      subOsc.frequency.setValueAtTime(f0Freq * 0.5, startTime); // Sub-bass growl for thick male chest voice

      // Formant filter simulating deep male vocal tract (F1 ~500Hz, F2 ~1350Hz)
      const f1Filter = this.ctx!.createBiquadFilter();
      f1Filter.type = 'bandpass';
      f1Filter.frequency.setValueAtTime(520, startTime);
      f1Filter.Q.setValueAtTime(2.8, startTime);

      const f2Filter = this.ctx!.createBiquadFilter();
      f2Filter.type = 'bandpass';
      f2Filter.frequency.setValueAtTime(1350 + (idx % 2) * 200, startTime);
      f2Filter.Q.setValueAtTime(3.5, startTime);

      gain.gain.setValueAtTime(0.0, startTime);
      gain.gain.linearRampToValueAtTime(0.4, startTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.22);

      osc.connect(f1Filter);
      subOsc.connect(f1Filter);
      f1Filter.connect(f2Filter);
      f2Filter.connect(gain);
      gain.connect(this.ctx!.destination);

      osc.start(startTime);
      subOsc.start(startTime);
      osc.stop(startTime + 0.23);
      subOsc.stop(startTime + 0.23);
    });
  }

  // --- AMBIENT SYNTH MELODY (Santoor / Flute style Odia tuning) ---
  public startSynthMusic(volume = 0.5) {
    this.initContext();
    if (!this.ctx || this.isMusicSynthPlaying) return;

    this.isMusicSynthPlaying = true;
    this.musicSynthGain = this.ctx.createGain();
    this.musicSynthGain.gain.setValueAtTime(volume, this.ctx.currentTime);
    this.musicSynthGain.connect(this.getAnalyser() || this.ctx.destination);
    if (this.analyserNode) {
      this.analyserNode.connect(this.ctx.destination);
    }

    // Pentatonic Raga scales (Sa Re Ga Pa Dha) in Hz
    const notes = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25];
    let noteIndex = 0;

    this.musicSynthInterval = window.setInterval(() => {
      if (!this.ctx || !this.isMusicSynthPlaying) return;
      const now = this.ctx.currentTime;
      const freq = notes[noteIndex % notes.length];
      noteIndex = (noteIndex + Math.floor(Math.random() * 3) + 1);

      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      noteGain.gain.setValueAtTime(0.2, now);
      noteGain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);

      osc.connect(noteGain);
      if (this.musicSynthGain) {
        noteGain.connect(this.musicSynthGain);
      }

      osc.start(now);
      osc.stop(now + 0.85);
    }, 400);
  }

  public stopSynthMusic() {
    this.isMusicSynthPlaying = false;
    if (this.musicSynthInterval) {
      clearInterval(this.musicSynthInterval);
      this.musicSynthInterval = null;
    }
    if (this.musicSynthGain && this.ctx) {
      this.musicSynthGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.1);
      setTimeout(() => {
        this.musicSynthGain?.disconnect();
        this.musicSynthGain = null;
      }, 150);
    }
  }

  public setMusicSynthVolume(val: number) {
    if (this.musicSynthGain && this.ctx) {
      this.musicSynthGain.gain.setTargetAtTime(val, this.ctx.currentTime, 0.05);
    }
  }
}

export const busAudioEngine = new BusAudioEngine();
