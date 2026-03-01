import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Head from 'next/head';
import { loadConfig, PresetConfig } from '../lib/config';
import { saveState, loadState } from '../lib/sessionStorage';
import HeartProgress from '../components/HeartProgress';
import FloatingEmojis from '../components/FloatingEmojis';

export default function Home() {
  const [config, setConfig] = useState<PresetConfig | null>(null);
  const [currentStep, setCurrentStep] = useState(1);

  useEffect(() => {
    const cfg = loadConfig();
    setConfig(cfg);
    
    const saved = loadState();
    if (saved) {
      setCurrentStep(saved.currentStep);
    }
  }, []);

  useEffect(() => {
    if (config) {
      saveState({ currentStep, unlockedFragments: [], completedInteractions: [] });
    }
  }, [currentStep, config]);

  if (!config) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  const totalSteps = 7;

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="text-center space-y-8 px-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', duration: 0.8 }}
              className="text-7xl mb-6"
            >
              💌
            </motion.div>
            <motion.h1 
              className="text-5xl font-serif mb-4"
              style={{ color: config.theme.primary }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              {config.names}
            </motion.h1>
            <motion.p 
              className="text-xl text-gray-600 mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              ✨ A special journey awaits ✨
            </motion.p>
            <motion.button 
              onClick={handleNext}
              className="px-8 py-4 rounded-full font-medium text-lg shadow-lg transform transition-all hover:scale-105"
              style={{ backgroundColor: config.theme.accent }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              💖 Begin Our Story
            </motion.button>
          </div>
        );
      
      case 2:
        return (
          <div className="space-y-8 px-4">
            <motion.div 
              className="text-6xl text-center mb-6"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🌸
            </motion.div>
            <h2 className="text-3xl font-serif text-center mb-6">The First Moment</h2>
            <motion.div 
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <p className="text-lg text-gray-700 leading-relaxed">
                🌟 Do you remember the first time our eyes met? That magical moment when time seemed to stand still... 
              </p>
            </motion.div>
          </div>
        );
      
      case 3:
        return (
          <div className="space-y-8 px-4">
            <motion.div 
              className="text-6xl text-center mb-6"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🦋
            </motion.div>
            <h2 className="text-3xl font-serif text-center mb-6">Growing Together</h2>
            <motion.div 
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <p className="text-lg text-gray-700 leading-relaxed">
                💫 Every laugh we shared, every adventure we took, brought us closer. You became my favorite person.
              </p>
            </motion.div>
          </div>
        );
      
      case 4:
        return (
          <div className="space-y-8 px-4">
            <motion.div 
              className="text-6xl text-center mb-6"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              💝
            </motion.div>
            <h2 className="text-3xl font-serif text-center mb-6">Special Memories</h2>
            <motion.div 
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <p className="text-lg text-gray-700 leading-relaxed">
                🎀 From late-night talks to silly jokes, from quiet moments to loud celebrations - every memory with you is precious.
              </p>
            </motion.div>
          </div>
        );
      
      case 5:
        return (
          <div className="space-y-8 px-4">
            <motion.div 
              className="text-6xl text-center mb-6"
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            >
              ✨
            </motion.div>
            <h2 className="text-3xl font-serif text-center mb-6">Unlock My Heart</h2>
            <motion.button 
              onClick={handleNext}
              className="w-full px-8 py-6 rounded-full font-medium text-xl shadow-xl"
              style={{ backgroundColor: config.theme.accent }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              💖 Reveal My Feelings
            </motion.button>
          </div>
        );
      
      case 6:
        return (
          <div className="space-y-8 px-4">
            <motion.div 
              className="text-6xl text-center mb-6"
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🌟
            </motion.div>
            <h2 className="text-3xl font-serif text-center mb-6">One More Secret</h2>
            <motion.button 
              onClick={handleNext}
              className="w-full px-8 py-6 rounded-full font-medium text-xl shadow-xl"
              style={{ backgroundColor: config.theme.accent }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              ✨ Unlock Final Message
            </motion.button>
          </div>
        );
      
      case 7:
        return (
          <div className="space-y-8 px-4">
            <motion.div 
              className="text-6xl text-center mb-6"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              💕
            </motion.div>
            <h2 className="text-3xl font-serif text-center mb-6">My Heart's Message</h2>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="text-center text-2xl font-serif p-8 rounded-3xl shadow-2xl bg-white/90 backdrop-blur-sm"
            >
              <div className="mb-6 text-6xl">💖</div>
              <p className="leading-relaxed text-gray-800">
                {config.finalMessage}
              </p>
              <div className="mt-6 text-5xl">✨💕✨</div>
            </motion.div>
          </div>
        );
      
      default:
        return <div>Step {currentStep}</div>;
    }
  };

  return (
    <>
      <Head>
        <title>Pocket Storybook - {config.names}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      
      <div 
        className="min-h-screen relative overflow-hidden"
        style={{ 
          background: `linear-gradient(135deg, ${config.theme.muted} 0%, ${config.theme.primary}20 100%)` 
        }}
      >
        <FloatingEmojis />
        
        <div className="relative z-10 container mx-auto px-4 py-6 min-h-screen flex flex-col">
          <div className="mb-6">
            <HeartProgress current={currentStep} total={totalSteps} />
          </div>

          <div className="flex-1 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.4 }}
                className="w-full max-w-lg"
              >
                {renderStep()}
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.div 
            className="flex gap-4 pb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {currentStep > 1 && (
              <motion.button
                onClick={handleBack}
                className="flex-1 px-6 py-4 rounded-full border-2 font-medium text-lg transition-all shadow-lg bg-white"
                style={{ borderColor: config.theme.primary, color: config.theme.primary }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                ← Back
              </motion.button>
            )}
            {currentStep < totalSteps && (
              <motion.button
                onClick={handleNext}
                className="flex-1 px-6 py-4 rounded-full font-medium text-lg transition-all shadow-lg"
                style={{ backgroundColor: config.theme.primary }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Next →
              </motion.button>
            )}
          </motion.div>
        </div>
      </div>
    </>
  );
}
