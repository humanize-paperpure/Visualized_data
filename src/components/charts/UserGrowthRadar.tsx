import React from 'react';
import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';

const UserGrowthRadar = () => {
  const option = {
    title: {
      text: '{a|今天 2493}\n{b|邀请 1624}',
      x: 'center',
      y: 'center',
      textStyle: {
        rich: {
          a: { fontSize: 16, color: '#fff', lineHeight: 24, fontWeight: 'bold', fontFamily: 'Oswald' },
          b: { fontSize: 14, color: '#a855f7', lineHeight: 24, fontFamily: 'Oswald' }
        }
      }
    },
    legend: {
      bottom: '0%',
      itemWidth: 8,
      itemHeight: 8,
      icon: 'circle',
      textStyle: { color: '#a0aec0', fontSize: 12 },
      data: ['直接 486', '邀请 1624']
    },
    series: [
      // Outer Ring - Direct
      {
        name: '直接',
        type: 'pie',
        radius: ['75%', '80%'],
        center: ['50%', '48%'],
        startAngle: 225,
        avoidLabelOverlap: false,
        label: { show: false },
        labelLine: { show: false },
        data: [
          { 
            value: 2493, 
            name: '今天直接', 
            itemStyle: { 
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: '#00e5ff' },
                { offset: 1, color: '#0077ff' }
              ]),
              shadowBlur: 15, 
              shadowColor: '#00e5ff' 
            } 
          },
          { 
            value: 486, 
            name: '直接 486', 
            itemStyle: { color: 'rgba(0, 229, 255, 0.1)' } 
          }
        ]
      },
      // Inner Ring - Invite
      {
        name: '邀请',
        type: 'pie',
        radius: ['55%', '60%'],
        center: ['50%', '48%'],
        startAngle: 225,
        avoidLabelOverlap: false,
        label: { show: false },
        labelLine: { show: false },
        data: [
          { 
            value: 1624, 
            name: '今天邀请', 
            itemStyle: { 
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: '#c084fc' },
                { offset: 1, color: '#7e22ce' }
              ]),
              shadowBlur: 15, 
              shadowColor: '#a855f7' 
            } 
          },
          { 
            value: 322, 
            name: '邀请 1624', 
            itemStyle: { color: 'rgba(168, 85, 247, 0.1)' } 
          }
        ]
      },
      // Decorative dashed ring
      {
        type: 'gauge',
        radius: '90%',
        center: ['50%', '48%'],
        startAngle: 0,
        endAngle: 360,
        splitNumber: 40,
        axisLine: { show: false },
        axisLabel: { show: false },
        axisTick: { show: false },
        splitLine: {
          show: true,
          length: 5,
          lineStyle: {
            color: 'rgba(0, 229, 255, 0.2)',
            width: 1
          }
        },
        detail: { show: false },
        pointer: { show: false }
      }
    ]
  };

  return <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />;
};

export default UserGrowthRadar;
