import React, { useEffect, useState } from 'react';
import { BorderBox13 } from '@jiaminghi/data-view-react';
import UserGrowthRadar from './charts/UserGrowthRadar';
import AgentRankingBar from './charts/AgentRankingBar';
import StatBox from './ui/StatBox';

function useSimulatedGrowth(
  initial: number,
  opts: { intervalMs?: number; minDelta?: number; maxDelta?: number; isDecimal?: boolean } = {}
) {
  const { intervalMs = 4000, minDelta = 5, maxDelta = 25, isDecimal = false } = opts;
  const [v, setV] = useState(initial);
  useEffect(() => {
    const t = setInterval(() => {
      const d = minDelta + Math.random() * (maxDelta - minDelta);
      const add = isDecimal ? Math.round(d * 100) / 100 : Math.floor(d);
      setV((x) => {
        const next = x + add;
        return isDecimal ? Math.round(next * 100) / 100 : next;
      });
    }, intervalMs);
    return () => clearInterval(t);
  }, [intervalMs, minDelta, maxDelta, isDecimal]);
  return v;
}

const PanelTitle = ({ title }: { title: string }) => (
  <div className="flex items-center gap-2 mb-2 pt-2 pl-4">
    <div className="w-1 h-4 bg-[#00e5ff] shadow-[0_0_8px_#00e5ff]"></div>
    <h3 className="text-base font-bold text-white tracking-widest text-glow-cyan">{title}</h3>
  </div>
);

const LeftPanel = () => {
  const totalUsers = useSimulatedGrowth(4117, { minDelta: 3, maxDelta: 18 });
  const todayReg = useSimulatedGrowth(808, { minDelta: 2, maxDelta: 12 });
  const inviteCount = useSimulatedGrowth(44, { minDelta: 1, maxDelta: 5 });
  const subAgentRecharge = useSimulatedGrowth(186.6, { isDecimal: true, minDelta: 2, maxDelta: 12 });
  const newCommission = useSimulatedGrowth(55.98, { isDecimal: true, minDelta: 1, maxDelta: 8 });
  const unwithdrawnCommission = useSimulatedGrowth(416.73, { isDecimal: true, minDelta: 5, maxDelta: 25 });

  return (
    <div className="flex flex-col h-full gap-6">
      {/* Top section: User Growth */}
      <div className="flex-1 relative">
        <BorderBox13 className="w-full h-full flex flex-col">
          <div className="p-4 flex flex-col h-full">
            <PanelTitle title="用户生态圈 / 用户增长雷达" />
            <div className="flex-1 flex items-center justify-center gap-6 mt-4">
              <div className="flex-[0_0_55%] h-full relative flex justify-center items-center">
                <UserGrowthRadar />
              </div>
              <div className="flex-[0_0_38%] flex flex-col justify-center">
                <StatBox label="总计用户" value={totalUsers} colorClass="text-[#00e5ff] text-glow-cyan" />
                <StatBox label="今日注册日增" value={todayReg} colorClass="text-white text-glow-cyan" />
              </div>
            </div>
          </div>
        </BorderBox13>
      </div>

      {/* Bottom section: Agent Ranking */}
      <div className="flex-1 relative">
        <BorderBox13 className="w-full h-full flex flex-col">
          <div className="p-4 flex flex-col h-full">
            <PanelTitle title="代理活跃度排行榜" />
            <div className="flex-1 flex items-center justify-center gap-2 mt-4">
              <div className="flex-[0_0_55%] h-full relative">
                <AgentRankingBar />
              </div>
              <div className="flex-[0_0_38%] flex flex-col justify-center gap-1">
                <StatBox label="今日邀请人数" value={inviteCount} colorClass="text-[#00e5ff]" />
                <StatBox label="子代理充值" value={subAgentRecharge} isCurrency colorClass="text-white" />
                <StatBox label="今日新增佣金" value={newCommission} isCurrency colorClass="text-[#00e5ff]" />
                <StatBox label="未提现佣金" value={unwithdrawnCommission} isCurrency colorClass="text-[#ef4444] text-glow-red" />
              </div>
            </div>
          </div>
        </BorderBox13>
      </div>
    </div>
  );
};

export default LeftPanel;
