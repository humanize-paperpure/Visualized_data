import React, { useState, useEffect } from 'react';
import { Decoration5, Decoration8, Decoration10 } from '@jiaminghi/data-view-react';

const Header = () => {
  const [time, setTime] = useState(new Date().toLocaleString());

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setTime(`${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[100px] flex items-start justify-center pt-4 select-none z-50">
      <div className="absolute left-8 top-8 flex items-center gap-4 w-[400px]">
        <Decoration10 style={{ width: '100%', height: 5 }} color={['#00e5ff', '#00e5ff']} />
      </div>

      <div className="flex flex-col items-center relative z-10 -mt-2">
        <h1 className="text-[40px] font-bold tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-[#00e5ff] text-glow-cyan drop-shadow-lg">
          PaperPure数据可视化中心
        </h1>
        <div className="flex items-center justify-center w-full mt-2 relative">
          <Decoration5 style={{ width: 400, height: 40 }} color={['#00e5ff', '#0a1631']} />
          <span className="absolute top-0 text-[#00e5ff] text-sm tracking-widest bg-[#01040f] px-4">
            平台核心数据全景视图
          </span>
        </div>
      </div>

      <div className="absolute right-8 top-6 flex items-center gap-4 w-[400px] justify-end">
        <span className="text-[#00e5ff] font-mono text-xl tracking-wider">{time}</span>
        <Decoration8 reverse={true} style={{ width: 150, height: 30 }} color={['#00e5ff', '#0a1631']} />
      </div>
    </div>
  );
};

export default Header;
