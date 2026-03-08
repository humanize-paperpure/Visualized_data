import React from 'react';
import Counter from './Counter';

function parseNumericValue(v: string | number): number {
  if (typeof v === 'number') return v;
  return parseFloat(String(v).replace(/,/g, '')) || 0;
}

function getColorFromClass(colorClass?: string): string {
  if (!colorClass) return 'white';
  const match = colorClass.match(/text-\[([#\w]+)\]/);
  if (match) return match[1];
  if (colorClass.includes('text-white')) return 'white';
  if (colorClass.includes('ef4444')) return '#ef4444';
  if (colorClass.includes('00e5ff')) return '#00e5ff';
  if (colorClass.includes('4ade80')) return '#4ade80';
  if (colorClass.includes('a855f7')) return '#a855f7';
  return 'white';
}

interface StatBoxProps {
  label: string;
  value: string | number;
  colorClass?: string;
  isCurrency?: boolean;
  unit?: string;
}

const StatBox: React.FC<StatBoxProps> = ({ label, value, colorClass = 'text-white', isCurrency = false, unit }) => {
  let numValue = parseNumericValue(value);
  if (isCurrency || numValue % 1 !== 0) {
    numValue = Math.round(numValue * 100) / 100;
  }
  const textColor = getColorFromClass(colorClass);

  return (
    <div className="flex flex-col mb-4">
      <div className="text-[#a0aec0] text-sm mb-1">{label}</div>
      <div className={`font-oswald text-2xl tracking-wider flex items-center ${colorClass}`}>
        {isCurrency && <span className="text-sm mr-1 font-sans font-normal">¥</span>}
        <Counter
          value={numValue}
          fontSize={28}
          padding={2}
          textColor={textColor}
          fontWeight={500}
          gradientFrom="transparent"
          gradientTo="transparent"
        />
        {unit && <span className="text-xs ml-1 font-sans font-normal text-gray-400">{unit}</span>}
      </div>
    </div>
  );
};

export default StatBox;
