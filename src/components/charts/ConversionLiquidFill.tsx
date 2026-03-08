import React from 'react';
import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';
import 'echarts-liquidfill';

const ConversionLiquidFill = () => {
  const option = {
    series: [
      {
        type: 'liquidFill',
        data: [0.65, 0.55, 0.45],
        radius: '85%',
        center: ['50%', '50%'],
        color: ['#00e5ff', '#3b82f6', '#a855f7'],
        backgroundStyle: {
          color: 'rgba(0, 229, 255, 0.05)',
          borderWidth: 1,
          borderColor: 'rgba(0, 229, 255, 0.2)',
          shadowColor: 'rgba(0, 229, 255, 0.4)',
          shadowBlur: 20
        },
        outline: {
          show: true,
          borderDistance: 5,
          itemStyle: {
            borderWidth: 2,
            borderColor: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(0, 229, 255, 1)' },
              { offset: 1, color: 'rgba(0, 229, 255, 0.1)' }
            ]),
            shadowBlur: 10,
            shadowColor: 'rgba(0, 229, 255, 0.8)'
          }
        },
        label: {
          formatter: '用户波率\n\n{a|16.49%}',
          fontSize: 12,
          color: '#a0aec0',
          insideColor: '#fff',
          rich: {
            a: {
              fontSize: 26,
              fontWeight: 'bold',
              fontFamily: 'Oswald',
              color: '#fff',
              textShadowBlur: 10,
              textShadowColor: 'rgba(0, 229, 255, 0.8)'
            }
          }
        }
      }
    ]
  };

  return <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />;
};

export default ConversionLiquidFill;
