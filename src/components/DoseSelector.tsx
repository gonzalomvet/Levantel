import React from 'react';
import { Target, Lock, RotateCcw, Sliders } from 'lucide-react';
import { SpeciesDoseProfile } from '../types/calculator';

interface DoseSelectorProps {
  doseBaseMgKg: number;
  onDoseChange: (dose: number) => void;
  selectedSpecies: SpeciesDoseProfile;
}

export const DoseSelector: React.FC<DoseSelectorProps> = ({
  doseBaseMgKg,
  onDoseChange,
  selectedSpecies,
}) => {
  const isModifiable = Boolean(selectedSpecies.isDoseModifiable);
  const minDose = selectedSpecies.doseMinMgKg ?? selectedSpecies.defaultDoseBaseMgKg;
  const maxDose = selectedSpecies.doseMaxMgKg ?? selectedSpecies.defaultDoseBaseMgKg;
  const defaultDose = selectedSpecies.defaultDoseBaseMgKg;

  const handleInputChange = (valStr: string) => {
    if (!isModifiable) return;
    const val = parseFloat(valStr);
    if (isNaN(val)) {
      onDoseChange(0);
      return;
    }
    onDoseChange(val);
  };

  const handleBlur = () => {
    if (!isModifiable) return;
    if (doseBaseMgKg < minDose) {
      onDoseChange(minDose);
    } else if (doseBaseMgKg > maxDose) {
      onDoseChange(maxDose);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-xs relative">
      <div className="flex items-center justify-between mb-4">
        <label className="block text-xs font-bold uppercase tracking-wider text-gray-500">
          3. Dosis Objetivo (Levamisol Base Pura)
        </label>
        <span className="text-[11px] font-mono text-gray-500 flex items-center gap-1 bg-gray-100 px-2 py-0.5 rounded">
          {isModifiable ? (
            <Sliders className="w-3.5 h-3.5 text-[#FB7E19]" />
          ) : (
            <Lock className="w-3.5 h-3.5 text-gray-400" />
          )}
          <span>{isModifiable ? 'AJUSTABLE (30 - 40 MG/KG)' : 'DOSIS FIJA DE FICHA'}</span>
        </span>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="relative w-48">
            <input
              type="number"
              min={isModifiable ? minDose : undefined}
              max={isModifiable ? maxDose : undefined}
              step="0.5"
              readOnly={!isModifiable}
              disabled={!isModifiable}
              value={doseBaseMgKg || ''}
              onChange={(e) => handleInputChange(e.target.value)}
              onBlur={handleBlur}
              className={`w-full text-3xl font-black p-3 rounded border-2 font-mono transition-colors ${
                isModifiable
                  ? 'border-gray-300 focus:border-[#FB7E19] focus:outline-none focus:ring-3 focus:ring-orange-100 bg-white text-gray-900 shadow-inner'
                  : 'border-gray-200 bg-gray-100 text-gray-700 cursor-not-allowed select-none'
              }`}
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

        {/* Action / reset for modifiable species */}
        {isModifiable && doseBaseMgKg !== defaultDose && (
          <button
            onClick={() => onDoseChange(defaultDose)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold font-mono rounded border border-gray-200 bg-gray-50 hover:bg-orange-50 text-gray-700 hover:text-[#FB7E19] hover:border-orange-200 transition-colors self-start sm:self-center uppercase cursor-pointer"
          >
            <RotateCcw className="w-3 h-3 text-[#FB7E19]" />
            <span>Por Defecto ({defaultDose} mg)</span>
          </button>
        )}
      </div>

      {/* Range controls when species is Aves de Corral */}
      {isModifiable ? (
        <div className="mt-4 pt-3 border-t border-gray-100 space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[11px] font-mono text-gray-400 font-bold uppercase">
              Rango regulable para Pollos Broiler:
            </span>
            <span className="font-mono text-xs font-black text-[#FB7E19]">
              {doseBaseMgKg} mg/kg (Límite: {minDose} - {maxDose} mg/kg)
            </span>
          </div>

          <input
            type="range"
            min={minDose}
            max={maxDose}
            step="0.5"
            value={doseBaseMgKg}
            onChange={(e) => onDoseChange(parseFloat(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg accent-[#FB7E19] appearance-none cursor-pointer"
          />

          <div className="flex items-center justify-between gap-2 pt-1">
            <button
              onClick={() => onDoseChange(30)}
              className={`px-3 py-1 text-xs font-mono font-bold rounded border transition-colors cursor-pointer ${
                doseBaseMgKg === 30
                  ? 'border-[#FB7E19] bg-[#FB7E19] text-white'
                  : 'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700'
              }`}
            >
              Mínima: 30 mg/kg
            </button>
            <button
              onClick={() => onDoseChange(35)}
              className={`px-3 py-1 text-xs font-mono font-bold rounded border transition-colors cursor-pointer ${
                doseBaseMgKg === 35
                  ? 'border-[#FB7E19] bg-[#FB7E19] text-white'
                  : 'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700'
              }`}
            >
              Default: 35 mg/kg
            </button>
            <button
              onClick={() => onDoseChange(40)}
              className={`px-3 py-1 text-xs font-mono font-bold rounded border transition-colors cursor-pointer ${
                doseBaseMgKg === 40
                  ? 'border-[#FB7E19] bg-[#FB7E19] text-white'
                  : 'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700'
              }`}
            >
              Máxima: 40 mg/kg
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-3 pt-2.5 border-t border-gray-100 text-[11px] text-gray-500 font-mono flex items-center gap-1.5">
          <Lock className="w-3 h-3 text-gray-400 shrink-0" />
          <span>
            Dosis fija según ficha técnica oficial ({selectedSpecies.name}: {defaultDose} mg/kg).
          </span>
        </div>
      )}
    </div>
  );
};
