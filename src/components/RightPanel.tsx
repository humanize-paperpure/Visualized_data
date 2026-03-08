import React, { useEffect, useState } from 'react';
import { BorderBox13 } from '@jiaminghi/data-view-react';
import TrendAreaChart from './charts/TrendAreaChart';
import ConversionLiquidFill from './charts/ConversionLiquidFill';
import Counter from './ui/Counter';
import StatBox from './ui/StatBox';

const PanelTitle = ({ title }: { title: string }) => (
  <div className="flex items-center gap-2 mb-2 pt-2 pl-4">
    <div className="w-1 h-4 bg-[#00e5ff] shadow-[0_0_8px_#00e5ff]"></div>
    <h3 className="text-base font-bold text-white tracking-widest text-glow-cyan">{title}</h3>
  </div>
);

const RightPanel = () => {
  const [pendingShare, setPendingShare] = useState(0);
  const [directRate, setDirectRate] = useState(22.46);
  const [inviteRate, setInviteRate] = useState(7.33);
  const [deregRate, setDeregRate] = useState(1.2);

  useEffect(() => {
    const t = setInterval(() => {
      setPendingShare((v) => v + Math.floor(Math.random() * 3));
      setDirectRate((v) => Math.round(Math.min(99.99, Math.max(0, v + (Math.random() - 0.5) * 2)) * 100) / 100);
      setInviteRate((v) => Math.round(Math.min(99.99, Math.max(0, v + (Math.random() - 0.5) * 1.5)) * 100) / 100);
      setDeregRate((v) => Math.round(Math.min(99.99, Math.max(0, v + (Math.random() - 0.5) * 0.5)) * 100) / 100);
    }, 4500);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="flex flex-col h-full gap-6">
      {/* Top Section: Trend Chart */}
      <div className="flex-1 relative">
        <BorderBox13 className="w-full h-full flex flex-col">
          <div className="p-4 flex flex-col h-full">
            <div className="flex justify-between items-center pr-4">
              <PanelTitle title="充值金额趋势 (90天)" />
            </div>
            <div className="flex-1 relative w-full mt-2">
              <TrendAreaChart />
            </div>
          </div>
        </BorderBox13>
      </div>

      {/* Bottom Section: Liquid Fill */}
      <div className="flex-1 relative">
        <BorderBox13 className="w-full h-full flex flex-col">
          <div className="p-4 pr-6 flex flex-col h-full">
            <div className="flex justify-between items-start">
              <PanelTitle title="用户充值率" />
              <div className="border border-[rgba(0,229,255,0.3)] bg-[rgba(0,229,255,0.05)] px-3 py-1 rounded text-center">
                <div className="text-gray-400 text-[10px]">待审核分享</div>
                <div className="text-[#00e5ff] font-oswald text-lg leading-none mt-1 flex justify-center">
                  <Counter value={pendingShare} fontSize={24} padding={1} textColor="#00e5ff" gradientFrom="transparent" gradientTo="transparent" />
                </div>
              </div>
            </div>
            <div className="flex-1 flex mt-2 justify-center">
              <div className="flex-[0_0_50%] h-full relative flex justify-center items-center">
                <ConversionLiquidFill />
              </div>
              <div className="flex-[0_0_42%] flex flex-col justify-center gap-1 pl-6 pr-6">
                <StatBox label="直接用户" value={directRate} unit="%" colorClass="text-[#00e5ff] text-glow-cyan" />
                <StatBox label="邀请用户" value={inviteRate} unit="%" colorClass="text-[#a855f7]" />
                <StatBox label="总用户" value={deregRate} unit="%" colorClass="text-white" />
              </div>
            </div>
          </div>
        </BorderBox13>
      </div>
    </div>
  );
};

export default RightPanel;
