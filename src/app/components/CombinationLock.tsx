import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import clsx from 'clsx';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { toast } from 'sonner';

interface CombinationLockProps {
  correctCode: string; // e.g., "1206"
  onUnlock: () => void;
}

const DigitBlock = ({ value, onChange }: { value: number; onChange: (val: number) => void }) => {
  const increment = () => onChange((value + 1) % 10);
  const decrement = () => onChange((value - 1 + 10) % 10);

  return (
    <div className="flex flex-col items-center justify-center bg-white/90 rounded-lg shadow-inner border border-rose-100 w-12 h-28 py-1">
      <button
        onClick={increment}
        className="p-1.5 text-gray-500 hover:text-rose-600 transition-colors active:scale-90"
      >
        <ChevronUp className="w-5 h-5 fill-current" />
      </button>
      
      <div className="flex-1 flex items-center justify-center">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="font-inter text-2xl font-semibold text-gray-800"
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </div>

      <button
        onClick={decrement}
        className="p-1.5 text-gray-500 hover:text-rose-600 transition-colors active:scale-90"
      >
        <ChevronDown className="w-5 h-5 fill-current" />
      </button>
    </div>
  );
};

const CombinationLock = ({ correctCode, onUnlock }: CombinationLockProps) => {
  const [code, setCode] = useState<number[]>(Array(correctCode.length).fill(0));
  const [isShaking, setIsShaking] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleDigitChange = (index: number, value: number) => {
    if (isSuccess) return;
    setCode((prev) => {
      const newCode = [...prev];
      newCode[index] = value;
      return newCode;
    });
  };

  const checkCode = () => {
    const currentCodeStr = code.join('');
    if (currentCodeStr === correctCode) {
      setIsSuccess(true);
      setTimeout(onUnlock, 2000);
    } else {
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
    }
  };

  return (
    <div className="flex flex-col items-center w-full px-4 z-10 font-sans">
      
      <div className="text-center mb-6">
        <h2 className="font-playfair text-3xl md:text-4xl text-rose-900 font-bold mb-2 drop-shadow-sm">
          For Mia 💌
        </h2>
        <p className="font-inter text-rose-800/80 text-sm font-medium tracking-wide">
          Unlock me for a surprise ;)
        </p>
      </div>

      {/* Heart Lock Container - Scaled Up */}
      <div className="relative w-[380px] h-[540px] flex flex-col items-center justify-end mx-auto">
        
        {/* Shackle */}
        <motion.div
            initial={{ y: 0 }}
            animate={isSuccess ? { y: -70 } : { y: 0 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="absolute top-[30px] left-1/2 -translate-x-1/2 w-[190px] h-[160px] z-0"
        >
            <div className="w-full h-full rounded-t-full border-[24px] border-rose-300 shadow-inner bg-transparent" 
                 style={{ 
                     background: 'linear-gradient(to right, #F4C4C4, #FADADD, #E6A8A8)', 
                     WebkitBackgroundClip: 'border-box'
                 }}
            />
            {/* Gloss on shackle */}
            <div className="absolute top-2 left-4 w-[50px] h-[100px] border-l-4 border-white/40 rounded-tl-full opacity-60 pointer-events-none" />
        </motion.div>

        {/* Lock Body (Heart) */}
        <motion.div
            animate={isShaking ? { x: [-5, 5, -5, 5, 0] } : {}}
            transition={{ duration: 0.4 }}
            className="relative z-10 w-[380px] h-[430px] flex items-center justify-center"
        >
            {/* SVG Heart Shape Background - Scaled via container size */}
            <svg viewBox="0 0 320 310" preserveAspectRatio="none" className="absolute inset-0 w-full h-full drop-shadow-2xl overflow-visible">
                <defs>
                    <linearGradient id="heartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#ff9a9e" />
                        <stop offset="50%" stopColor="#fad0c4" />
                        <stop offset="100%" stopColor="#fbc2eb" />
                    </linearGradient>
                    <linearGradient id="heartSheen" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="white" stopOpacity="0.4" />
                        <stop offset="50%" stopColor="transparent" stopOpacity="0" />
                    </linearGradient>
                </defs>
                <path 
                    d="M160 270 C 160 270, 0 170, 0 80 C 0 20, 70 -20, 160 50 C 250 -20, 320 20, 320 80 C 320 170, 160 270, 160 270 Z" 
                    fill="url(#heartGradient)"
                    stroke="#E6A8A8"
                    strokeWidth="2"
                />
                <path 
                    d="M160 270 C 160 270, 0 170, 0 80 C 0 20, 70 -20, 160 50 C 250 -20, 320 20, 320 80 C 320 170, 160 270, 160 270 Z" 
                    fill="url(#heartSheen)"
                    className="pointer-events-none"
                />
                {/* Highlight curve */}
                <path 
                    d="M 30 80 Q 30 30 80 20"
                    fill="none"
                    stroke="white"
                    strokeWidth="3"
                    strokeOpacity="0.6"
                    strokeLinecap="round"
                />
            </svg>

            {/* Lock Content */}
            <div className="relative z-20 flex flex-col items-center w-full pb-22">
                {/* Text on Lock */}
                <h3 className="font-playfair italic text-rose-800 text-xl md:text-2xl mb-6 drop-shadow-sm opacity-90">
                    Hint: Our Day
                </h3>

                {/* Digits */}
                <div className="flex justify-center gap-4">
                    {code.map((digit, i) => (
                        <DigitBlock 
                            key={i} 
                            value={digit} 
                            onChange={(val) => handleDigitChange(i, val)} 
                        />
                    ))}
                </div>
            </div>
        </motion.div>
      </div>

      <motion.button
        onClick={checkCode}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={clsx(
            "mt-10 px-10 py-3.5 rounded-full font-medium text-lg shadow-lg transition-all duration-300 flex items-center gap-2",
            isSuccess 
                ? "bg-emerald-500 text-white shadow-emerald-200"
                : "bg-white/80 text-rose-600 hover:bg-white shadow-rose-200"
        )}
      >
         {isSuccess ? "UNLOCKED" : "UNLOCK"}
      </motion.button>

    </div>
  );
};

export default CombinationLock;
