import React, { useEffect, useState } from 'react';
import { BorderBox13, BorderBox8 } from '@jiaminghi/data-view-react';
import CoreNetworkGraph from './charts/CoreNetworkGraph';
import Counter from './ui/Counter';

/** 定时增加数值，用于演示 Counter 滚动动画效果 */
function useSimulatedGrowth(
  initialValue: number,
  options: { intervalMs?: number; minDelta?: number; maxDelta?: number; isDecimal?: boolean } = {}
) {
  const { intervalMs = 3500, minDelta = 8, maxDelta = 35, isDecimal = false } = options;
  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    const timer = setInterval(() => {
      const delta = minDelta + Math.random() * (maxDelta - minDelta);
      const add = isDecimal ? Math.round(delta * 100) / 100 : Math.floor(delta);
      setValue((v) => {
        const next = v + add;
        return isDecimal ? Math.round(next * 100) / 100 : next;
      });
    }, intervalMs);
    return () => clearInterval(timer);
  }, [intervalMs, minDelta, maxDelta, isDecimal]);

  return value;
}

const CenterPanel = () => {
  const rechargeValue = useSimulatedGrowth(3169.0, { isDecimal: true, minDelta: 12, maxDelta: 58 });
  const orderValue = useSimulatedGrowth(2997, { minDelta: 5, maxDelta: 28 });
  const directRecharge = useSimulatedGrowth(2719.4, { isDecimal: true, minDelta: 8, maxDelta: 35, intervalMs: 4000 });
  const inviteRecharge = useSimulatedGrowth(449.6, { isDecimal: true, minDelta: 3, maxDelta: 15, intervalMs: 4000 });
  const todayPoints = useSimulatedGrowth(4.2, { isDecimal: true, minDelta: 0.1, maxDelta: 0.5, intervalMs: 5000 });

  return (
    <div className="flex flex-col h-full gap-4">
      {/* Top Core Metrics */}
      <div className="flex gap-6 h-[170px]">
        {/* Recharge Card */}
        <div className="flex-1 relative">
          <BorderBox8 reverse={true} className="w-full h-full">
            <div className="flex flex-col items-center justify-center w-full h-full pt-4">
              <div className="text-gray-300 text-base mb-1 tracking-widest">今日充值</div>
              <div className="text-[#4ade80] text-5xl font-oswald font-bold text-glow-green leading-none mb-2 tracking-wider flex items-center justify-center">
                <span className="text-3xl mr-1 font-sans">¥</span>
                <Counter
                  value={rechargeValue}
                  fontSize={48}
                  padding={4}
                  places={[1000, 100, 10, 1, '.', 0.1, 0.01]}
                  textColor="#4ade80"
                  fontWeight="bold"
                  gradientFrom="transparent"
                  gradientTo="transparent"
                />
              </div>
              <div className="text-xs text-gray-400 mt-1 flex items-center justify-center gap-2">
                <span>直接</span>
                <span className="text-white mx-1 flex items-center">
                  <span className="text-sm mr-0.5 font-sans">¥</span>
                  <Counter value={directRecharge} fontSize={18} padding={1} places={[1000, 100, 10, 1, '.', 0.1, 0.01]} textColor="white" gradientFrom="transparent" gradientTo="transparent" />
                </span>
                <span className="opacity-50">|</span>
                <span>邀请</span>
                <span className="text-white mx-1 flex items-center">
                  <span className="text-sm mr-0.5 font-sans">¥</span>
                  <Counter value={inviteRecharge} fontSize={18} padding={1} places={[100, 10, 1, '.', 0.1, 0.01]} textColor="white" gradientFrom="transparent" gradientTo="transparent" />
                </span>
              </div>
            </div>
          </BorderBox8>
        </div>
        
        {/* Order Card */}
        <div className="flex-1 relative">
          <BorderBox8 className="w-full h-full">
            <div className="flex flex-col items-center justify-center w-full h-full pt-4">
              <div className="text-gray-300 text-base mb-1 tracking-widest">今日订单</div>
              <div className="text-[#00e5ff] text-5xl font-oswald font-bold text-glow-cyan leading-none mb-2 tracking-wider flex items-center justify-center">
                <Counter
                  value={orderValue}
                  fontSize={48}
                  padding={4}
                  textColor="#00e5ff"
                  fontWeight="bold"
                  gradientFrom="transparent"
                  gradientTo="transparent"
                />
              </div>
              <div className="text-xs text-gray-400 mt-1 flex items-center justify-center">
                今日积分 <span className="text-white mx-1 flex items-center"><Counter value={todayPoints} fontSize={18} padding={1} places={[1, '.', 0.1]} textColor="white" gradientFrom="transparent" gradientTo="transparent" /><span className="text-xs ml-0.5 font-sans">万</span></span>
              </div>
            </div>
          </BorderBox8>
        </div>
      </div>

      {/* Main 3D Graph / Network Visualization */}
      <div className="flex-1 relative w-full mt-2">
        <BorderBox13 className="w-full h-full flex flex-col">
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10">
            <div className="px-6 py-1 bg-[rgba(0,229,255,0.1)] border border-[rgba(0,229,255,0.3)] rounded text-sm text-[#00e5ff] tracking-widest backdrop-blur-sm shadow-[0_0_10px_rgba(0,229,255,0.2)]">
              3D社会接触裂变网络
            </div>
          </div>
          
          <div className="flex-1 relative w-full h-full p-2">
            <CoreNetworkGraph />
          </div>
        </BorderBox13>
      </div>
    </div>
  );
};

export default CenterPanel;
