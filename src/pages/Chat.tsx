import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Plus,
  Search,
  Settings as SettingsIcon,
  MessageSquare,
  Send,
  Paperclip,
  Command,
  MoreVertical,
  Cpu,
  User,
  Sparkles
} from 'lucide-react'
import { cn } from '../lib/utils'
import type { Message, Conversation } from '../types'

export const Chat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hello! I\'m Copi, your AI coworker. How can I help you today?',
      timestamp: new Date()
    }
  ])
  const [conversations] = useState<Conversation[]>([
    { id: '1', title: 'Code Refactoring Task', lastMessage: 'The new logic for...', timestamp: new Date() },
    { id: '2', title: 'Meeting Notes Analysis', lastMessage: 'Summary of the...', timestamp: new Date() },
    { id: '3', title: 'Electron Window Management', lastMessage: 'How to handle...', timestamp: new Date() },
  ])
  const [activeConversationId, setActiveConversationId] = useState('1')
  const [input, setInput] = useState('')
  const [showCommandPalette, setShowCommandPalette] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        setShowCommandPalette(true)
      }
      if (e.key === 'Escape') {
        setShowCommandPalette(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleSendMessage = () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')

    // Mock assistant response
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `I've received your request about "${input}". I'm processing that for you right now using the Llama 3 model.`,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, assistantMessage])
    }, 1000)
  }

  return (
    <div className="flex-1 flex overflow-hidden relative">
      {/* Sidebar */}
      <div className="w-72 bg-surface/30 border-r border-white/5 flex flex-col">
        <div className="p-4 flex flex-col gap-4">
          <button className="btn-primary w-full flex items-center justify-center gap-2 py-2.5">
            <Plus size={18} />
            <span>New Chat</span>
          </button>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-white/30" size={16} />
            <input
              placeholder="Search conversations..."
              className="w-full bg-white/5 border border-white/5 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-accent/30 transition-all"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-2">
          <div className="space-y-1">
            {conversations.map(conv => (
              <button
                key={conv.id}
                onClick={() => setActiveConversationId(conv.id)}
                className={cn(
                  "w-full flex flex-col gap-1 p-3 rounded-xl transition-all text-left group",
                  activeConversationId === conv.id ? "bg-accent/10 border border-accent/20" : "hover:bg-white/5 border border-transparent"
                )}
              >
                <div className="flex items-center justify-between">
                  <span className={cn("text-sm font-medium truncate", activeConversationId === conv.id ? "text-accent" : "text-white/80")}>
                    {conv.title}
                  </span>
                  <span className="text-[10px] text-white/20">{conv.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
                <span className="text-xs text-white/40 truncate group-hover:text-white/60 transition-colors">{conv.lastMessage}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 border-t border-white/5 flex items-center justify-between">
          <button
            onClick={() => window.location.hash = '#/settings'}
            className="flex items-center gap-2 text-white/50 hover:text-white transition-colors"
          >
            <SettingsIcon size={18} />
            <span className="text-sm">Settings</span>
          </button>
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-accent/20 to-accent/40 border border-accent/20 flex items-center justify-center">
            <User size={16} className="text-accent" />
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-background/20 backdrop-blur-sm relative">
        {/* Top Bar */}
        <div className="h-14 border-b border-white/5 flex items-center justify-between px-6 bg-background/40 backdrop-blur-md z-10">
          <div className="flex items-center gap-3">
            <h2 className="font-semibold text-white/90">Code Refactoring Task</h2>
            <div className="px-2 py-0.5 rounded bg-accent/10 border border-accent/20 text-[10px] font-bold text-accent tracking-widest uppercase">
              Llama 3 8B
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowCommandPalette(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 transition-all text-xs text-white/40"
            >
              <Command size={14} />
              <span>K</span>
            </button>
            <button className="p-2 hover:bg-white/5 rounded-lg transition-colors text-white/40">
              <MoreVertical size={18} />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8 scroll-smooth">
          {messages.map((msg) => (
            <div key={msg.id} className={cn("flex gap-4 max-w-4xl mx-auto", msg.role === 'user' ? "flex-row-reverse" : "")}>
              <div className={cn(
                "w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border",
                msg.role === 'assistant' ? "bg-accent/10 border-accent/20 text-accent" : "bg-white/5 border-white/10 text-white/40"
              )}>
                {msg.role === 'assistant' ? <Sparkles size={18} /> : <User size={18} />}
              </div>
              <div className={cn(
                "flex flex-col gap-2 max-w-[80%]",
                msg.role === 'user' ? "items-end" : ""
              )}>
                <div className={cn(
                  "p-4 rounded-2xl text-sm leading-relaxed",
                  msg.role === 'assistant' ? "bg-surface/50 border border-white/5" : "bg-accent text-white shadow-lg shadow-accent/10"
                )}>
                  {msg.content}
                </div>
                <span className="text-[10px] text-white/20 font-medium px-1">
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Box */}
        <div className="p-6 max-w-4xl w-full mx-auto">
          <div className="glass-panel p-2 flex flex-col gap-2 border-white/10 shadow-accent/5 ring-1 ring-white/5">
            <textarea
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  handleSendMessage()
                }
              }}
              placeholder="Ask Copi anything or type / for commands..."
              className="w-full bg-transparent border-none focus:ring-0 text-sm p-3 resize-none max-h-48 scrollbar-hide"
            />
            <div className="flex items-center justify-between p-1">
              <div className="flex items-center gap-1">
                <button className="p-2 hover:bg-white/5 rounded-lg transition-colors text-white/40">
                  <Paperclip size={18} />
                </button>
                <button className="p-2 hover:bg-white/5 rounded-lg transition-colors text-white/40">
                  <Cpu size={18} />
                </button>
              </div>
              <button
                onClick={handleSendMessage}
                disabled={!input.trim()}
                className={cn(
                  "p-2 rounded-lg transition-all",
                  input.trim() ? "bg-accent text-white shadow-lg shadow-accent/20 scale-100" : "bg-white/5 text-white/20 scale-95"
                )}
              >
                <Send size={18} />
              </button>
            </div>
          </div>
          <div className="mt-3 flex justify-center">
             <p className="text-[10px] text-white/20 font-medium">Copi can make mistakes. Check important info.</p>
          </div>
        </div>
      </div>

      {/* Command Palette */}
      <AnimatePresence>
        {showCommandPalette && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCommandPalette(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              className="w-full max-w-lg glass-panel overflow-hidden border-white/20 shadow-2xl relative z-10"
            >
              <div className="p-4 border-b border-white/10 flex items-center gap-3">
                <Command className="text-accent" size={20} />
                <input
                  autoFocus
                  placeholder="Type a command or search..."
                  className="bg-transparent border-none focus:ring-0 text-base w-full"
                />
              </div>
              <div className="max-h-[300px] overflow-y-auto p-2">
                <div className="px-3 py-2 text-[10px] font-bold text-white/30 uppercase tracking-widest">Recent Commands</div>
                {[
                  { icon: <Plus size={16}/>, label: 'New Chat', shortcut: 'N' },
                  { icon: <SettingsIcon size={16}/>, label: 'Open Settings', shortcut: ',' },
                  { icon: <MessageSquare size={16}/>, label: 'Clear History', shortcut: 'DEL' },
                  { icon: <Sparkles size={16}/>, label: 'Change Model', shortcut: 'M' },
                ].map((cmd, i) => (
                  <button key={i} className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-all text-sm group">
                    <div className="flex items-center gap-3 text-white/70 group-hover:text-white">
                      <div className="text-white/40 group-hover:text-accent transition-colors">{cmd.icon}</div>
                      {cmd.label}
                    </div>
                    <kbd className="px-2 py-1 rounded bg-white/5 border border-white/10 text-[10px] text-white/30">{cmd.shortcut}</kbd>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
