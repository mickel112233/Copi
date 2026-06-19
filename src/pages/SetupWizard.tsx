import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Shield, CheckCircle, ArrowRight, Download, Laptop } from 'lucide-react';
import { Button } from '../components/UI';

const steps = [
  {
    id: 'welcome',
    title: 'Welcome to Copi',
    description: 'Your intelligent AI coworker, designed for the modern desktop.',
    icon: <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center text-accent mb-6"><Cpu size={32} /></div>
  },
  {
    id: 'hardware',
    title: 'Hardware Detection',
    description: 'We are optimizing Copi for your system specifications.',
    icon: <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-500 mb-6"><Laptop size={32} /></div>,
    content: (
      <div className="space-y-3 w-full">
        <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg border border-white/10">
          <span className="text-white/60">CPU</span>
          <span className="font-medium text-white">Apple M3 Pro</span>
        </div>
        <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg border border-white/10">
          <span className="text-white/60">Memory</span>
          <span className="font-medium text-white">18 GB</span>
        </div>
        <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg border border-white/10">
          <span className="text-white/60">GPU</span>
          <span className="font-medium text-white">14-core GPU</span>
        </div>
      </div>
    )
  },
  {
    id: 'model',
    title: 'Model Recommendation',
    description: 'Based on your hardware, we recommend the Copi-Pro model.',
    icon: <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center text-purple-500 mb-6"><Cpu size={32} /></div>,
    content: (
      <div className="p-4 bg-accent/10 border border-accent/20 rounded-xl w-full text-left">
        <h4 className="font-semibold text-accent mb-1">Copi-Pro (Recommended)</h4>
        <p className="text-sm text-white/60">Optimized for speed and accuracy on your system.</p>
      </div>
    )
  },
  {
    id: 'download',
    title: 'Downloading Assets',
    description: 'Preparing your local AI environment...',
    icon: <div className="w-16 h-16 bg-yellow-500/20 rounded-full flex items-center justify-center text-yellow-500 mb-6"><Download size={32} /></div>,
    content: (
      <div className="w-full space-y-2">
        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '65%' }}
            className="h-full bg-accent"
          />
        </div>
        <div className="flex justify-between text-xs text-white/40 font-mono">
          <span>65%</span>
          <span>1.2 GB / 2.4 GB</span>
        </div>
      </div>
    )
  },
  {
    id: 'permissions',
    title: 'Permissions',
    description: 'Copi needs access to certain features to assist you.',
    icon: <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center text-red-500 mb-6"><Shield size={32} /></div>,
    content: (
      <div className="space-y-2 w-full text-left">
        {['File System Access', 'Screen Recording', 'Accessibility'].map(p => (
          <div key={p} className="flex items-center space-x-3 p-2 bg-white/5 rounded-lg">
             <div className="w-2 h-2 rounded-full bg-yellow-500" />
             <span className="text-sm text-white/80">{p}</span>
          </div>
        ))}
      </div>
    )
  },
  {
    id: 'complete',
    title: 'Setup Complete',
    description: 'Welcome to the future of work. Copi is ready to assist you.',
    icon: <div className="w-16 h-16 bg-success/20 rounded-full flex items-center justify-center text-success mb-6"><CheckCircle size={32} /></div>
  }
];

const SetupWizard: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const next = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const prev = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  return (
    <div className="h-full w-full flex items-center justify-center bg-background p-8">
      <motion.div
        layout
        className="w-full max-w-md glass-card p-10 flex flex-col items-center text-center relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-white/5">
          <motion.div
            className="h-full bg-accent"
            animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex flex-col items-center w-full"
          >
            {steps[currentStep].icon}
            <h2 className="text-2xl font-bold mb-2">{steps[currentStep].title}</h2>
            <p className="text-white/60 mb-8">{steps[currentStep].description}</p>
            {steps[currentStep].content}
          </motion.div>
        </AnimatePresence>

        <div className="flex w-full space-x-4 mt-8">
          {currentStep > 0 && currentStep < steps.length - 1 && (
            <Button variant="ghost" onClick={prev} className="flex-1">
              Back
            </Button>
          )}
          <Button variant="primary" onClick={next} className="flex-1 group">
            {currentStep === steps.length - 1 ? 'Get Started' : 'Continue'}
            <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

export default SetupWizard;
