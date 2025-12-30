import React, { useMemo } from 'react';
import { CellCalculation } from '../types';

interface GalvanicCellSVGProps {
  calculation: CellCalculation;
  elapsedTime: number;
  isRunning: boolean;
}

export const GalvanicCellSVG: React.FC<GalvanicCellSVGProps> = ({ calculation, elapsedTime, isRunning }) => {
  const { anode, cathode, isLeftAnode } = calculation;
  
  // Assign positions based on who is anode/cathode
  const leftMetal = isLeftAnode ? anode : cathode;
  const rightMetal = isLeftAnode ? cathode : anode;
  
  // Dynamic scaling for electrodes based on time (simulation of mass loss/gain)
  // Anode loses mass (shrinks), Cathode gains mass (grows)
  const shrinkFactor = Math.max(0.7, 1 - (elapsedTime * 0.005));
  const growFactor = Math.min(1.3, 1 + (elapsedTime * 0.005));

  const leftScale = isLeftAnode ? shrinkFactor : growFactor;
  const rightScale = isLeftAnode ? growFactor : shrinkFactor;

  // Beaker configuration
  const beakerWidth = 140;
  const beakerHeight = 180;
  const liquidLevel = 140;

  // Solution colors
  const leftSolutionColor = leftMetal.ionColor;
  const rightSolutionColor = rightMetal.ionColor;

  return (
    <div className="w-full h-[450px] relative flex justify-center items-center overflow-visible select-none">
       {/* Main SVG Container */}
      <svg viewBox="0 0 800 500" className="w-full h-full drop-shadow-xl" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="glassGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.4)" />
            <stop offset="20%" stopColor="rgba(255,255,255,0.1)" />
            <stop offset="80%" stopColor="rgba(255,255,255,0.1)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.4)" />
          </linearGradient>
          
          <linearGradient id="wireGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="50%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>

          {/* Glow for bulb */}
          <filter id="bulbGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* --- WIRE CONNECTION & CIRCUIT --- */}
        {/* Wire Path: Left Electrode -> Voltmeter/Bulb -> Right Electrode */}
        <path 
          d="M 220 180 V 80 H 380 H 420 H 580 V 180" 
          fill="none" 
          stroke="#475569" 
          strokeWidth="4" 
          strokeLinecap="round"
        />

        {/* Voltmeter / Bulb Group centered */}
        <g transform="translate(400, 80)">
           {/* Voltmeter Box */}
           <rect x="-35" y="-35" width="70" height="70" rx="10" fill="#f8fafc" stroke="#334155" strokeWidth="2" />
           <text x="0" y="-10" textAnchor="middle" fontSize="10" fill="#64748B">VÔN KẾ</text>
           <text x="0" y="15" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#0f172a" fontFamily="monospace">
             {isRunning ? calculation.emf.toFixed(3) : '0.000'} V
           </text>
           
           {/* Light Bulb (Parallel visually, simplified as sticking out or overlay) */}
           {/* Let's draw the bulb above the voltmeter to indicate parallel circuit in a diagrammatic way */}
           <g transform="translate(0, -60)">
             <path d="M -15 20 Q -20 0 0 -20 Q 20 0 15 20" fill={isRunning ? "#FDE047" : "#CBD5E1"} stroke="#64748B" strokeWidth="1" filter={isRunning ? "url(#bulbGlow)" : ""}/>
             <rect x="-8" y="20" width="16" height="10" fill="#94A3B8" />
             {isRunning && (
                <circle cx="0" cy="0" r="25" fill="rgba(253, 224, 71, 0.3)" className="animate-pulse" />
             )}
           </g>
        </g>

        {/* --- SALT BRIDGE --- */}
        {/* Inverted U-shape connecting beakers */}
        <path 
          d="M 280 250 V 180 A 40 40 0 0 1 520 180 V 250" 
          fill="none" 
          stroke="rgba(255,255,255,0.8)" 
          strokeWidth="30" 
          strokeLinecap="butt"
          className="opacity-80"
        />
        <path 
          d="M 280 250 V 180 A 40 40 0 0 1 520 180 V 250" 
          fill="none" 
          stroke="rgba(200, 230, 255, 0.5)" 
          strokeWidth="24" 
        />
        {/* Salt Bridge Plugs */}
        <rect x="268" y="240" width="24" height="10" fill="#FFF" opacity="0.5" />
        <rect x="508" y="240" width="24" height="10" fill="#FFF" opacity="0.5" />


        {/* --- LEFT BEAKER & CONTENTS --- */}
        <g transform="translate(150, 200)">
          {/* Back of beaker */}
          <path d={`M 0 0 H ${beakerWidth} V ${beakerHeight} H 0 Z`} fill={leftSolutionColor} stroke="none" />
          <path d={`M 0 0 H ${beakerWidth} V ${beakerHeight} H 0 Z`} fill="url(#glassGradient)" />
          <rect x="0" y="0" width={beakerWidth} height={beakerHeight} fill="none" stroke="#94A3B8" strokeWidth="2" rx="5" />
          
          {/* Left Electrode */}
          {/* Centered at x=70 */}
          <g transform="translate(70, -20)">
            {/* The metal plate */}
            <rect 
              x={-20 * leftScale} 
              y="0" 
              width={40 * leftScale} 
              height={160} 
              fill={leftMetal.color} 
              stroke="#475569" 
              strokeWidth="1"
            />
            <text x="0" y="80" textAnchor="middle" fill={leftMetal.textColor} fontWeight="bold" fontSize="14" style={{pointerEvents: 'none'}}>
              {leftMetal.symbol}
            </text>
            {/* Label: Anode/Cathode */}
            <text x="0" y="-10" textAnchor="middle" fill={isLeftAnode ? "#EF4444" : "#3B82F6"} fontWeight="bold" fontSize="14">
              {isLeftAnode ? "ANODE (-)" : "CATHODE (+)"}
            </text>
          </g>
          
          {/* Solution Label */}
          <text x={beakerWidth/2} y={beakerHeight + 25} textAnchor="middle" className="text-sm font-semibold fill-slate-600">
             Dd {leftMetal.symbol}(NO₃){leftMetal.valence > 1 ? '₂' : ''}
          </text>
        </g>

        {/* --- RIGHT BEAKER & CONTENTS --- */}
        <g transform="translate(510, 200)">
          {/* Back of beaker */}
          <path d={`M 0 0 H ${beakerWidth} V ${beakerHeight} H 0 Z`} fill={rightSolutionColor} stroke="none" />
          <path d={`M 0 0 H ${beakerWidth} V ${beakerHeight} H 0 Z`} fill="url(#glassGradient)" />
          <rect x="0" y="0" width={beakerWidth} height={beakerHeight} fill="none" stroke="#94A3B8" strokeWidth="2" rx="5" />

          {/* Right Electrode */}
          <g transform="translate(70, -20)">
             <rect 
              x={-20 * rightScale} 
              y="0" 
              width={40 * rightScale} 
              height={160} 
              fill={rightMetal.color} 
              stroke="#475569" 
              strokeWidth="1"
            />
             <text x="0" y="80" textAnchor="middle" fill={rightMetal.textColor} fontWeight="bold" fontSize="14" style={{pointerEvents: 'none'}}>
              {rightMetal.symbol}
            </text>
            <text x="0" y="-10" textAnchor="middle" fill={!isLeftAnode ? "#EF4444" : "#3B82F6"} fontWeight="bold" fontSize="14">
              {!isLeftAnode ? "ANODE (-)" : "CATHODE (+)"}
            </text>
          </g>

          {/* Solution Label */}
          <text x={beakerWidth/2} y={beakerHeight + 25} textAnchor="middle" className="text-sm font-semibold fill-slate-600">
             Dd {rightMetal.symbol}(NO₃){rightMetal.valence > 1 ? '₂' : ''}
          </text>
        </g>

        {/* --- ANIMATIONS --- */}
        {isRunning && (
          <>
            {/* Electrons Flowing */}
            {/* Direction: From Anode to Cathode */}
            {/* If Left is Anode, move Left->Right. If Right is Anode, move Right->Left */}
            <g>
              {[0, 1, 2, 3, 4].map((i) => {
                 // Path logic for animation along the wire
                 // The 'd' of the wire is M 220 180 V 80 H 380 ... H 580 V 180
                 // Total length approx 800 units.
                 const isLtoR = isLeftAnode;
                 const animName = isLtoR ? 'flow-left-right' : 'flow-right-left';
                 
                 return (
                   <circle key={`e-${i}`} r="4" fill="#EAB308" opacity="0.8">
                     <animateMotion 
                       dur="2s" 
                       repeatCount="indefinite" 
                       begin={`${i * 0.4}s`}
                       path={isLtoR ? "M 220 180 V 80 H 580 V 180" : "M 580 180 V 80 H 220 V 180"}
                       keyPoints="0;1"
                       keyTimes="0;1"
                       calcMode="linear"
                     />
                     <title>Electron (e-)</title>
                   </circle>
                 );
              })}
              {/* Electron Label */}
              <text x="400" y="60" textAnchor="middle" fill="#EAB308" fontSize="12" fontWeight="bold">e⁻</text>
            </g>

            {/* Ions in Solution Animation */}
            {/* Anode Side: Metal dissolves (M -> M+). Visual: Bubble up from electrode */}
            <g transform={isLeftAnode ? "translate(220, 300)" : "translate(580, 300)"}>
              {[0, 1, 2].map(i => (
                <g key={`anode-ion-${i}`} opacity="0">
                   <circle r="8" fill="#FFF" stroke="#EF4444" strokeWidth="1" />
                   <text y="3" textAnchor="middle" fontSize="10" fill="#EF4444">{anode.symbol}{anode.valence}+</text>
                   <animateTransform 
                      attributeName="transform"
                      type="translate"
                      from="-10 0"
                      to={`30 -50`}
                      dur="3s"
                      begin={`${i}s`}
                      repeatCount="indefinite"
                      values="0 0; 20 -30; 40 -10; 60 -40" 
                    />
                    <animate attributeName="opacity" values="0;1;0" dur="3s" begin={`${i}s`} repeatCount="indefinite"/>
                </g>
              ))}
            </g>

             {/* Cathode Side: Ions deposit (M+ -> M). Visual: Move from solution to electrode */}
             <g transform={!isLeftAnode ? "translate(220, 300)" : "translate(580, 300)"}>
              {[0, 1, 2].map(i => (
                <g key={`cathode-ion-${i}`} opacity="0">
                   <circle r="8" fill="#FFF" stroke="#3B82F6" strokeWidth="1" />
                   <text y="3" textAnchor="middle" fontSize="10" fill="#3B82F6">{cathode.symbol}{cathode.valence}+</text>
                   <animateTransform 
                      attributeName="transform"
                      type="translate"
                      from="40 -40"
                      to="0 0"
                      dur="3s"
                      begin={`${i}s`}
                      repeatCount="indefinite"
                    />
                    <animate attributeName="opacity" values="0;1;0" dur="3s" begin={`${i}s`} repeatCount="indefinite"/>
                </g>
              ))}
            </g>

            {/* Salt Bridge Ions */}
            {/* Anions (Cl-) -> Anode. Cations (K+) -> Cathode */}
            <g>
               {/* Cl- moving to Anode */}
               {[0, 1, 2].map(i => {
                 const destX = isLeftAnode ? 280 : 520;
                 const startX = 400; // Center of bridge roughly
                 // Simply animate circles along bridge path towards anode
                 // Path segment roughly: M 400 180 ... to side
                 return (
                   <g key={`cl-${i}`}>
                     <circle r="6" fill="#FFF" stroke="#10B981" strokeWidth="1">
                        <animateMotion 
                           dur="3s"
                           repeatCount="indefinite"
                           begin={`${i}s`}
                           path={isLeftAnode ? "M 400 180 H 280 V 230" : "M 400 180 H 520 V 230"}
                        />
                     </circle>
                   </g>
                 )
               })}
                {/* K+ moving to Cathode */}
               {[0, 1, 2].map(i => {
                 return (
                   <g key={`k-${i}`}>
                     <circle r="6" fill="#FFF" stroke="#8B5CF6" strokeWidth="1">
                        <animateMotion 
                           dur="3s"
                           repeatCount="indefinite"
                           begin={`${i+0.5}s`}
                           path={!isLeftAnode ? "M 400 180 H 280 V 230" : "M 400 180 H 520 V 230"}
                        />
                     </circle>
                   </g>
                 )
               })}
            </g>
          </>
        )}
        
        {/* ION LEGEND - Moved outside isRunning check so it's always visible */}
        <g transform="translate(400, 150)">
             <rect x="-65" y="-14" width="130" height="28" rx="14" fill="rgba(255,255,255,0.95)" stroke="#cbd5e1" strokeWidth="1" filter="drop-shadow(0 2px 2px rgba(0,0,0,0.1))" />
             
             {/* Cl- */}
             <g transform="translate(-30, 0)">
               <circle r="6" fill="#FFF" stroke="#10B981" strokeWidth="2" />
               <text x="10" y="4" fontSize="12" fill="#334155" fontWeight="bold">Cl⁻</text>
             </g>

             {/* Separator */}
             <line x1="0" y1="-8" x2="0" y2="8" stroke="#cbd5e1" strokeWidth="1" />

             {/* K+ */}
             <g transform="translate(30, 0)">
               <circle r="6" fill="#FFF" stroke="#8B5CF6" strokeWidth="2" />
               <text x="10" y="4" fontSize="12" fill="#334155" fontWeight="bold">K⁺</text>
             </g>
        </g>

      </svg>
    </div>
  );
};
