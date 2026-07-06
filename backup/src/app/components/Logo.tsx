import React from 'react';

export function Logo({ className = "w-10 h-10" }: { className?: string }) {
  const Gear = ({ cx, cy, r }: { cx: number, cy: number, r: number }) => (
    <g transform={`translate(${cx}, ${cy})`}>
      {[0, 45, 90, 135].map(angle => (
        <rect 
          key={angle} 
          x={-r * 0.25} 
          y={-r} 
          width={r * 0.5} 
          height={r * 2} 
          fill="white" 
          transform={`rotate(${angle})`} 
          rx={r * 0.05} 
        />
      ))}
      <circle cx={0} cy={0} r={r * 0.8} fill="white" />
      <circle cx={0} cy={0} r={r * 0.35} fill="#0050B3" />
    </g>
  );

  return (
    <svg viewBox="0 0 200 120" className={className} xmlns="http://www.w3.org/2000/svg">
      <g fill="#0050B3">
        {/* Central connecting block */}
        <rect x="60" y="35" width="80" height="50" />
        
        {/* Left Side Bumps */}
        <circle cx={55} cy={35} r={25} />
        <circle cx={55} cy={85} r={25} />
        <circle cx={30} cy={60} r={28} />
        <rect x="30" y="35" width="50" height="50" />

        {/* Right Side Bumps */}
        <circle cx={145} cy={35} r={25} />
        <circle cx={145} cy={85} r={25} />
        <circle cx={170} cy={60} r={28} />
        <rect x="120" y="35" width="50" height="50" />
      </g>

      {/* Left Gears */}
      <Gear cx={45} cy={55} r={14} />
      <Gear cx={68} cy={72} r={10} />

      {/* Right Gears */}
      <Gear cx={135} cy={55} r={14} />
      <Gear cx={158} cy={72} r={10} />
    </svg>
  );
}
