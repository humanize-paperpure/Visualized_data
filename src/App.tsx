import React, { useState, useEffect } from 'react';
import { useScalePage } from './hooks/useScalePage';
import Header from './components/Header';
import LeftPanel from './components/LeftPanel';
import CenterPanel from './components/CenterPanel';
import RightPanel from './components/RightPanel';
import { motion } from 'framer-motion';

function App() {
  const scale = useScalePage({ width: 1920, height: 1080 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Avoid setting state unnecessarily in strict mode if just using for animation trigger
    // But since framer-motion handles mount animations automatically, we can just let it run.
    const timer = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-screen h-screen bg-[#01040f] bg-tech-grid flex items-center justify-center overflow-hidden relative">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00e5ff] rounded-full blur-[200px] opacity-10 pointer-events-none"></div>
      
      <div 
        className={`relative flex flex-col origin-center transition-opacity duration-1000 ${mounted ? 'opacity-100' : 'opacity-0'}`}
        style={{
          width: 1920,
          height: 1080,
          transform: `scale(${scale})`
        }}
      >
        <Header />

        <div className="flex-1 flex justify-between px-8 pb-8 pt-2 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="w-[460px] h-full flex flex-col gap-6"
          >
            <LeftPanel />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="flex-1 h-full flex flex-col gap-6"
          >
            <CenterPanel />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="w-[460px] h-full flex flex-col gap-6"
          >
            <RightPanel />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default App;
