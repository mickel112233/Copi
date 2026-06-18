import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ChevronLeft,
  Settings as SettingsIcon,
  Cpu,
  Eye,
  Shield,
  Lock,
  Info,
  ChevronRight
} from 'lucide-react'
import { cn } from '../lib/utils'

interface ToggleProps {
  enabled: boolean
  onChange: (val: boolean) => void
}

const Toggle: React.FC<ToggleProps> = ({ enabled, onChange }) => (
  <button
    onClick={() => onChange(!enabled)}
    className={cn(
      "w-10 h-5 rounded-full transition-colors relative flex items-center px-1",
      enabled ? "bg-accent" : "bg-white/10"
    )}
  >
    <motion.div
      animate={{ x: enabled ? 20 : 0 }}
      className="w-3 h-3 bg-white rounded-full shadow-sm"
    />
  </button>
)

export const Settings: React.FC = () => {
  const [activeSection, setActiveSection] = useState('General')
  const [settings, setSettings] = useState({
    launchAtLogin: true,
    stayOnTop: false,
    hardwareAcceleration: true,
    collectTelemetry: false,
    autoUpdate: true,
  })

  const sections = [
    { name: 'General', icon: <SettingsIcon size={18} /> },
    { name: 'Appearance', icon: <Eye size={18} /> },
    { name: 'AI Model', icon: <Cpu size={18} /> },
    { name: 'Privacy', icon: <Shield size={18} /> },
    { name: 'Permissions', icon: <Lock size={18} /> },
    { name: 'About', icon: <Info size={18} /> },
  ]

  const updateSetting = (key: keyof typeof settings, val: boolean) => {
    setSettings(prev => ({ ...prev, [key]: val }))
  }

  return (
    <div className="flex-1 flex overflow-hidden bg-background">
      {/* Settings Sidebar */}
      <div className="w-64 border-r border-white/5 p-4 flex flex-col gap-6">
        <div className="flex items-center gap-2 px-2 py-2 mb-2">
          <button
            onClick={() => window.location.hash = '#/'}
            className="p-1.5 hover:bg-white/5 rounded-lg transition-colors text-white/40 hover:text-white"
          >
            <ChevronLeft size={20} />
          </button>
          <h1 className="font-bold text-xl">Settings</h1>
        </div>

        <div className="flex flex-col gap-1">
          {sections.map(section => (
            <button
              key={section.name}
              onClick={() => setActiveSection(section.name)}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-sm",
                activeSection === section.name ? "bg-accent/10 text-accent font-medium" : "text-white/50 hover:bg-white/5 hover:text-white"
              )}
            >
              {section.icon}
              {section.name}
            </button>
          ))}
        </div>
      </div>

      {/* Settings Content */}
      <div className="flex-1 overflow-y-auto p-12">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-8">{activeSection}</h2>

          {activeSection === 'General' && (
            <div className="space-y-6">
              <div className="glass-panel p-6 border-white/5 space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-medium">Launch at Login</span>
                    <span className="text-xs text-white/40">Automatically start Copi when you log in.</span>
                  </div>
                  <Toggle
                    enabled={settings.launchAtLogin}
                    onChange={(v) => updateSetting('launchAtLogin', v)}
                  />
                </div>
                <div className="h-px bg-white/5" />
                <div className="flex items-center justify-between">
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-medium">Always on Top</span>
                    <span className="text-xs text-white/40">Keep the main window above all other windows.</span>
                  </div>
                  <Toggle
                    enabled={settings.stayOnTop}
                    onChange={(v) => updateSetting('stayOnTop', v)}
                  />
                </div>
                <div className="h-px bg-white/5" />
                <div className="flex items-center justify-between">
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-medium">Auto Update</span>
                    <span className="text-xs text-white/40">Keep Copi updated with the latest features.</span>
                  </div>
                  <Toggle
                    enabled={settings.autoUpdate}
                    onChange={(v) => updateSetting('autoUpdate', v)}
                  />
                </div>
              </div>
            </div>
          )}

          {activeSection === 'Permissions' && (
            <div className="space-y-4">
               {[
                 { title: 'Read Only', desc: 'Allow Copi to see your screen and files.', active: true, color: 'text-success' },
                 { title: 'File Changes', desc: 'Allow Copi to create and edit files.', active: false, color: 'text-warning' },
                 { title: 'System Actions', desc: 'Allow Copi to execute system commands.', active: false, color: 'text-error' },
                 { title: 'Browser Automation', desc: 'Allow Copi to control your web browser.', active: false, color: 'text-error' },
               ].map((p, i) => (
                 <div key={i} className="glass-panel p-5 border-white/5 flex items-center justify-between group hover:border-white/10 transition-colors">
                    <div className="flex gap-4">
                      <div className={cn("w-10 h-10 rounded-full flex items-center justify-center shrink-0 bg-white/5", p.active ? "bg-accent/10 text-accent" : "text-white/20")}>
                        <Lock size={20} />
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-sm font-semibold">{p.title}</span>
                        <span className="text-xs text-white/40">{p.desc}</span>
                      </div>
                    </div>
                    <button className={cn(
                      "px-4 py-1.5 rounded-lg text-xs font-bold transition-all",
                      p.active ? "bg-success/20 text-success border border-success/20" : "bg-white/5 text-white/40 border border-white/10 hover:bg-white/10"
                    )}>
                      {p.active ? 'ENABLED' : 'ENABLE'}
                    </button>
                 </div>
               ))}
            </div>
          )}

          {activeSection === 'AI Model' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 rounded-2xl bg-accent/5 border border-accent/20">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                    <Cpu size={24} className="text-accent" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold">Llama 3 8B</span>
                    <span className="text-xs text-white/50">Optimized for your hardware</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-success font-medium text-sm">
                  <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
                  Running Locally
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {['Mistral 7B', 'Llama 3 70B', 'Claude 3.5 Sonnet', 'GPT-4o'].map((m, i) => (
                  <div key={i} className="glass-panel p-4 border-white/5 hover:border-accent/30 transition-all cursor-pointer group">
                    <div className="flex items-center justify-between mb-2">
                       <span className="font-semibold text-sm">{m}</span>
                       <ChevronRight size={14} className="text-white/20 group-hover:text-accent transition-colors" />
                    </div>
                    <div className="flex gap-1">
                      {i === 0 ? (
                        <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded text-white/40">LOCAL</span>
                      ) : (
                        <span className="text-[10px] bg-accent/10 px-2 py-0.5 rounded text-accent">CLOUD</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
