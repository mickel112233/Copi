import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Maximize2, X, Plus } from 'lucide-react';
import { Button } from '../components/UI';

const CompactAssistant: React.FC<{ onExpand: () => void; onCollapse: () => void }> = ({ onExpand, onCollapse }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'How can I help you today?' }
  ]);

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { role: 'user', content: input }]);
    setInput('');
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'assistant', content: 'I am processing your request...' }]);
    }, 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className="h-full w-full p-4 flex flex-col"
    >
      <div className="glass-card flex-1 flex flex-col overflow-hidden shadow-2xl border-white/10">
        {/* Header */}
        <div className="p-3 border-b border-white/5 flex items-center justify-between bg-white/5">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-wider text-white/60">Copi Assistant</span>
          </div>
          <div className="flex items-center space-x-1">
            <button onClick={onExpand} className="p-1.5 hover:bg-white/10 rounded-md text-white/40 hover:text-white transition-colors">
              <Maximize2 size={14} />
            </button>
            <button onClick={onCollapse} className="p-1.5 hover:bg-white/10 rounded-md text-white/40 hover:text-white transition-colors">
              <X size={14} />
            </button>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                m.role === 'user' ? 'bg-accent text-white' : 'bg-white/5 text-white/80'
              }`}>
                {m.content}
              </div>
            </div>
          ))}
        </div>

        {/* Recent / Actions */}
        <div className="px-4 py-2 border-t border-white/5 bg-black/20">
          <div className="flex items-center justify-between text-[10px] text-white/40 uppercase font-bold mb-2">
            <span>Recent</span>
            <Plus size={12} className="cursor-pointer hover:text-white" />
          </div>
          <div className="space-y-1">
            <div className="text-xs text-white/60 hover:text-white cursor-pointer truncate py-1">Project Proposal...</div>
            <div className="text-xs text-white/60 hover:text-white cursor-pointer truncate py-1">Code Review: Auth...</div>
          </div>
        </div>

        {/* Input */}
        <div className="p-3 bg-white/5">
          <div className="relative flex items-center">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask anything..."
              className="w-full bg-white/10 border border-white/10 rounded-xl py-2.5 pl-4 pr-10 text-sm focus:outline-none focus:ring-1 focus:ring-accent/50 placeholder:text-white/20 transition-all"
            />
            <button
              onClick={handleSend}
              className="absolute right-2 p-1.5 text-accent hover:bg-accent/10 rounded-lg transition-colors"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CompactAssistant;
