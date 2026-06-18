import React, { useState } from 'react'
import { Send, Maximize2, X, MessageSquare, History, Plus } from 'lucide-react'
import { GlassPanel } from '../components/GlassPanel'

export const Compact: React.FC = () => {
  const [input, setInput] = useState('')
  const [recentChats] = useState([
    "How to optimize React performance?",
    "Write a unit test for my API",
    "Explain quantum computing"
  ])

  const handleClose = () => window.ipcRenderer.send('close-compact')
  const handleExpand = () => window.ipcRenderer.send('expand-to-full')

  return (
    <div className="h-screen w-screen p-4 flex flex-col justify-end overflow-hidden">
      <GlassPanel className="h-full flex flex-col border-white/20 shadow-blue-500/10">
        <div className="p-4 flex items-center justify-between border-b border-white/10 drag-region">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-accent rounded flex items-center justify-center">
              <span className="text-[10px] font-bold text-white">C</span>
            </div>
            <span className="text-sm font-semibold">Copi Assistant</span>
          </div>
          <div className="flex items-center gap-1 no-drag">
            <button onClick={handleExpand} className="p-1.5 hover:bg-white/10 rounded transition-colors text-white/50 hover:text-white">
              <Maximize2 size={14} />
            </button>
            <button onClick={handleClose} className="p-1.5 hover:bg-white/10 rounded transition-colors text-white/50 hover:text-white">
              <X size={14} />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-white/40 text-[10px] font-medium uppercase tracking-wider mb-1">
              <History size={12} />
              <span>Recent Conversations</span>
            </div>
            {recentChats.map((chat, i) => (
              <button key={i} className="flex items-center gap-2 w-full text-left p-2.5 rounded-lg hover:bg-white/5 text-xs text-white/70 transition-colors border border-transparent hover:border-white/5">
                <MessageSquare size={12} className="shrink-0 text-accent/70" />
                <span className="truncate">{chat}</span>
              </button>
            ))}
            <button className="flex items-center gap-2 w-full text-left p-2.5 rounded-lg hover:bg-accent/10 text-xs text-accent transition-colors mt-2">
              <Plus size={12} className="shrink-0" />
              <span>Start New Conversation</span>
            </button>
          </div>
        </div>

        <div className="p-4 bg-white/5 border-t border-white/10">
          <div className="relative">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Copi anything..."
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 pr-12 text-sm focus:outline-none focus:border-accent/50 transition-all placeholder:text-white/30"
            />
            <button className="absolute right-2 top-1.5 p-1.5 bg-accent rounded-lg text-white shadow-lg shadow-accent/20 hover:bg-accent/90 transition-all active:scale-95">
              <Send size={16} />
            </button>
          </div>
        </div>
      </GlassPanel>
    </div>
  )
}
