import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Plus, Settings, MessageSquare,
  Paperclip, Send, Command, Cpu,
  Globe, Shield, User,
  Bell, Palette, Lock, Info, X
} from 'lucide-react';
import { Button } from '../components/UI';

const MainWindow: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<'chat' | 'settings'>('chat');
  const [showCommandPalette, setShowCommandPalette] = useState(false);
  const [conversations] = useState([
    { id: 1, title: 'Analyze System Architecture', date: '2h ago' },
    { id: 2, title: 'Refactor Auth Service', date: '5h ago' },
    { id: 3, title: 'Project Roadmap 2024', date: 'Yesterday' },
  ]);

  // Handle Ctrl+K
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setShowCommandPalette(true);
      }
      if (e.key === 'Escape') {
        setShowCommandPalette(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="h-full w-full flex bg-background text-white relative overflow-hidden">
      {/* Sidebar */}
      <aside className="w-72 border-r border-white/5 flex flex-col bg-black/20 backdrop-blur-md">
        <div className="p-6">
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center font-bold">C</div>
            <span className="font-bold text-xl tracking-tight">Copi</span>
          </div>

          <Button variant="glass" className="w-full justify-start space-x-2 mb-6">
            <Plus size={18} />
            <span>New Chat</span>
          </Button>

          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" size={16} />
            <input
              className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-accent/50"
              placeholder="Search conversations..."
            />
          </div>

          <nav className="space-y-1">
             <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-3 ml-2">Recent Chats</p>
             {conversations.map(conv => (
               <div
                 key={conv.id}
                 className="group flex items-center justify-between p-2 rounded-lg hover:bg-white/5 cursor-pointer transition-colors"
                >
                 <div className="flex items-center space-x-3 truncate">
                   <MessageSquare size={16} className="text-white/40" />
                   <span className="text-sm text-white/70 group-hover:text-white truncate">{conv.title}</span>
                 </div>
                 <span className="text-[10px] text-white/20 whitespace-nowrap">{conv.date}</span>
               </div>
             ))}
          </nav>
        </div>

        <div className="mt-auto p-4 border-t border-white/5">
           <button
            onClick={() => setActiveTab('settings')}
            className={`flex items-center space-x-3 w-full p-3 rounded-xl transition-colors ${activeTab === 'settings' ? 'bg-white/10 text-white' : 'text-white/50 hover:bg-white/5 hover:text-white'}`}
           >
             <Settings size={18} />
             <span className="text-sm font-medium">Settings</span>
           </button>
           <button
            onClick={onClose}
            className="flex items-center space-x-3 w-full p-3 rounded-xl text-white/50 hover:bg-white/5 hover:text-white transition-colors mt-1"
           >
             <X size={18} />
             <span className="text-sm font-medium">Exit to Orb</span>
           </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative">
        {/* Top Bar */}
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-8 bg-black/10">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
              <Cpu size={14} className="text-accent" />
              <span className="text-xs font-medium">Copi-Pro v2</span>
              <div className="w-1.5 h-1.5 rounded-full bg-success shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
            </div>
          </div>

          <div className="flex items-center space-x-3">
             <button
              onClick={() => setShowCommandPalette(true)}
              className="flex items-center space-x-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg text-white/40 hover:text-white transition-colors"
             >
               <Command size={14} />
               <span className="text-xs font-medium">⌘ K</span>
             </button>
             <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-accent to-purple-500 border border-white/20" />
          </div>
        </header>

        {/* Dynamic View */}
        <div className="flex-1 overflow-hidden">
          {activeTab === 'chat' ? (
            <ChatView />
          ) : (
            <SettingsView onBack={() => setActiveTab('chat')} />
          )}
        </div>
      </main>

      {/* Command Palette Overlay */}
      <AnimatePresence>
        {showCommandPalette && (
          <CommandPalette onClose={() => setShowCommandPalette(false)} />
        )}
      </AnimatePresence>
    </div>
  );
};

