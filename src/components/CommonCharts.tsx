/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

// Monthly collection chart
export const CollectionAreaChart: React.FC = () => {
  // Collection data: Jan - Jun 2026 (amount in currency Thousands)
  const data = [
    { month: 'Jan', revenue: 42, expenses: 31 },
    { month: 'Feb', revenue: 45, expenses: 29 },
    { month: 'Mar', revenue: 51, expenses: 35 },
    { month: 'Apr', revenue: 48, expenses: 30 },
    { month: 'May', revenue: 58, expenses: 38 },
    { month: 'Jun', revenue: 64, expenses: 32 },
  ];

  const maxVal = 70;
  const height = 160;
  const width = 360;
  const padBottom = 25;
  const padLeft = 30;
  const padRight = 10;
  const padTop = 10;

  const chartWidth = width - padLeft - padRight;
  const chartHeight = height - padTop - padBottom;

  const pointsRev = data.map((d, index) => {
    const x = padLeft + (index / (data.length - 1)) * chartWidth;
    const y = padTop + chartHeight - (d.revenue / maxVal) * chartHeight;
    return `${x},${y}`;
  }).join(' ');

  const pointsExp = data.map((d, idx) => {
    const x = padLeft + (idx / (data.length - 1)) * chartWidth;
    const y = padTop + chartHeight - (d.expenses / maxVal) * chartHeight;
    return `${x},${y}`;
  }).join(' ');

  const areaRevPoints = `${padLeft},${padTop + chartHeight} ${pointsRev} ${width - padRight},${padTop + chartHeight}`;
  const areaExpPoints = `${padLeft},${padTop + chartHeight} ${pointsExp} ${width - padRight},${padTop + chartHeight}`;

  return (
    <div className="w-full h-full flex flex-col justify-between">
      <div className="flex justify-between items-center text-xs mb-3">
        <div className="flex gap-4">
          <div className="flex items-center gap-1.5 font-medium text-emerald-600">
            <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block"></span>
            Maintenance Collections
          </div>
          <div className="flex items-center gap-1.5 font-medium text-rose-500">
            <span className="w-3 h-3 rounded-full bg-rose-400 inline-block"></span>
            Operational Expenses
          </div>
        </div>
        <span className="text-gray-400 font-mono">In Thousands (₹)</span>
      </div>

      <div className="relative flex-1">
        <svg className="w-full h-full overflow-visible" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
          <defs>
            <linearGradient id="gradientRev" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgb(16, 185, 129)" stopOpacity="0.15" />
              <stop offset="100%" stopColor="rgb(16, 185, 129)" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="gradientExp" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgb(244, 63, 94)" stopOpacity="0.15" />
              <stop offset="100%" stopColor="rgb(244, 63, 94)" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((r, idx) => {
            const h = padTop + chartHeight * r;
            const val = Math.round(maxVal - r * maxVal);
            return (
              <g key={idx}>
                <line x1={padLeft} y1={h} x2={width - padRight} y2={h} stroke="#F1F5F9" strokeWidth="1" strokeDasharray="3,3" />
                <text x={padLeft - 8} y={h + 4} textAnchor="end" fill="#94A3B8" className="text-[10px] font-mono leading-none">{val}k</text>
              </g>
            );
          })}

          {/* Area Gradients */}
          <polygon points={areaRevPoints} fill="url(#gradientRev)" />
          <polygon points={areaExpPoints} fill="url(#gradientExp)" />

          {/* Line drawings */}
          <polyline fill="none" stroke="#10B981" strokeWidth="2.5" points={pointsRev} strokeLinecap="round" />
          <polyline fill="none" stroke="#F43F5E" strokeWidth="2" points={pointsExp} strokeLinecap="round" strokeDasharray="4,2" />

          {/* X Axis & Labels */}
          <line x1={padLeft} y1={padTop + chartHeight} x2={width - padRight} y2={padTop + chartHeight} stroke="#E2E8F0" />
          {data.map((d, index) => {
            const x = padLeft + (index / (data.length - 1)) * chartWidth;
            return (
              <g key={index}>
                <text x={x} y={height - 5} textAnchor="middle" fill="#64748B" className="text-[10px] font-medium">{d.month}</text>
                <circle cx={x} cy={padTop + chartHeight - (d.revenue / maxVal) * chartHeight} r="4" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.5" />
                <circle cx={x} cy={padTop + chartHeight - (d.expenses / maxVal) * chartHeight} r="3" fill="#F43F5E" stroke="#FFFFFF" strokeWidth="1.5" />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};

// Circular Ring Donut metric
interface DonutProgressProps {
  percentage: number;
  label: string;
  sublabel: string;
  colorClass?: string; // e.g. "text-blue-500" or similar
  colorHex?: string; // "#3b82f6"
}

export const DonutProgress: React.FC<DonutProgressProps> = ({ 
  percentage, 
  label, 
  sublabel, 
  colorHex = '#3B82F6' 
}) => {
  const radius = 35;
  const stroke = 6;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex items-center gap-4">
      <div className="relative w-24 h-24 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90">
          <circle cx="48" cy="48" r={radius} fill="transparent" stroke="#F1F5F9" strokeWidth={stroke} />
          <circle 
            cx="48" 
            cy="48" 
            r={radius} 
            fill="transparent" 
            stroke={colorHex} 
            strokeWidth={stroke} 
            strokeDasharray={circumference} 
            strokeDashoffset={strokeDashoffset} 
            strokeLinecap="round"
            className="transition-all duration-700 ease-out"
          />
        </svg>
        <span className="absolute text-xl font-bold text-gray-800 tracking-tight">{percentage}%</span>
      </div>
      <div>
        <h4 className="font-semibold text-gray-900 text-sm leading-snug">{label}</h4>
        <p className="text-xs text-gray-400 mt-0.5 leading-normal">{sublabel}</p>
      </div>
    </div>
  );
};

// Complaint Category Bar Chart
export const ComplaintCategoryChart: React.FC<{ 
  data: { category: string; count: number; colorClass: string }[] 
}> = ({ data }) => {
  const maxCount = Math.max(...data.map(d => d.count), 1);

  return (
    <div className="space-y-3.5">
      {data.map((item, idx) => {
        const barWidth = `${(item.count / maxCount) * 100}%`;
        return (
          <div key={idx} className="space-y-1">
            <div className="flex justify-between items-center text-xs">
              <span className="font-medium text-gray-700 text-[11px] uppercase tracking-wide">{item.category}</span>
              <span className="font-mono text-gray-500 font-semibold">{item.count} raised</span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
              <div 
                style={{ width: barWidth }} 
                className={`h-full rounded-full ${item.colorClass} transition-all duration-500`}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
