import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

const FloatingHearts = () => {
  const [hearts, setHearts] = useState<{ id: number; x: number; delay: number; scale: number }[]>([]);

  useEffect(() => {
    // Create a fixed number of hearts to avoid constant re-renders/creation
    const newHearts = Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // Random horizontal position %
      delay: Math.random() * 5, // Random delay
      scale: 0.5 + Math.random() * 0.5, // Random size
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ y: "110vh", opacity: 0 }}
          animate={{ 
            y: "-10vh", 
            opacity: [0, 0.4, 0],
            x: [0, Math.random() * 20 - 10, 0] // Gentle sway
          }}
          transition={{
            duration: 10 + Math.random() * 10, // Slow float
            repeat: Infinity,
            delay: heart.delay,
            ease: "linear",
          }}
          style={{
            position: 'absolute',
            left: `${heart.x}%`,
            scale: heart.scale,
          }}
        >
          <Heart className="text-rose-300/30 fill-rose-200/20 w-8 h-8" />
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingHearts;