const ChatView = () => {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hello! I'm Copi. I can help you write code, analyze data, or just brainstorm ideas. What's on your mind?" }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { role: 'user', content: input }]);
    setInput('');
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'assistant', content: 'I have analyzed the request. Based on current system metrics and project context, I recommend implementing a modular approach using the Service Pattern.' }]);
    }, 1200);
  };

  return (
    <div className="h-full flex flex-col p-8 max-w-4xl mx-auto w-full">
      <div className="flex-1 overflow-y-auto space-y-8 pr-4">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex space-x-4 max-w-[80%] ${m.role === 'user' ? 'flex-row-reverse space-x-reverse' : 'flex-row'}`}>
              <div className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center ${m.role === 'user' ? 'bg-accent' : 'bg-white/10'}`}>
                {m.role === 'user' ? <User size={16} /> : <div className="w-2 h-2 rounded-full bg-accent" />}
              </div>
              <div className={`p-4 rounded-2xl ${m.role === 'user' ? 'bg-accent text-white' : 'bg-white/5 border border-white/5 text-white/90'}`}>
                <p className="text-sm leading-relaxed">{m.content}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 relative">
        <div className="glass-card p-2 flex flex-col border-white/10 shadow-2xl">
          <textarea
            rows={3}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            className="w-full bg-transparent p-4 text-sm focus:outline-none resize-none placeholder:text-white/20"
            placeholder="Type your message here... (Shift + Enter for new line)"
          />
          <div className="flex items-center justify-between px-4 py-2 border-t border-white/5">
             <div className="flex items-center space-x-2">
                <button className="p-2 text-white/30 hover:text-white transition-colors rounded-lg hover:bg-white/5">
                  <Paperclip size={18} />
                </button>
                <button className="p-2 text-white/30 hover:text-white transition-colors rounded-lg hover:bg-white/5">
                  <Globe size={18} />
                </button>
             </div>
             <Button size="sm" onClick={handleSend} className="space-x-2">
                <span>Send</span>
                <Send size={14} />
             </Button>
          </div>
        </div>
        <p className="text-center text-[10px] text-white/20 mt-4">
          Copi can make mistakes. Verify important information.
        </p>
      </div>
    </div>
  );
};

