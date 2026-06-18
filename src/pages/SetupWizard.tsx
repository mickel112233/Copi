import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight, ChevronLeft, Check, Monitor, Cpu, Download, ShieldCheck, Sparkles } from 'lucide-react'
import { cn } from '../lib/utils'

interface Step {
  title: string
  description: string
  icon: React.ReactNode
}

const steps: Step[] = [
  {
    title: "Welcome to Copi",
    description: "Your new AI coworker is ready to assist you. Let's get everything set up for your workflow.",
    icon: <Sparkles className="w-12 h-12 text-accent" />
  },
  {
    title: "Hardware Detection",
    description: "Checking your system specifications to optimize AI performance locally.",
    icon: <Monitor className="w-12 h-12 text-accent" />
  },
  {
    title: "Model Recommendation",
    description: "Based on your hardware, we recommend starting with Llama 3 (8B) for a balance of speed and power.",
    icon: <Cpu className="w-12 h-12 text-accent" />
  },
  {
    title: "Downloading Assets",
    description: "Downloading the necessary AI weights and processing tools. This might take a few minutes.",
    icon: <Download className="w-12 h-12 text-accent" />
  },
  {
    title: "Permissions",
    description: "Copi needs certain permissions to interact with your system and apps effectively.",
    icon: <ShieldCheck className="w-12 h-12 text-accent" />
  },
  {
    title: "Ready to Go!",
    description: "Setup is complete. You can now start using Copi as your personal AI assistant.",
    icon: <div className="w-12 h-12 bg-success/20 rounded-full flex items-center justify-center"><Check className="w-8 h-8 text-success" /></div>
  }
]

export const SetupWizard: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0)

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      onComplete()
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-background p-8">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full" />
      </div>

      <div className="w-full max-w-2xl glass-panel p-12 flex flex-col items-center text-center relative z-10">
        <div className="mb-8 flex gap-2">
          {steps.map((_, idx) => (
            <div
              key={idx}
              className={cn(
                "h-1.5 rounded-full transition-all duration-500",
                idx === currentStep ? "w-8 bg-accent" : idx < currentStep ? "w-4 bg-success/50" : "w-4 bg-white/10"
              )}
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center"
          >
            <div className="mb-6 p-4 bg-white/5 rounded-2xl border border-white/5 shadow-inner">
              {steps[currentStep].icon}
            </div>
            <h1 className="text-3xl font-bold mb-4 tracking-tight">{steps[currentStep].title}</h1>
            <p className="text-white/60 text-lg leading-relaxed max-w-md">
              {steps[currentStep].description}
            </p>

            {currentStep === 3 && (
              <div className="w-full mt-8">
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "65%" }}
                    className="h-full bg-accent"
                  />
                </div>
                <div className="mt-2 text-xs text-white/40 flex justify-between">
                  <span>Downloading...</span>
                  <span>65% (2.4 GB / 4.0 GB)</span>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-12 flex gap-4 w-full justify-between items-center">
          <button
            onClick={handleBack}
            className={cn(
              "btn-ghost flex items-center gap-2",
              currentStep === 0 && "opacity-0 pointer-events-none"
            )}
          >
            <ChevronLeft size={18} />
            Back
          </button>

          <button
            onClick={handleNext}
            className="btn-primary flex items-center gap-2 min-w-[140px] justify-center py-3"
          >
            {currentStep === steps.length - 1 ? "Get Started" : "Continue"}
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
