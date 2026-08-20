import React, { useState } from 'react';
import { DEFAULT_DRUG } from './data/drugData';
import { SPECIES_PROFILES } from './data/speciesData';
import { DrugFormulation, SpeciesDoseProfile } from './types/calculator';
import { calculateDosage } from './utils/calculations';
import { Header } from './components/Header';
import { SpeciesSelector } from './components/SpeciesSelector';
import { WeightSelector } from './components/WeightSelector';
import { DoseSelector } from './components/DoseSelector';
import { ResultCard } from './components/ResultCard';
import { PrintableReportModal } from './components/PrintableReportModal';

export default function App() {
  // Application State
  const [drug, setDrug] = useState<DrugFormulation>(DEFAULT_DRUG);
  const [selectedSpecies, setSelectedSpecies] = useState<SpeciesDoseProfile>(SPECIES_PROFILES[0]);
  const [weightKg, setWeightKg] = useState<number>(SPECIES_PROFILES[0].defaultWeight);
  const [doseBaseMgKg, setDoseBaseMgKg] = useState<number>(SPECIES_PROFILES[0].defaultDoseBaseMgKg);
  
  // Modals state
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);

  // Handle Species selection
  const handleSelectSpecies = (species: SpeciesDoseProfile) => {
    setSelectedSpecies(species);
    setDoseBaseMgKg(species.defaultDoseBaseMgKg);
    setWeightKg(species.defaultWeight);
  };

  // Reset to default values of first species (Bovinos)
  const handleResetToDefaults = () => {
    setDrug(DEFAULT_DRUG);
    const defaultProfile = SPECIES_PROFILES[0];
    setSelectedSpecies(defaultProfile);
    setWeightKg(defaultProfile.defaultWeight);
    setDoseBaseMgKg(defaultProfile.defaultDoseBaseMgKg);
  };

  // Live calculation
  const calculationResult = calculateDosage(weightKg, doseBaseMgKg, drug);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col font-sans selection:bg-[#FB7E19] selection:text-white">
      
      {/* Header */}
      <Header
        drug={drug}
        onResetToDefaults={handleResetToDefaults}
        onPrint={() => setIsPrintModalOpen(true)}
      />

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        
        {/* Top Info Banner */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-xs">
          <div className="border-l-4 border-[#FB7E19] pl-4">
            <h2 className="text-2xl font-black uppercase tracking-tight text-gray-900 leading-none">
              Dosificación de {drug.name}
            </h2>
            <p className="text-xs font-mono text-gray-500 uppercase tracking-widest mt-1.5">
              Principio Activo: Levamisol Clorhidrato 46% (39,08% Levamisol Base)
            </p>
          </div>
        </div>

        {/* Split Screen Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Form Controls (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* 1. Species Selector */}
            <SpeciesSelector
              selectedSpecies={selectedSpecies}
              onSelectSpecies={handleSelectSpecies}
            />

            {/* 2. Weight Selector */}
            <WeightSelector
              weightKg={weightKg}
              onWeightChange={setWeightKg}
              selectedSpecies={selectedSpecies}
            />

            {/* 3. Dose Adjustment */}
            <DoseSelector
              doseBaseMgKg={doseBaseMgKg}
              onDoseChange={setDoseBaseMgKg}
              defaultDose={selectedSpecies.defaultDoseBaseMgKg}
            />

          </div>

          {/* Right Column: Result Panel (5 cols) */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            
            <ResultCard
              result={calculationResult}
              drug={drug}
              species={selectedSpecies}
            />

          </div>

        </div>

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 text-gray-500 text-xs py-6 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded bg-[#FB7E19] text-white flex items-center justify-center font-bold text-xs">
              L
            </div>
            <span className="text-gray-800 font-bold uppercase">
              {drug.name} • Dosificación Veterinaria (Levamisol 46% HCl / 39,08% Base)
            </span>
          </div>
          <div className="text-gray-400 uppercase tracking-wider text-[11px]">
            Cálculo Farmacológico • Veterquímica
          </div>
        </div>
      </footer>

      {/* Printable Report Modal */}
      <PrintableReportModal
        isOpen={isPrintModalOpen}
        onClose={() => setIsPrintModalOpen(false)}
        result={calculationResult}
        drug={drug}
        species={selectedSpecies}
      />

    </div>
  );
}
