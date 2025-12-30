import React, { useState, useEffect, useMemo } from 'react';
import { GalvanicCellSVG } from './components/GalvanicCellSVG';
import { ControlPanel } from './components/ControlPanel';
import { InfoPanel } from './components/InfoPanel';
import { calculateCell } from './utils';
import { SimulationState } from './types';

const App: React.FC = () => {
  const [state, setState] = useState<SimulationState>({
    leftMetalSymbol: 'Zn',
    rightMetalSymbol: 'Cu',
    isRunning: false,
    elapsedTime: 0,
    speed: 1,
  });

  // Derived state for chemistry calculations
  const calculation = useMemo(() => {
    return calculateCell(state.leftMetalSymbol, state.rightMetalSymbol);
  }, [state.leftMetalSymbol, state.rightMetalSymbol]);

  // Simulation Loop
  useEffect(() => {
    let intervalId: number;
    if (state.isRunning) {
      intervalId = window.setInterval(() => {
        setState(prev => ({
          ...prev,
          elapsedTime: prev.elapsedTime + 1 // Increase time step
        }));
      }, 100); // 100ms tick
    }
    return () => {
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [state.isRunning]);

  // Handlers
  const handleLeftChange = (symbol: string) => {
    setState(prev => ({ ...prev, leftMetalSymbol: symbol, elapsedTime: 0, isRunning: false }));
  };

  const handleRightChange = (symbol: string) => {
    setState(prev => ({ ...prev, rightMetalSymbol: symbol, elapsedTime: 0, isRunning: false }));
  };

  const toggleRun = () => {
    setState(prev => ({ ...prev, isRunning: !prev.isRunning }));
  };

  const reset = () => {
    setState(prev => ({ ...prev, isRunning: false, elapsedTime: 0 }));
  };

  return (
    <div className="min-h-screen bg-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Thí Nghiệm Pin Galvani 3D
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Mô phỏng trực quan quá trình điện hóa, dòng electron và sự biến đổi của điện cực.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Visualization & Controls (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
               <div className="bg-slate-50 px-4 py-2 border-b border-slate-200 flex justify-between items-center">
                 <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Mô hình mô phỏng</span>
                 <div className="flex gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-400"></span>
                    <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
                    <span className="w-3 h-3 rounded-full bg-green-400"></span>
                 </div>
               </div>
               <div className="p-4 bg-gradient-to-br from-slate-50 to-white">
                 <GalvanicCellSVG 
                    calculation={calculation} 
                    elapsedTime={state.elapsedTime} 
                    isRunning={state.isRunning} 
                 />
               </div>
            </div>

            <ControlPanel 
              leftMetal={state.leftMetalSymbol}
              rightMetal={state.rightMetalSymbol}
              onLeftChange={handleLeftChange}
              onRightChange={handleRightChange}
              isRunning={state.isRunning}
              onToggleRun={toggleRun}
              onReset={reset}
            />
          </div>

          {/* Right Column: Information & Data (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
             <InfoPanel calculation={calculation} simState={state} />
             
             {/* Additional Notes based on PDF */}
             <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 text-sm text-blue-900">
                <h4 className="font-bold mb-2 flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  Lưu ý thí nghiệm:
                </h4>
                <ul className="list-disc list-inside space-y-1 ml-1 text-blue-800">
                  <li>Kim loại có thế điện cực chuẩn (E⁰) nhỏ hơn đóng vai trò là <strong>Anode</strong> (cực âm).</li>
                  <li>Kim loại có thế điện cực chuẩn lớn hơn đóng vai trò là <strong>Cathode</strong> (cực dương).</li>
                  <li>Cầu muối (KCl) giúp trung hòa điện tích giữa hai dung dịch.</li>
                  <li>Dòng điện chạy từ cực dương sang cực âm, ngược chiều dòng electron.</li>
                </ul>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default App;
