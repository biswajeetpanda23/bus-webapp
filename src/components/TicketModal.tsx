import React, { useState } from 'react';
import { X, Ticket as TicketIcon, CheckCircle2, Bus, MapPin, Calendar, QrCode } from 'lucide-react';
import { JOURNEY_STOPS } from '../data/songs';
import { TicketInfo } from '../types';

interface TicketModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentStopIndex: number;
}

export const TicketModal: React.FC<TicketModalProps> = ({ isOpen, onClose, currentStopIndex }) => {
  const [fromStop, setFromStop] = useState<string>(JOURNEY_STOPS[0].nameOdia);
  const [toStop, setToStop] = useState<string>(JOURNEY_STOPS[3].nameOdia);
  const [passengerName, setPassengerName] = useState<string>('ଯାତ୍ରୀ (Passenger)');
  const [selectedSeat, setSelectedSeat] = useState<string>('💺 Seat 14 (Window Side)');
  const [issuedTicket, setIssuedTicket] = useState<TicketInfo | null>(null);

  if (!isOpen) return null;

  const calculateFare = (): number => {
    const fromIndex = JOURNEY_STOPS.findIndex((s) => s.nameOdia === fromStop);
    const toIndex = JOURNEY_STOPS.findIndex((s) => s.nameOdia === toStop);
    if (fromIndex === -1 || toIndex === -1 || fromIndex >= toIndex) return 50;
    const dist = JOURNEY_STOPS[toIndex].distanceKm - JOURNEY_STOPS[fromIndex].distanceKm;
    return Math.max(30, Math.round(dist * 1.2));
  };

  const handleIssueTicket = (e: React.FormEvent) => {
    e.preventDefault();
    const fare = calculateFare();
    const now = new Date();
    const ticketData: TicketInfo = {
      id: 'OD-BUS-' + Math.floor(100000 + Math.random() * 900000),
      fromStop,
      toStop,
      passengerName,
      seatNumber: selectedSeat,
      fare,
      busType: 'ଓଡ଼ିଶା ଡିଲକ୍ସ ଏକ୍ସପ୍ରେସ୍ (Odisha Deluxe)',
      departureTime: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      issuedAt: now.toLocaleDateString('or-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
    };
    setIssuedTicket(ticketData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md transition-all">
      <div className="relative w-full max-w-md glass-panel rounded-3xl p-6 text-white border border-white/20 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close ticket dialog"
          className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!issuedTicket ? (
          <div>
            <div className="flex items-center gap-3 mb-5 border-b border-white/10 pb-4">
              <div className="p-3 rounded-2xl bg-amber-500/20 text-amber-400">
                <TicketIcon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-odia text-xl font-bold text-amber-200">🎟 ବସ୍ ଟିକେଟ୍ ବୁକିଂ</h3>
                <p className="text-xs text-zinc-400 font-light">
                  Book your Odisha Bus Express ticket
                </p>
              </div>
            </div>

            <form onSubmit={handleIssueTicket} className="space-y-4">
              {/* FROM STOP */}
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5 font-odia">
                  କେଉଁଠାରୁ (From):
                </label>
                <select
                  value={fromStop}
                  onChange={(e) => setFromStop(e.target.value)}
                  className="w-full bg-zinc-900/90 border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400 font-odia"
                >
                  {JOURNEY_STOPS.map((stop) => (
                    <option key={stop.id} value={stop.nameOdia} className="bg-zinc-900 text-white">
                      {stop.nameOdia} ({stop.landmark})
                    </option>
                  ))}
                </select>
              </div>

              {/* TO STOP */}
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5 font-odia">
                  କେଉଁଠିକି (To):
                </label>
                <select
                  value={toStop}
                  onChange={(e) => setToStop(e.target.value)}
                  className="w-full bg-zinc-900/90 border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400 font-odia"
                >
                  {JOURNEY_STOPS.map((stop) => (
                    <option key={stop.id} value={stop.nameOdia} className="bg-zinc-900 text-white">
                      {stop.nameOdia} ({stop.landmark})
                    </option>
                  ))}
                </select>
              </div>

              {/* PASSENGER NAME */}
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5 font-odia">
                  ଯାତ୍ରୀଙ୍କ ନାମ (Passenger Name):
                </label>
                <input
                  type="text"
                  value={passengerName}
                  onChange={(e) => setPassengerName(e.target.value)}
                  placeholder="Enter name"
                  className="w-full bg-zinc-900/90 border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400 font-odia"
                />
              </div>

              {/* SEAT SELECTION */}
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5 font-odia">
                  ସିଟ୍ ଚୟନ (Seat Choice):
                </label>
                <select
                  value={selectedSeat}
                  onChange={(e) => setSelectedSeat(e.target.value)}
                  className="w-full bg-zinc-900/90 border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400 font-odia"
                >
                  <option value="💺 Seat 12 (Window Side)">💺 Seat 12 (Window Side / ୱିଣ୍ଡୋ)</option>
                  <option value="💺 Seat 14 (Window Side)">💺 Seat 14 (Window Side / ୱିଣ୍ଡୋ)</option>
                  <option value="💺 Seat 08 (Front Row)">💺 Seat 08 (Front Row / ଆଗ ସିଟ୍)</option>
                  <option value="💺 Seat 22 (Last Row)">💺 Seat 22 (Last Row / ପଛ ସିଟ୍)</option>
                </select>
              </div>

              {/* FARE DISPLAY */}
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-200">
                <span className="text-xs font-semibold font-odia">ଭାଡ଼ା (Total Fare):</span>
                <span className="text-xl font-bold font-mono">₹{calculateFare()}</span>
              </div>

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-zinc-950 font-bold text-sm tracking-wide shadow-lg transition-all duration-200 cursor-pointer font-odia"
              >
                GET TICKET • ଟିକେଟ୍ କାଟନ୍ତୁ
              </button>
            </form>
          </div>
        ) : (
          /* ISSUED TICKET RECEIPT DISPLAY */
          <div className="text-center space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex justify-center text-emerald-400">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            <h3 className="font-odia text-xl font-bold text-emerald-300">
              🎟 ଟିକେଟ୍ ସଫଳତାର ସହ କଟାଗଲା!
            </h3>

            {/* Ticket Graphic Card */}
            <div className="bg-gradient-to-br from-amber-950/80 to-zinc-900 border-2 border-dashed border-amber-500/40 rounded-2xl p-5 text-left relative overflow-hidden shadow-inner">
              <div className="flex items-center justify-between border-b border-amber-500/20 pb-3 mb-3">
                <div className="flex items-center gap-2 text-amber-300 font-bold text-sm">
                  <Bus className="w-4 h-4" />
                  <span className="font-odia">ଓଡ଼ିଶା ଡିଲକ୍ସ ବସ୍</span>
                </div>
                <span className="text-[10px] font-mono text-zinc-400">{issuedTicket.id}</span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">ଯାତ୍ରୀ Name:</span>
                  <span className="font-semibold text-white font-odia">{issuedTicket.passengerName}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">ରୁ (From):</span>
                  <span className="font-semibold text-amber-200 font-odia">{issuedTicket.fromStop}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">ଯାଏଁ (To):</span>
                  <span className="font-semibold text-amber-200 font-odia">{issuedTicket.toStop}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">ସିଟ୍ (Seat):</span>
                  <span className="font-semibold text-white font-mono">{issuedTicket.seatNumber}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">ଭାଡ଼ା (Fare):</span>
                  <span className="font-bold text-emerald-400 font-mono text-base">₹{issuedTicket.fare}</span>
                </div>
              </div>

              {/* Barcode representation */}
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                <QrCode className="w-8 h-8 text-white/60" />
                <div className="text-[10px] text-zinc-400 font-mono text-right">
                  <div>Issued: {issuedTicket.issuedAt}</div>
                  <div>Time: {issuedTicket.departureTime}</div>
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setIssuedTicket(null)}
                className="flex-1 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium text-xs font-odia cursor-pointer"
              >
                ନୂଆ ଟିକେଟ୍
              </button>
              <button
                onClick={onClose}
                className="flex-1 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs font-odia cursor-pointer"
              >
                ବନ୍ଦ କରନ୍ତୁ
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
