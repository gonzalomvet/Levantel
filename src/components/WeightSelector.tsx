import React from 'react';
import { SpeciesDoseProfile } from '../types/calculator';
import { Scale, ChevronUp, ChevronDown } from 'lucide-react';

interface WeightSelectorProps {
  weightKg: number;
  onWeightChange: (weight: number) => void;
  selectedSpecies: SpeciesDoseProfile;
}

export const WeightSelector: React.FC<WeightSelectorProps> = ({
  weightKg,
  onWeightChange,
  selectedSpecies,
}) => {
  const getWeightPresets = () => {
    switch (selectedSpecies.id) {
      case 'bovinos':
        return [
          { label: 'Ternero', weight: 60 },
          { label: 'Recría', weight: 180 },
          { label: 'Novillo', weight: 350 },
          { label: 'Vaca', weight: 550 },
        ];
      case 'ovinos_caprinos':
        return [
          { label: 'Cordero', weight: 15 },
          { label: 'Borrega', weight: 35 },
          { label: 'Oveja', weight: 60 },
        ];
      case 'porcinos':
        return [
          { label: 'Lechón', weight: 12 },
          { label: 'Crecimiento', weight: 35 },
          { label: 'Engorde', weight: 90 },
          { label: 'Adulto', weight: 180 },
        ];
      case 'aves':
        return [
          { label: 'Pollito', weight: 0.2 },
          { label: 'Iniciación', weight: 0.8 },
          { label: 'Crecimiento', weight: 1.5 },
          { label: 'Engorde/Final', weight: 2.5 },
        ];
      default:
        return [
          { label: '10 kg', weight: 10 },
          { label: '35 kg', weight: 35 },
          { label: '50 kg', weight: 50 },
          { label: '200 kg', weight: 200 },
        ];
    }
  };

  const presets = getWeightPresets();

  const handleStep = (delta: number) => {
    const next = Math.max(0.01, +(weightKg + delta).toFixed(2));
    onWeightChange(next);
  };

  const sliderMax = Math.max(selectedSpecies.typicalWeightMax * 1.2, 50);
  const sliderMin = selectedSpecies.typicalWeightMin > 0 ? selectedSpecies.typicalWeightMin : 0.1;

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-xs relative">
      <div className="flex items-center justify-between mb-4">
        <label className="block text-xs font-bold uppercase tracking-wider text-gray-500">
          2. Peso Vivo del Paciente / Lote (kg)
        </label>
        <span className="text-[11px] font-mono text-gray-500 flex items-center gap-1 bg-gray-100 px-2 py-0.5 rounded">
          <Scale className="w-3.5 h-3.5 text-[#FB7E19]" />
          <span>KILOGRAMOS</span>
        </span>
      </div>

      {/* Main Weight Input & Steppers */}
      <div className="flex items-stretch gap-3">
        {/* Large Input Box */}
        <div className="relative flex-1">
          <input
            type="number"
            min="0.01"
            max="5000"
            step="any"
            value={weightKg || ''}
            onChange={(e) => {
              const val = parseFloat(e.target.value);
              onWeightChange(isNaN(val) ? 0 : val);
            }}
            className="w-full text-4xl sm:text-5xl font-black text-gray-900 p-4 rounded border-2 border-gray-300 focus:border-[#FB7E19] focus:outline-none focus:ring-3 focus:ring-orange-100 font-mono tracking-tight bg-white transition-colors"
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-gray-400 font-mono pointer-events-none uppercase">
            kg
          </span>
        </div>

        {/* Stepper Buttons */}
        <div className="flex flex-col gap-1.5 shrink-0 justify-center">
          <button
            onClick={() => handleStep(1)}
            className="p-3 bg-gray-900 hover:bg-[#FB7E19] text-white rounded font-bold transition-colors flex items-center justify-center cursor-pointer shadow-xs"
            title="+1 kg"
          >
            <ChevronUp className="w-5 h-5 stroke-[2.5]" />
          </button>
          <button
            onClick={() => handleStep(-1)}
            disabled={weightKg <= 1}
            className="p-3 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded font-bold disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center justify-center cursor-pointer"
            title="-1 kg"
          >
            <ChevronDown className="w-5 h-5 stroke-[2.5]" />
          </button>
        </div>
      </div>

      {/* Slider */}
      <div className="mt-4 pt-2">
        <input
          type="range"
          min={sliderMin}
          max={sliderMax}
          step={sliderMax > 100 ? 1 : 0.1}
          value={weightKg}
          onChange={(e) => onWeightChange(parseFloat(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg accent-[#FB7E19] appearance-none cursor-pointer"
        />
        <div className="flex justify-between text-[11px] font-mono text-gray-400 mt-1 uppercase">
          <span>Min: {sliderMin} kg</span>
          <span className="text-[#FB7E19] font-bold">{weightKg} kg</span>
          <span>Max: {sliderMax} kg</span>
        </div>
      </div>

      {/* Presets */}
      <div className="mt-4 pt-3 border-t border-gray-100">
        <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">
          Rangos frecuentes ({selectedSpecies.name}):
        </label>
        <div className="flex flex-wrap gap-1.5">
          {presets.map((preset, idx) => {
            const isActive = Math.abs(weightKg - preset.weight) < 0.01;

            return (
              <button
                key={idx}
                onClick={() => onWeightChange(preset.weight)}
                className={`px-3 py-1.5 rounded text-xs font-mono font-bold transition-all border cursor-pointer ${
                  isActive
                    ? 'border-[#FB7E19] bg-[#FB7E19] text-white shadow-xs'
                    : 'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700'
                }`}
              >
                {preset.label} <span className="opacity-80">[{preset.weight} kg]</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
