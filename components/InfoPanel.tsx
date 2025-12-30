import React from 'react';
import { CellCalculation, SimulationState } from '../types';
import { formatMass } from '../utils';

interface InfoPanelProps {
  calculation: CellCalculation;
  simState: SimulationState;
}

export const InfoPanel: React.FC<InfoPanelProps> = ({ calculation, simState }) => {
  const { anode, cathode, emf, anodeReaction, cathodeReaction, overallReaction, notation } = calculation;

  // Calculate simulated mass changes
  // Mass change = (Time * Rate * AtomicWeight) / Valence
  // We use a simplified rate constant for visualization
  const rateConstant = 0.0005; 
  const anodeMassLost = (simState.elapsedTime * rateConstant * anode.atomicWeight) / anode.valence;
  const cathodeMassGained = (simState.elapsedTime * rateConstant * cathode.atomicWeight) / cathode.valence;

  return (
    <div className="space-y-6">
      {/* Equations Card */}
      <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200">
        <h3 className="text-lg font-bold text-slate-800 mb-4 border-b pb-2">Phương Trình Phản Ứng</h3>
        
        <div className="space-y-4 text-sm md:text-base">
          <div className="flex flex-col md:flex-row gap-2">
            <span className="font-semibold text-red-600 min-w-[150px]">Anode (Oxi hóa):</span>
            <span className="font-mono text-slate-700">{anodeReaction} (E⁰ = {anode.E0}V)</span>
          </div>
          
          <div className="flex flex-col md:flex-row gap-2">
            <span className="font-semibold text-blue-600 min-w-[150px]">Cathode (Khử):</span>
            <span className="font-mono text-slate-700">{cathodeReaction} (E⁰ = {cathode.E0}V)</span>
          </div>
          
          <div className="flex flex-col md:flex-row gap-2 pt-2 border-t border-dashed">
             <span className="font-semibold text-purple-600 min-w-[150px]">Phản ứng chung:</span>
             <span className="font-mono text-slate-800 font-bold">{overallReaction}</span>
          </div>

          <div className="flex flex-col md:flex-row gap-2 items-center bg-slate-50 p-3 rounded-lg mt-2">
             <span className="font-semibold text-slate-600">Sơ đồ pin:</span>
             <span className="font-mono text-lg text-slate-900">{notation}</span>
          </div>
          
          <div className="flex items-center gap-2 mt-2">
            <span className="font-semibold text-slate-600">Suất điện động (EMF):</span>
            <span className="font-mono font-bold text-green-600 text-lg">
              E_pin = {cathode.E0} - ({anode.E0}) = {emf.toFixed(2)} V
            </span>
          </div>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200">
        <h3 className="text-lg font-bold text-slate-800 mb-4 border-b pb-2">Số Liệu Thí Nghiệm</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-slate-600">
            <thead className="text-xs text-slate-700 uppercase bg-slate-50">
              <tr>
                <th className="px-6 py-3">Thông số</th>
                <th className="px-6 py-3 text-red-600">Anode ({anode.symbol})</th>
                <th className="px-6 py-3 text-blue-600">Cathode ({cathode.symbol})</th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-white border-b">
                <td className="px-6 py-4 font-medium">Vai trò</td>
                <td className="px-6 py-4">Cực âm (-), bị tan ra</td>
                <td className="px-6 py-4">Cực dương (+), bồi đắp thêm</td>
              </tr>
              <tr className="bg-slate-50 border-b">
                <td className="px-6 py-4 font-medium">Khối lượng thay đổi (g)</td>
                <td className="px-6 py-4 font-mono text-red-600">-{formatMass(anodeMassLost)}</td>
                <td className="px-6 py-4 font-mono text-blue-600">+{formatMass(cathodeMassGained)}</td>
              </tr>
              <tr className="bg-white">
                <td className="px-6 py-4 font-medium">Thời gian phản ứng</td>
                <td colSpan={2} className="px-6 py-4 font-mono text-center font-bold">
                  {(simState.elapsedTime / 10).toFixed(1)} giây
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
