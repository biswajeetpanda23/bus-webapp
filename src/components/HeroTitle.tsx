import React from 'react';

export const HeroTitle: React.FC = () => {
  return (
    <div className="fixed top-[22vh] left-1/2 -translate-x-1/2 z-10 pointer-events-none text-center select-none w-full px-4">
      <div className="flex flex-col items-center justify-center">
        {/* Artistic Odia Main Title */}
        <h1 className="font-odia text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold tracking-tight text-white/30 drop-shadow-[0_10px_30px_rgba(0,0,0,0.9)] transition-all duration-500">
          ଓଡ଼ିଆ ବସ୍
        </h1>
        <h2 className="font-odia text-xl sm:text-3xl md:text-4xl font-bold tracking-widest text-amber-200/40 uppercase mt-1 drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
          ଡିଲକ୍ସ ଯାତ୍ରା • ODIA BUS RADIO
        </h2>
        <p className="text-xs sm:text-sm font-medium text-white/40 tracking-wider mt-2 font-odia hidden sm:block">
          ଗୀତ ଶୁଣନ୍ତୁ • ବସ୍ ଯାତ୍ରା ଉପଭୋଗ କରନ୍ତୁ • କଣ୍ଡକ୍ଟରଙ୍କ ଡାକ ଶୁଣନ୍ତୁ
        </p>
      </div>
    </div>
  );
};
