import React from 'react';
import { motion } from 'framer-motion';

const FloatingOrb: React.FC<{ onExpand: () => void }> = ({ onExpand }) => {
  return (
    <div className="h-screen w-screen flex items-center justify-center bg-transparent">
      <motion.div
        drag
        dragMomentum={false}
        onClick={onExpand}
        className="w-16 h-16 rounded-full cursor-pointer relative group"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {/* Glow effect */}
        <div className="absolute inset-0 bg-accent rounded-full blur-xl opacity-40 group-hover:opacity-60 transition-opacity" />

        {/* Main Orb */}
        <div className="absolute inset-0 bg-gradient-to-br from-accent via-accent/80 to-blue-600 rounded-full border border-white/20 shadow-2xl flex items-center justify-center overflow-hidden">
           <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute inset-0 bg-white/20 rounded-full"
           />
           {/* Inner Pulse */}
           <div className="w-4 h-4 bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.8)]" />
        </div>
      </motion.div>
    </div>
  );
};

export default FloatingOrb;
