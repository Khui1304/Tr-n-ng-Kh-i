import React from 'react';
import { METALS } from '../constants';

interface ControlPanelProps {
  leftMetal: string;
  rightMetal: string;
  onLeftChange: (s: string) => void;
  onRightChange: (s: string) => void;
  isRunning: boolean;
  onToggleRun: () => void;
  onReset: () => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  leftMetal,
  rightMetal,
  onLeftChange,
  onRightChange,
  isRunning,
  onToggleRun,
  onReset
}) => {
  const metalOptions = Object.values(METALS);

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200">
      <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
        Bảng Điều Khiển
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Left Electrode Selection */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-600">Điện cực Trái</label>
          <select 
            value={leftMetal} 
            onChange={(e) => onLeftChange(e.target.value)}
            disabled={isRunning}
            className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-50 transition-colors disabled:opacity-50"
          >
            {metalOptions.map((m) => (
              <option key={`l-${m.symbol}`} value={m.symbol} disabled={m.symbol === rightMetal}>
                {m.name} ({m.symbol}) - E⁰ = {m.E0 > 0 ? '+' : ''}{m.E0}V
              </option>
            ))}
          </select>
        </div>

        {/* Right Electrode Selection */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-600">Điện cực Phải</label>
          <select 
            value={rightMetal} 
            onChange={(e) => onRightChange(e.target.value)}
            disabled={isRunning}
            className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-50 transition-colors disabled:opacity-50"
          >
            {metalOptions.map((m) => (
              <option key={`r-${m.symbol}`} value={m.symbol} disabled={m.symbol === leftMetal}>
                 {m.name} ({m.symbol}) - E⁰ = {m.E0 > 0 ? '+' : ''}{m.E0}V
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={onToggleRun}
          className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-bold text-white transition-all transform active:scale-95 ${
            isRunning 
              ? 'bg-amber-500 hover:bg-amber-600 shadow-amber-500/30' 
              : 'bg-green-600 hover:bg-green-700 shadow-green-600/30'
          } shadow-lg`}
        >
          {isRunning ? (
            <>
              {/* Pause Icon */}
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>
              Tạm Dừng
            </>
          ) : (
            <>
              {/* Play Icon */}
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
              Bắt Đầu
            </>
          )}
        </button>

        <button
          onClick={onReset}
          className="px-6 py-3 rounded-lg font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors flex items-center gap-2"
        >
          {/* RotateCcw Icon */}
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>
          Đặt Lại
        </button>
      </div>
    </div>
  );
};