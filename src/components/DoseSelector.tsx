import React from 'react';
import { Target, RotateCcw } from 'lucide-react';

interface DoseSelectorProps {
  doseBaseMgKg: number;
  onDoseChange: (dose: number) => void;
  defaultDose: number;
}

export const DoseSelector: React.FC<DoseSelectorProps> = ({
  doseBaseMgKg,
  onDoseChange,
  defaultDose,
}) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-xs relative">
      <div className="flex items-center justify-between mb-4">
        <label className="block text-xs font-bold uppercase tracking-wider text-gray-500">
          3. Dosis Objetivo (Levamisol Base Pura)
        </label>
        <span className="text-[11px] font-mono text-gray-500 flex items-center gap-1 bg-gray-100 px-2 py-0.5 rounded">
          <Target className="w-3.5 h-3.5 text-[#FB7E19]" />
          <span>MG BASE / KG</span>
        </span>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="relative w-44">
            <input
              type="number"
              min="0.1"
              max="200"
              step="0.5"
              value={doseBaseMgKg || ''}
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                onDoseChange(isNaN(val) ? 0 : val);
              }}
              className="w-full text-3xl font-black text-gray-900 p-3 rounded border-2 border-gray-300 focus:border-[#FB7E19] focus:outline-none focus:ring-3 focus:ring-orange-100 font-mono bg-white"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono font-bold text-gray-400 pointer-events-none uppercase">
              mg/kg
            </span>
          </div>

          <div>
            <div className="text-xs font-bold text-gray-900 font-mono">
              = {(doseBaseMgKg / 1000).toFixed(4)} g Base/kg
            </div>
            <p className="text-[11px] text-gray-400 font-mono mt-0.5">
              Gramos activos por kg peso vivo
            </p>
          </div>
        </div>

        {doseBaseMgKg !== defaultDose && (
          <button
            onClick={() => onDoseChange(defaultDose)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold font-mono rounded border border-gray-200 bg-gray-50 hover:bg-orange-50 text-gray-700 hover:text-[#FB7E19] hover:border-orange-200 transition-colors self-start sm:self-center uppercase cursor-pointer"
          >
            <RotateCcw className="w-3 h-3 text-[#FB7E19]" />
            <span>Sugerida ({defaultDose} mg)</span>
          </button>
        )}
      </div>
    </div>
  );
};