const SettingsView = ({ onBack }: { onBack: () => void }) => {
  const sections = [
    { icon: <User size={18} />, label: 'General' },
    { icon: <Palette size={18} />, label: 'Appearance' },
    { icon: <Cpu size={18} />, label: 'AI Model' },
    { icon: <Lock size={18} />, label: 'Privacy' },
    { icon: <Shield size={18} />, label: 'Permissions' },
    { icon: <Bell size={18} />, label: 'Notifications' },
    { icon: <Info size={18} />, label: 'About' },
  ];

  return (
    <div className="h-full flex flex-col p-8 max-w-5xl mx-auto w-full overflow-y-auto">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold">Settings</h2>
        <Button variant="ghost" onClick={onBack}>Done</Button>
      </div>

      <div className="flex space-x-12">
        <aside className="w-48 space-y-1">
          {sections.map(s => (
            <button
              key={s.label}
              className={`flex items-center space-x-3 w-full p-2.5 rounded-lg text-sm transition-colors ${s.label === 'Appearance' ? 'bg-accent/10 text-accent' : 'text-white/50 hover:bg-white/5 hover:text-white'}`}
            >
              {s.icon}
              <span className="font-medium">{s.label}</span>
            </button>
          ))}
        </aside>

        <div className="flex-1 space-y-8">
           <section>
             <h3 className="text-sm font-bold text-white/30 uppercase tracking-widest mb-4">Appearance</h3>
             <div className="glass-card p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Glassmorphism Effect</p>
                    <p className="text-xs text-white/40">Enable translucent background effects</p>
                  </div>
                  <div className="w-10 h-5 bg-accent rounded-full relative">
                    <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full" />
                  </div>
                </div>
                <div className="border-t border-white/5 pt-6 flex items-center justify-between">
                  <div>
                    <p className="font-medium">Accent Color</p>
                    <p className="text-xs text-white/40">Choose your primary UI color</p>
                  </div>
                  <div className="flex space-x-2">
                    {['#3B82F6', '#8B5CF6', '#EC4899', '#10B981'].map(c => (
                      <div key={c} style={{ backgroundColor: c }} className={`w-6 h-6 rounded-full border-2 ${c === '#3B82F6' ? 'border-white' : 'border-transparent'}`} />
                    ))}
                  </div>
                </div>
             </div>
           </section>

           <section>
             <h3 className="text-sm font-bold text-white/30 uppercase tracking-widest mb-4">Permissions</h3>
             <div className="glass-card p-6 space-y-4">
                {[
                  { label: 'File System', desc: 'Allow Copi to read and write files in your workspace', level: 'High' },
                  { label: 'Screen Capture', desc: 'Used for providing context on what you are seeing', level: 'Medium' },
                  { label: 'Browser Automation', desc: 'Allows Copi to perform actions in your web browser', level: 'System' }
                ].map(p => (
                  <div key={p.label} className="flex items-start justify-between p-4 bg-white/5 rounded-xl border border-white/5">
                    <div>
                      <div className="flex items-center space-x-2">
                        <p className="font-medium">{p.label}</p>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded uppercase font-bold ${p.level === 'System' ? 'bg-red-500/20 text-red-500' : 'bg-yellow-500/20 text-yellow-500'}`}>{p.level}</span>
                      </div>
                      <p className="text-xs text-white/40 mt-1">{p.desc}</p>
                    </div>
                    <Button variant="ghost" size="sm">Configure</Button>
                  </div>
                ))}
             </div>
           </section>
        </div>
      </div>
    </div>
  );
};

const CommandPalette = ({ onClose }: { onClose: () => void }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-start justify-center pt-[15vh]"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, y: -20 }}
        animate={{ scale: 1, y: 0 }}
        className="w-full max-w-2xl bg-[#1a1f26] rounded-2xl shadow-2xl border border-white/10 overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        <div className="p-4 border-b border-white/5 flex items-center space-x-4">
          <Search className="text-white/30" size={20} />
          <input
            autoFocus
            className="w-full bg-transparent text-lg focus:outline-none placeholder:text-white/20"
            placeholder="Type a command or search..."
          />
        </div>
        <div className="p-2 max-h-[400px] overflow-y-auto">
          {[
            { icon: <Plus size={18} />, label: 'New Chat', shortcut: '⌘ N' },
            { icon: <Settings size={18} />, label: 'Open Settings', shortcut: '⌘ ,' },
            { icon: <MessageSquare size={18} />, label: 'Clear History', shortcut: '⌘ ⌫' },
            { icon: <Globe size={18} />, label: 'Search Web', shortcut: '⌘ S' },
            { icon: <Info size={18} />, label: 'Setup Wizard', shortcut: '⌘ ⇧ W' },
          ].map((cmd, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-accent hover:text-white cursor-pointer group transition-colors">
              <div className="flex items-center space-x-3">
                <div className="text-white/40 group-hover:text-white/80">{cmd.icon}</div>
                <span className="font-medium">{cmd.label}</span>
              </div>
              <span className="text-[10px] bg-white/10 px-2 py-1 rounded text-white/40 group-hover:bg-white/20 group-hover:text-white/80">{cmd.shortcut}</span>
            </div>
          ))}
        </div>
        <div className="p-3 bg-black/20 border-t border-white/5 flex items-center justify-between text-[10px] text-white/30 font-bold uppercase tracking-widest">
           <span>Navigate with arrows, Enter to select</span>
           <span>ESC to close</span>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default MainWindow;
