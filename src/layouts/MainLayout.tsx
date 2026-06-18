import React from 'react'
import { TitleBar } from '../components/TitleBar'

export const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex flex-col h-screen bg-background border border-white/5 overflow-hidden">
      <TitleBar />
      <div className="flex-1 overflow-hidden flex">
        {children}
      </div>
    </div>
  )
}
