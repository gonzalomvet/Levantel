import React from 'react';
import { SpeciesDoseProfile } from '../types/calculator';
import { SPECIES_PROFILES } from '../data/speciesData';
import { Check } from 'lucide-react';

interface SpeciesSelectorProps {
  selectedSpecies: SpeciesDoseProfile;
  onSelectSpecies: (species: SpeciesDoseProfile) => void;
}

// Visual icons representing the actual animal species
const SpeciesAnimalIcon: React.FC<{ speciesId: string; className?: string }> = ({ speciesId, className = "w-6 h-6" }) => {
  switch (speciesId) {
    case 'bovinos':
      return (
        // Cow / Bovine icon
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M7 6c-1.5-2-3-2-4-2 0 3 1.5 4 3 4.5" />
          <path d="M17 6c1.5-2 3-2 4-2 0 3-1.5 4-3 4.5" />
          <rect x="5" y="8" width="14" height="12" rx="4" />
          <circle cx="9" cy="12" r="1.5" fill="currentColor" />
          <circle cx="15" cy="12" r="1.5" fill="currentColor" />
          <ellipse cx="12" cy="16" rx="3" ry="2" />
          <circle cx="10.5" cy="16" r="0.6" fill="currentColor" />
          <circle cx="13.5" cy="16" r="0.6" fill="currentColor" />
        </svg>
      );
    case 'ovinos_caprinos':
      return (
        // Sheep / Goat icon
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M4.5 10C3.5 8.5 4 6 5.5 5.5s3 1.5 2.5 3.5" />
          <path d="M19.5 10C20.5 8.5 20 6 18.5 5.5S15.5 7 16 9" />
          <circle cx="12" cy="13" r="6" />
          <circle cx="10" cy="12" r="1" fill="currentColor" />
          <circle cx="14" cy="12" r="1" fill="currentColor" />
          <path d="M11 15.5c.5.5 1.5.5 2 0" />
          <ellipse cx="6" cy="13" rx="1.5" ry="3" />
          <ellipse cx="18" cy="13" rx="1.5" ry="3" />
        </svg>
      );
    case 'porcinos':
      return (
        // Pig / Porcine icon
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <circle cx="12" cy="12" r="8" />
          <ellipse cx="12" cy="14" rx="3.5" ry="2.5" />
          <circle cx="10.8" cy="14" r="0.7" fill="currentColor" />
          <circle cx="13.2" cy="14" r="0.7" fill="currentColor" />
          <circle cx="9" cy="9.5" r="1.2" fill="currentColor" />
          <circle cx="15" cy="9.5" r="1.2" fill="currentColor" />
          <path d="M5.5 6.5L8 9" />
          <path d="M18.5 6.5L16 9" />
        </svg>
      );
    case 'aves':
      return (
        // Rooster / Poultry icon
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M12 4c1-2 3-2 4-1 .5 1.5-.5 2.5-1 3" />
          <path d="M9 7C6 8 5 11 6 14c1 3 4 5 7 5 3.5 0 6-2.5 6-6 0-3-2-6-5-6-1 0-3 1-5 0z" />
          <circle cx="14" cy="10" r="1" fill="currentColor" />
          <path d="M17 11l3 1-3 1.5" />
          <path d="M13 14c-.5 1-1.5 2-1 3" />
          <path d="M10 19v3" />
          <path d="M14 19v3" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
          <circle cx="12" cy="12" r="8" />
        </svg>
      );
  }
};

export const SpeciesSelector: React.FC<SpeciesSelectorProps> = ({
  selectedSpecies,
  onSelectSpecies,
}) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-xs relative">
      <div className="flex items-center justify-between mb-4">
        <label className="block text-xs font-bold uppercase tracking-wider text-gray-500">
          1. Especie y Dosis Objetivo de la Ficha
        </label>
        <span className="text-[11px] font-mono font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded border border-gray-200">
          {SPECIES_PROFILES.length} especies clínicas
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {SPECIES_PROFILES.map((specie) => {
          const isSelected = selectedSpecies.id === specie.id;
          const displayDose = specie.doseRangeDisplay || `${specie.defaultDoseBaseMgKg} mg/kg`;

          return (
            <button
              key={specie.id}
              onClick={() => onSelectSpecies(specie)}
              className={`text-left p-4 rounded-lg border-2 transition-all flex flex-col justify-between cursor-pointer relative ${
                isSelected
                  ? 'border-[#FB7E19] bg-orange-50/40 shadow-xs'
                  : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50/50 text-gray-900'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${
                      isSelected
                        ? 'bg-[#FB7E19] text-white shadow-xs'
                        : 'bg-orange-50 text-[#FB7E19] border border-orange-100'
                    }`}
                  >
                    <SpeciesAnimalIcon speciesId={specie.id} className="w-5 h-5" />
                  </span>
                  
                  {isSelected && (
                    <span className="w-5 h-5 rounded-full bg-[#FB7E19] text-white flex items-center justify-center">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </span>
                  )}
                </div>

                <p className="font-bold text-sm leading-tight text-gray-900 mb-1">
                  {specie.name}
                </p>
                <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                  {specie.description}
                </p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-gray-100 flex items-center justify-between text-xs font-mono">
                <span className="uppercase text-gray-400 font-semibold text-[11px]">
                  Dosis Base:
                </span>
                <span
                  className={`font-black ${
                    isSelected ? 'text-[#FB7E19]' : 'text-gray-900'
                  }`}
                >
                  {displayDose}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Species Detail Box */}
      <div className="mt-4 p-3.5 bg-gray-50 rounded border border-gray-200 border-l-4 border-l-[#FB7E19] text-xs flex items-center justify-between gap-2">
        <div>
          <span className="font-bold text-gray-900">
            {selectedSpecies.name}:
          </span>{' '}
          <span className="text-gray-600">
            {selectedSpecies.indications}
          </span>{' '}
          <span className="text-gray-500 font-mono text-[11px]">
            [{selectedSpecies.administrationRoute}]
          </span>
        </div>
      </div>
    </div>
  );
};
