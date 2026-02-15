import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Heart, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';
import clsx from 'clsx';
import { toast } from 'sonner';

interface StableLetterProps {
  onReset: () => void;
}

const PARAGRAPHS = [
  "Hì chào bé ^^",
  "Anh đã chuẩn bị một bất ngờ nhỏ cho em, hi vọng sẽ làm em vui như cách em đã làm cho anh mỗi ngày :)",
  "Mình đã quen nhau từ rất lâu r, nhưng trong 1 tháng qua (và cả quãng thời gian trước đó) mỗi lúc bên em đều khiến anh cảm thấy rất là may mắn khi được bên em 🥹",
  "Anh yêu cách em quan tâm đến mọi người xung quanh, cách em quá giỏi trong tất cả những thứ em làm và khiến cho mọi người xung quanh em cảm thấy được healing. Anh rất tự hào khi được gọi em là bạn gái của anh, và anh cũng rất vui khi được làm bạn trai của em 🥰",
  "Hi vọng em sẽ thích bó hoa anh tặng em ^^ Dù có hơi muộn ngày tí, anh vẫn mong em sẽ cảm nhận được tình yêu của anh nhân ngày Valentine. Em là người quan trọng nhất với anh, và anh sẽ tiếp tục luôn yêu thương em để em có được sự hạnh phúc và yên bình bên anh 🫶",
  "Yêu em vô cùng nhiều,",
  "Khoai thúi của em"
];

const StableLetter = ({ onReset }: StableLetterProps) => {
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [displayedText, setDisplayedText] = useState<string[]>(PARAGRAPHS.map(() => ""));
  const [currentParagraph, setCurrentParagraph] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  useEffect(() => {
    if (currentParagraph >= PARAGRAPHS.length) {
      setIsTypingComplete(true);
      return;
    }

    const paragraph = PARAGRAPHS[currentParagraph];
    
    if (currentChar < paragraph.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => {
          const newText = [...prev];
          newText[currentParagraph] = paragraph.slice(0, currentChar + 1);
          return newText;
        });
        setCurrentChar(currentChar + 1);
      }, 50); // Speed of typing (30ms per character)
      
      return () => clearTimeout(timeout);
    } else {
      // Move to next paragraph after a slight delay
      const timeout = setTimeout(() => {
        setCurrentParagraph(currentParagraph + 1);
        setCurrentChar(0);
      }, 400); // Delay between paragraphs
      
      return () => clearTimeout(timeout);
    }
  }, [currentChar, currentParagraph]);

  return (
    <div className="relative w-full flex flex-col items-center justify-center min-h-screen py-12 px-4 overflow-hidden">

      <div className="w-full max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-8 items-center lg:items-start">
        
        {/* Photobooth Strip Container */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-shrink-0 mr-6"
        >
          <div className="relative bg-white p-4 rounded-lg shadow-2xl" style={{ boxShadow: "0 20px 60px -15px rgba(0, 0, 0, 0.3)" }}>
            {/* Tape effect on top */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-amber-50/80 backdrop-blur-sm border border-amber-200/50 rotate-1 shadow-sm" />
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-gradient-to-b from-amber-100/40 to-transparent" />
            
            {/* Photobooth strip */}
            <div className="w-[280px] bg-gradient-to-br from-gray-50 to-gray-100 p-3 rounded border-2 border-gray-200">
              <div className="space-y-3">
                <div className="w-full aspect-[3/7] bg-gradient-to-br from-rose-100 to-rose-50 rounded border-4 border-white shadow-inner flex items-center justify-center overflow-hidden">
                  <img 
                    src="photobooth.JPG" 
                    alt="Photobooth" 
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Date stamp */}
                <div className="text-center">
                  <p className="font-mono text-xs text-gray-500 tracking-wider">07.01.2026</p>
                  <p className="font-playfair italic text-rose-600 text-sm mt-1">Mia & Nate</p>
                </div>
              </div>
            </div>

            {/* Bottom tape effect */}
            <div className="absolute -bottom-3 right-8 w-20 h-6 bg-amber-50/80 backdrop-blur-sm border border-amber-200/50 -rotate-2 shadow-sm" />
            <div className="absolute -bottom-3 right-8 w-20 h-6 bg-gradient-to-b from-amber-100/40 to-transparent" />
          </div>
        </motion.div>

        {/* Letter Container */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-[700px] bg-[#FFF9F2] relative shadow-2xl rounded-2xl p-8 md:p-12 border border-[#E8E0D5]"
          style={{
            boxShadow: "0 20px 60px -15px rgba(201, 79, 124, 0.2)", // Soft rose shadow
          }}
        >
        {/* Paper Texture */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-multiply bg-repeat" 
             style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} 
        />

        <motion.h2 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="font-playfair text-3xl md:text-4xl text-rose-900 font-bold mb-8 text-center"
        >
          Gửi bé Măng của anh
        </motion.h2>

        <div className="space-y-3 font-inter text-rose-900/80 text-lg leading-relaxed font-medium">
          {PARAGRAPHS.map((text, i) => (
            <p 
                key={i} 
                className={clsx(
                    "text-justify md:text-left min-h-[1.75rem]",
                    i === PARAGRAPHS.length - 1 && "font-playfair italic text-2xl text-right !text-rose-900"
                )}
            >
              {displayedText[i]}
              {i === currentParagraph && currentChar < text.length && (
                <span className="inline-block w-0.5 h-5 bg-rose-900 ml-0.5 animate-pulse" />
              )}
            </p>
          ))}
        </div>
        
        {/* Decorative corner flowers/hearts */}
        <div className="absolute -bottom-10 -right-10 pointer-events-none opacity-10 rotate-12">
            <Heart className="w-48 h-48 fill-rose-900" />
        </div>
      </motion.div>

      </div>

      {/* Interactive Controls */}
      {isTypingComplete && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mt-8 flex flex-col md:flex-row gap-4 z-10 items-center"
        >          
          <button
            onClick={onReset}
            className="px-8 py-3 bg-rose-500 text-white rounded-full font-medium text-lg hover:bg-rose-600 transition-all flex items-center gap-2 shadow-lg shadow-rose-200 hover:scale-105 active:scale-95"
          >
            <RefreshCw className="w-4 h-4" /> Play Again
          </button>
        </motion.div>
      )}
    </div>
  );
};

export default StableLetter;
