import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '../lib/utils'

interface GlassPanelProps {
  children: React.ReactNode
  className?: string
  animate?: boolean
}

export const GlassPanel: React.FC<GlassPanelProps> = ({ children, className, animate = true }) => {
  const content = (
    <div className={cn(
      "bg-glass backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden",
      className
    )}>
      {children}
    </div>
  )

  if (!animate) return content

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {content}
    </motion.div>
  )
}
