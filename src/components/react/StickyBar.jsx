import React, { useState, useEffect } from 'react';

const StickyBar = () => {
  const [visible, setVisible] = useState(false);
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      // Aparece após 800px de scroll
      if (window.scrollY > 800) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    
    // Timer para a barra
    const interval = setInterval(() => {
        const now = new Date();
        const endOfDay = new Date(now);
        endOfDay.setHours(23, 59, 59, 999);
        const difference = endOfDay - now;
        
        if (difference > 0) {
            const h = String(Math.floor((difference / (1000 * 60 * 60)) % 24)).padStart(2, '0');
            const m = String(Math.floor((difference / 1000 / 60) % 60)).padStart(2, '0');
            const s = String(Math.floor((difference / 1000) % 60)).padStart(2, '0');
            setTimeLeft(`${h}:${m}:${s}`);
        } else {
            setTimeLeft('OFERTA ENCERRADA');
        }
    }, 1000);

    return () => {
        window.removeEventListener('scroll', handleScroll);
        clearInterval(interval);
    };
  }, []);

  return (
    <div 
      className={`fixed left-0 w-full bg-dark-section/80 backdrop-blur-md py-4 px-5 z-50 flex justify-center items-center gap-5 border-b-2 border-primary transition-all duration-500 ease-in-out ${visible ? 'top-0' : '-top-24'}`}
    >
      <span className="hidden md:inline font-bold text-white">
        OFERTA TERMINA EM: <span className="text-secondary font-black">{timeLeft}</span>
      </span>
      <a 
        href="#value-stack"
        id="cta-sticky-bar"
        className="inline-block px-8 py-3 rounded-full text-white font-bold text-sm uppercase bg-gradient-to-r from-primary to-secondary hover:scale-105 transition-transform shrink-0"
      >
        Garanta seu desconto
      </a>
    </div>
  );
};

export default StickyBar;