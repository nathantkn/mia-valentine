import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Check, X, ChevronRight } from 'lucide-react';
import clsx from 'clsx';
import confetti from 'canvas-confetti';
import { toast } from 'sonner';

interface QuizProps {
  onComplete: () => void;
}

const QUESTIONS = [
  {
    question: "Where did we first meet?",
    options: ["Coffee Shop", "Library", "At School", "Online"],
    correctIndex: 2,
  },
  {
    question: "What is my favorite thing about you?",
    options: ["Your Beauty", "Your Kindness", "Your Smile", "All of the above"],
    correctIndex: 3,
  },
  {
    question: "What is my love language?",
    options: ["Words of Affirmation", "Quality Time", "Receiving Gifts", "Physical Touch"],
    correctIndex: 1,
  },
  {
    question: "Where did we had our first kiss?",
    options: ["Playground", "In the Car", "At School", "At the Park"],
    correctIndex: 0,
  },
];

const Quiz = ({ onComplete }: QuizProps) => {
  const [step, setStep] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const handleAnswer = (index: number) => {
    const currentQuestion = QUESTIONS[step];
    const isCorrect = index === currentQuestion.correctIndex;

    if (isCorrect) {
      const newCorrectCount = correctCount + 1;
      setCorrectCount(newCorrectCount);
      
      if (newCorrectCount === QUESTIONS.length) {
        handleSuccess();
      } else {
        setTimeout(() => setStep(step + 1), 400); // Slight delay to see selection
      }
    } else {
      toast.error(">:(", {
        position: "top-center",
        duration: 2000,
        style: { background: '#FFF0F5', color: '#9F1239', border: '1px solid #FECDD3' }
      });
    }
  };

  const handleSuccess = () => {
    setIsCompleted(true);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#F8C8DC", "#C94F7C", "#FFF6EC"],
      disableForReducedMotion: true,
    });
    setTimeout(onComplete, 2000);
  };

  if (isCompleted) {
    return (
        <div className="flex flex-col items-center justify-center h-64">
            <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1.2, opacity: 1 }}
                transition={{ duration: 0.5 }}
            >
                <Heart className="w-24 h-24 text-rose-500 fill-rose-500 animate-pulse" />
            </motion.div>
            <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mt-4 font-playfair text-2xl text-rose-900 font-bold"
            >
                I'm glad you know me so well ❤️
            </motion.p>
        </div>
    );
  }

  return (
    <div className="w-full max-w-md px-4 z-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.5 }}
        className="bg-white/60 backdrop-blur-xl border border-white/80 rounded-3xl p-6 shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-pink-200 via-rose-400 to-pink-200"></div>

        {/* Header */}
        <div className="text-center mb-6">
          <h3 className="font-playfair text-2xl text-rose-900 font-bold mb-2">
            Just to be sure it’s my girl…
          </h3>
          
          {/* Progress Hearts */}
          <div className="flex justify-center gap-3 mt-4">
            {QUESTIONS.map((_, i) => (
              <motion.div
                key={i}
                initial={false}
                animate={{
                  scale: i < correctCount ? 1.2 : 1,
                  color: i < correctCount ? "#E11D48" : "#FECDD3", // rose-600 vs rose-200
                }}
                className="transition-colors duration-300"
              >
                <Heart 
                  className={clsx(
                    "w-6 h-6", 
                    i < correctCount ? "fill-current" : ""
                  )} 
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <h4 className="text-xl font-playfair font-medium text-rose-800 text-center mb-6 min-h-[3rem] flex items-center justify-center">
              {QUESTIONS[step].question}
            </h4>

            <div className="space-y-3">
              {QUESTIONS[step].options.map((option, idx) => (
                <motion.button
                  key={idx}
                  onClick={() => handleAnswer(idx)}
                  whileHover={{ scale: 1.02, backgroundColor: "rgba(255, 255, 255, 0.9)" }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full text-left px-5 py-4 rounded-xl border border-rose-100 bg-white/50 text-rose-900 font-medium shadow-sm transition-all hover:border-rose-300 hover:shadow-md flex justify-between items-center group"
                >
                  <span className="font-inter">{option}</span>
                  <ChevronRight className="w-4 h-4 text-rose-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

      </motion.div>
    </div>
  );
};

export default Quiz;
