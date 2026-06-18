import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShieldAlert, FileText } from 'lucide-react'
import { GlassPanel } from '../components/GlassPanel'
import { cn } from '../lib/utils'

interface PermissionRequest {
  id: string
  title: string
  description: string
  level: 'low' | 'medium' | 'high' | 'critical'
  icon: React.ReactNode
}

export const PermissionsDialog: React.FC<{
  isOpen: boolean
  onClose: () => void
  onAccept: () => void
}> = ({ isOpen, onClose, onAccept }) => {
  const [request] = useState<PermissionRequest>({
    id: '1',
    title: 'File System Access',
    description: 'Copi is requesting permission to create and edit files in your project directory to help with refactoring.',
    level: 'high',
    icon: <FileText size={24} />
  })

  const levelColors = {
    low: 'text-success bg-success/10',
    medium: 'text-warning bg-warning/10',
    high: 'text-error bg-error/10',
    critical: 'text-error bg-error/20 animate-pulse'
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />
          <GlassPanel className="w-full max-w-md border-white/20 shadow-error/10 relative z-10 overflow-visible">
            <div className="p-8 flex flex-col items-center text-center">
              <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center mb-6", levelColors[request.level])}>
                <ShieldAlert size={32} />
              </div>

              <h2 className="text-2xl font-bold mb-2">Permission Required</h2>
              <div className={cn("px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-6", levelColors[request.level])}>
                {request.level} Risk Level
              </div>

              <div className="glass-panel p-4 w-full bg-white/5 border-white/5 flex gap-4 text-left mb-8">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center shrink-0 text-white/60">
                  {request.icon}
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-semibold text-sm">{request.title}</span>
                  <p className="text-xs text-white/40 leading-relaxed">{request.description}</p>
                </div>
              </div>

              <div className="flex gap-4 w-full">
                <button
                  onClick={onClose}
                  className="flex-1 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 font-medium transition-all"
                >
                  Deny
                </button>
                <button
                  onClick={onAccept}
                  className="flex-1 px-4 py-3 rounded-xl bg-accent hover:bg-accent/90 text-white font-bold transition-all shadow-lg shadow-accent/20"
                >
                  Allow Access
                </button>
              </div>

              <p className="mt-6 text-[10px] text-white/20 max-w-xs leading-relaxed">
                You can revoke this permission at any time in the <b>Settings {'>'} Permissions</b> menu.
              </p>
            </div>
          </GlassPanel>
        </div>
      )}
    </AnimatePresence>
  )
}
