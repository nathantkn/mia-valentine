import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Toaster } from "sonner";
import FloatingHearts from "./components/FloatingHearts";
import CombinationLock from "./components/CombinationLock";
import Quiz from "./components/Quiz";
import StableLetter from "./components/StableLetter";
import "../styles/fonts.css";

// Stages
const STAGE_LOCK = 0;
const STAGE_QUIZ = 1;
const STAGE_LETTER = 2;

function App() {
  const [stage, setStage] = useState(STAGE_LOCK);

  const handleLockSuccess = () => {
    setStage(STAGE_QUIZ);
  };

  const handleQuizSuccess = () => {
    setStage(STAGE_LETTER);
  };

  const handleReset = () => {
    setStage(STAGE_LOCK);
  };

  // Dynamic background based on stage
  const getBackgroundGradient = () => {
    switch (stage) {
      case STAGE_LOCK:
        // Blush pink (#F8C8DC) -> Warm cream (#FFF6EC)
        return "bg-[linear-gradient(135deg,#F8C8DC_0%,#FFF6EC_100%)]"; 
      case STAGE_QUIZ:
        // Warm cream -> Deep rose accent (lighter version)
        return "bg-[linear-gradient(135deg,#FFF6EC_0%,#FFE4E1_100%)]";
      case STAGE_LETTER:
        // Sunset pink -> Warm goldish
        return "bg-[linear-gradient(135deg,#FFD1DC_0%,#FFF6EC_60%,#FFE5B4_100%)]";
      default:
        return "bg-gray-50";
    }
  };

  return (
    <div className={`relative min-h-screen overflow-hidden transition-all duration-1000 ease-in-out ${getBackgroundGradient()}`}>
      <Toaster position="top-center" />

      <FloatingHearts />

      <div className="absolute inset-0 flex items-center justify-center p-4">
        <AnimatePresence mode="wait">
          {stage === STAGE_LOCK && (
            <motion.div
              key="lock"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
              transition={{ duration: 0.8 }}
              className="w-full flex justify-center"
            >
              <CombinationLock 
                correctCode="1701" 
                onUnlock={handleLockSuccess} 
              />
            </motion.div>
          )}

          {stage === STAGE_QUIZ && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
              transition={{ duration: 0.8 }}
              className="w-full flex justify-center"
            >
              <Quiz onComplete={handleQuizSuccess} />
            </motion.div>
          )}

          {stage === STAGE_LETTER && (
            <motion.div
              key="letter"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="w-full"
            >
              <StableLetter onReset={handleReset} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      {/* Footer */}
      <div className="absolute bottom-4 left-0 right-0 text-center text-rose-900/30 text-[10px] md:text-xs font-playfair tracking-widest pointer-events-none uppercase">
        Made with ❤️ by Nathan
      </div>
    </div>
  );
}

export default App;
