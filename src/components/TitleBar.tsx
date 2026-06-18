import React from 'react'
import { X, Minus, Square } from 'lucide-react'

export const TitleBar: React.FC = () => {
  const handleClose = () => window.ipcRenderer.send('close-app')
  const handleMinimize = () => window.ipcRenderer.send('minimize-app')
  const handleMaximize = () => window.ipcRenderer.send('maximize-app')

  return (
    <div className="h-10 flex items-center justify-between px-4 drag-region bg-background/50 backdrop-blur-md border-b border-white/5 select-none">
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 bg-accent rounded-md flex items-center justify-center">
          <span className="text-[10px] font-bold text-white">C</span>
        </div>
        <span className="text-xs font-medium text-white/50 tracking-wider">COPI</span>
      </div>

      <div className="flex items-center no-drag">
        <button onClick={handleMinimize} className="p-2 hover:bg-white/5 rounded-md transition-colors text-white/40 hover:text-white">
          <Minus size={14} />
        </button>
        <button onClick={handleMaximize} className="p-2 hover:bg-white/5 rounded-md transition-colors text-white/40 hover:text-white">
          <Square size={12} />
        </button>
        <button onClick={handleClose} className="p-2 hover:bg-red-500/20 rounded-md transition-colors text-white/40 hover:text-red-400">
          <X size={14} />
        </button>
      </div>
    </div>
  )
}
