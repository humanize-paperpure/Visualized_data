import React, { useEffect, useMemo, useState } from 'react';
import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';
import Counter from '../ui/Counter';

// Deterministic random to ensure pure render
const pseudoRandom = (seed: number) => {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
};

// Generate magnetic field / wormhole like graph data
const generateGraphData = () => {
  const nodes = [];
  const lines = [];
  const colors = ['#00e5ff', '#a855f7', '#4ade80', '#3b82f6'];

  const nodeCount = 100;
  for (let i = 0; i < nodeCount; i++) {
    const r = pseudoRandom(i);
    const r2 = pseudoRandom(i + 1000);
    
    // Distribute nodes mostly left and right (magnetic poles)
    const isLeft = r > 0.5;
    const sign = isLeft ? -1 : 1;
    
    // Elliptical distribution
    const baseX = 200 + r2 * 200;
    const x = sign * baseX;
    
    // Y spread
    const y = (pseudoRandom(i + 2000) - 0.5) * 300;
    
    const color = colors[Math.floor(pseudoRandom(i + 3000) * colors.length)];
    const isLarge = pseudoRandom(i + 4000) > 0.8;

    nodes.push({
      id: `node_${i}`,
      x: x,
      y: y,
      symbolSize: isLarge ? (4 + r * 6) : (2 + r * 2),
      itemStyle: {
        color: color,
        shadowBlur: 15,
        shadowColor: color
      }
    });

    // Create curve paths from center to poles
    lines.push({
      coords: [[0, 0], [x, y]],
      lineStyle: {
        color: color,
        opacity: 0.1 + r * 0.1,
        // Curveness depends on whether it's upper or lower hemisphere
        curveness: (y > 0 ? 0.3 : -0.3) * (0.5 + r2 * 0.5)
      }
    });
    
    // Sometimes connect poles directly to create outer rings
    if (i % 5 === 0) {
      lines.push({
        coords: [[x, y], [-x, -y]],
        lineStyle: {
          color: color,
          opacity: 0.05,
          curveness: 0.8
        }
      });
    }
  }

  return { nodes, lines };
};

const CoreNetworkGraph = () => {
  const graphData = useMemo(() => generateGraphData(), []);
  const [userCount, setUserCount] = useState(4117);
  useEffect(() => {
    const t = setInterval(() => setUserCount((v) => v + Math.floor(Math.random() * 8 + 2)), 5000);
    return () => clearInterval(t);
  }, []);

  const option = {
    backgroundColor: 'transparent',
    xAxis: { show: false, min: -500, max: 500 },
    yAxis: { show: false, min: -300, max: 300 },
    series: [
      {
        type: 'graph',
        coordinateSystem: 'cartesian2d',
        layout: 'none',
        data: graphData.nodes,
        silent: true,
        z: 2
      },
      {
        type: 'lines',
        coordinateSystem: 'cartesian2d',
        data: graphData.lines,
        effect: {
          show: true,
          period: 5,
          trailLength: 0.5,
          color: '#fff',
          symbolSize: 2
        },
        lineStyle: {
          width: 1
        },
        z: 1
      }
    ]
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Absolute Central 3D Glass Sphere */}
      <div className="absolute z-10 w-[120px] h-[120px] rounded-full glass-sphere flex flex-col items-center justify-center">
        <div className="font-oswald text-3xl font-bold text-white text-glow-cyan tracking-wider mt-2 flex justify-center">
          <Counter value={userCount} fontSize={36} padding={2} textColor="white" gradientFrom="transparent" gradientTo="transparent" />
        </div>
        <div className="text-[#00e5ff] text-xs mt-1">
          用户总数
        </div>
      </div>
      
      {/* ECharts Background Network */}
      <div className="absolute inset-0 z-0">
        <ReactECharts 
          option={option} 
          style={{ height: '100%', width: '100%' }} 
          opts={{ renderer: 'canvas' }} 
        />
      </div>
    </div>
  );
};

export default CoreNetworkGraph;
