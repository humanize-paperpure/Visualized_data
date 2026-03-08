import React from 'react';
import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';

const TrendAreaChart = () => {
  const option = {
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(5, 14, 32, 0.8)',
      borderColor: '#4ade80',
      textStyle: { color: '#fff' },
      axisPointer: { type: 'line', lineStyle: { color: 'rgba(74, 222, 128, 0.5)' } }
    },
    legend: {
      top: 0,
      right: 10,
      textStyle: { color: '#a0aec0', fontSize: 12 },
      data: ['直接', '用户']
    },
    grid: { left: '3%', right: '4%', bottom: '3%', top: '25%', containLabel: true },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: ['0天', '15天', '30天', '45天', '60天', '75天', '90天'],
      axisLabel: { color: '#a0aec0', fontSize: 10 },
      axisLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } }
    },
    yAxis: {
      type: 'value',
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)', type: 'dashed' } },
      axisLabel: { color: '#a0aec0', fontSize: 10 }
    },
    series: [
      {
        name: '用户',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 8,
        itemStyle: { color: '#4ade80', shadowBlur: 10, shadowColor: '#4ade80' },
        lineStyle: { width: 3, shadowBlur: 10, shadowColor: 'rgba(74, 222, 128, 0.5)' },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(74, 222, 128, 0.6)' },
            { offset: 0.8, color: 'rgba(74, 222, 128, 0.05)' },
            { offset: 1, color: 'rgba(74, 222, 128, 0)' }
          ])
        },
        data: [100, 180, 150, 420, 320, 450, 580],
        markPoint: {
          data: [
            { 
              name: '最大值', 
              type: 'max', 
              symbolSize: 60,
              itemStyle: { color: 'rgba(74, 222, 128, 0.2)', borderColor: '#4ade80', borderWidth: 1 },
              label: { color: '#fff', formatter: '爆发增长\n{c}' }
            }
          ]
        }
      }
    ]
  };

  return <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />;
};

export default TrendAreaChart;
