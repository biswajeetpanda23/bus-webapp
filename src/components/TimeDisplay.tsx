import React, { useState, useEffect } from 'react';

export const TimeDisplay: React.FC = () => {
  const [timeStr, setTimeStr] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes();
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12; // 12-hour format
      const minutesStr = minutes < 10 ? '0' + minutes : minutes;
      setTimeStr(`${hours}:${minutesStr} ${ampm}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed top-18 left-1/2 -translate-x-1/2 z-20 pointer-events-none text-center">
      <div className="text-xs sm:text-sm font-semibold tracking-widest text-white/90 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] font-mono">
        {timeStr}
      </div>
    </div>
  );
};
