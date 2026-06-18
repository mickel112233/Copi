import React from 'react'
import { motion } from 'framer-motion'

export const Orb: React.FC = () => {
  const handleClick = () => {
    window.ipcRenderer.send('open-compact')
  }

  return (
    <div className="h-screen w-screen flex items-center justify-center select-none drag-region">
      <motion.div
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleClick}
        className="w-16 h-16 rounded-full bg-accent flex items-center justify-center cursor-pointer relative no-drag shadow-[0_0_30px_rgba(59,130,246,0.5)]"
      >
        {/* Glow effect */}
        <div className="absolute inset-0 rounded-full bg-accent blur-md opacity-50" />

        {/* Core */}
        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 relative z-10 border border-white/20 flex items-center justify-center overflow-hidden">
          {/* Animated pulse background */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.1, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute inset-0 bg-white"
          />
          <span className="text-white font-bold text-xl relative z-20">C</span>
        </div>

        {/* Outer pulse */}
        <motion.div
          animate={{
            scale: [1, 1.5, 1.8],
            opacity: [0.5, 0.2, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeOut"
          }}
          className="absolute inset-0 rounded-full border border-accent"
        />
      </motion.div>
    </div>
  )
}
