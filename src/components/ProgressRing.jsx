import React from 'react';

export const ProgressRing = ({ percentage = 0, radius = 45, size = 20, children, topic = 'Progress' }) => {
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percentage / 100) * circumference;

  const getColor = (percent) => {
    if (percent < 30) return '#ef4444';
    if (percent < 60) return '#f59e0b';
    if (percent < 90) return '#84cc16';
    return '#22c55e';
  };

  const color = getColor(percentage);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative flex items-center justify-center">
        <svg width={radius * 2 + size} height={radius * 2 + size} className="drop-shadow-sm">
          <circle
            cx={radius + size / 2}
            cy={radius + size / 2}
            r={radius}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth={size}
            opacity="0.15"
          />
          <circle
            cx={radius + size / 2}
            cy={radius + size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={size}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{
              transition: 'stroke-dashoffset 0.35s',
              transform: 'rotate(-90deg)',
              transformOrigin: '50% 50%'
            }}
          />
        </svg>
        <div className="absolute text-center">
          <div className="text-2xl font-bold text-slate-900">{Math.round(percentage)}%</div>
          <div className="text-[11px] uppercase tracking-wide text-slate-500">{topic}</div>
        </div>
      </div>
      {children && <div>{children}</div>}
    </div>
  );
};
