import React from 'react';
import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';

const AgentRankingBar = () => {
  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' }
    },
    grid: {
      left: '5%',
      right: '5%',
      bottom: '10%',
      top: '15%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: ['代理', '代运', '代管', '佣金'],
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { 
        color: '#a0aec0',
        margin: 15,
        fontSize: 12
      }
    },
    yAxis: {
      type: 'value',
      splitLine: { 
        lineStyle: { 
          color: 'rgba(255,255,255,0.05)',
          type: 'dashed'
        } 
      },
      axisLabel: { color: '#a0aec0', fontFamily: 'Oswald' }
    },
    series: [
      {
        name: '活跃度',
        type: 'bar',
        barWidth: 12,
        showBackground: true,
        backgroundStyle: {
          color: 'rgba(255, 255, 255, 0.05)',
          borderRadius: [50, 50, 50, 50]
        },
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#00e5ff' },
            { offset: 0.5, color: '#3b82f6' },
            { offset: 1, color: '#a855f7' }
          ]),
          borderRadius: [50, 50, 50, 50],
          shadowBlur: 15,
          shadowColor: 'rgba(0, 229, 255, 0.5)'
        },
        data: [85, 65, 45, 90]
      }
    ]
  };

  return <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />;
};

export default AgentRankingBar;
