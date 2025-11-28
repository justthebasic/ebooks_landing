import React, { useState, useEffect } from 'react';

const UrgencyCountdown = () => {
  const [timeLeft, setTimeLeft] = useState({});
  const [totalDuration, setTotalDuration] = useState(1);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const endOfDay = new Date(now);
      endOfDay.setHours(23, 59, 59, 999);
      
      const difference = endOfDay - now;
      let timeLeftData = {};

      if (difference > 0) {
        timeLeftData = {
          hours: String(Math.floor((difference / (1000 * 60 * 60)) % 24)).padStart(2, '0'),
          minutes: String(Math.floor((difference / 1000 / 60) % 60)).padStart(2, '0'),
          seconds: String(Math.floor((difference / 1000) % 60)).padStart(2, '0'),
          remainingSeconds: difference / 1000,
        };
      } else {
         timeLeftData = { hours: '00', minutes: '00', seconds: '00', remainingSeconds: 0 };
      }
      return timeLeftData;
    };

    const initialTimeLeft = calculateTimeLeft();
    const initialTotalDuration = new Date().setHours(23, 59, 59, 999) - new Date().setHours(0, 0, 0, 0);
    setTotalDuration(initialTotalDuration / 1000);
    setTimeLeft(initialTimeLeft);

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const percentage = (timeLeft.remainingSeconds / totalDuration) * 100;

  return (
    <div id="urgency-countdown" className="text-center bg-dark-section py-10 px-5">
      <p className="uppercase font-bold text-lg mb-5">Esta oferta se encerra em:</p>
      <div className="text-5xl md:text-7xl font-black text-secondary tracking-widest animate-shake" style={{ textShadow: '0 0 15px #ff0000' }}>
        {timeLeft.hours || '00'}:{timeLeft.minutes || '00'}:{timeLeft.seconds || '00'}
      </div>
      <div className="w-full max-w-2xl h-2.5 bg-zinc-800 mx-auto mt-5 rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-secondary to-gold transition-all duration-1000 linear"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default UrgencyCountdown;