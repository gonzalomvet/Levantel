import React, { useRef } from 'react';
import { CalculationResult, DrugFormulation, SpeciesDoseProfile } from '../types/calculator';
import { formatNumberLocale, formatNumberPrecision } from '../utils/calculations';
import { X, Printer } from 'lucide-react';

interface PrintableReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: CalculationResult;
  drug: DrugFormulation;
  species: SpeciesDoseProfile;
}

export const PrintableReportModal: React.FC<PrintableReportModalProps> = ({
  isOpen,
  onClose,
  result,
  drug,
  species,
}) => {
  const printAreaRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const currentDate = new Date().toLocaleDateString('es-CL', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-xs">
      <div className="bg-white border border-gray-200 rounded-xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        
        {/* Top Controls */}
        <div className="flex items-center justify-between border-b border-gray-200 pb-4 mb-6 print:hidden">
          <h3 className="text-base font-bold uppercase tracking-tight text-gray-900 flex items-center gap-2">
            <Printer className="w-4 h-4 text-[#FB7E19]" />
            <span>Ficha Clínica de Dosificación</span>
          </h3>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#FB7E19] hover:bg-[#e26a0b] text-white font-bold rounded text-xs uppercase tracking-wider cursor-pointer shadow-xs"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Imprimir Ficha</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Area */}
        <div ref={printAreaRef} className="space-y-6 text-gray-900">
          
          {/* Header */}
          <div className="flex items-start justify-between border-b-2 border-gray-200 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-[#FB7E19] flex items-center justify-center text-white font-black text-xl">
                <span>L</span>
              </div>
              <div>
                <h1 className="text-lg font-black text-gray-900 uppercase tracking-tight">
                  {drug.name} • RECETA DE DOSIFICACIÓN VETERINARIA
                </h1>
                <p className="text-xs font-mono text-gray-500">
                  Protocolo Farmacológico • Levamisol 46% HCl (39,08% Base)
                </p>
              </div>
            </div>

            <div className="text-right text-xs font-mono">
              <span className="font-bold text-gray-400 uppercase block text-[10px]">Fecha</span>
              <span className="font-black text-gray-900">{currentDate}</span>
            </div>
          </div>

          {/* Grid Spec */}
          <div className="grid grid-cols-2 gap-3 text-xs font-mono">
            <div className="p-3 border border-gray-200 rounded bg-gray-50">
              <span className="text-[10px] font-bold uppercase text-gray-400 block mb-1">Especie</span>
              <span className="text-sm font-black text-gray-900">{species.name}</span>
            </div>
            <div className="p-3 border-2 border-orange-200 rounded bg-orange-50/50">
              <span className="text-[10px] font-bold uppercase text-gray-400 block mb-1">Peso Vivo</span>
              <span className="text-sm font-black text-gray-900">{result.weightKg} kg</span>
            </div>
            <div className="p-3 border border-gray-200 rounded bg-gray-50">
              <span className="text-[10px] font-bold uppercase text-gray-400 block mb-1">Fármaco</span>
              <span className="text-sm font-black text-[#FB7E19]">{drug.name}</span>
            </div>
            <div className="p-3 border-2 border-orange-200 rounded bg-orange-50/50">
              <span className="text-[10px] font-bold uppercase text-gray-400 block mb-1">Dosis Prescrita</span>
              <span className="text-sm font-black text-gray-900">{result.doseBaseMgKg} mg Base/kg</span>
            </div>
          </div>

          {/* Hero Result Banner */}
          <div className="border-2 border-[#FB7E19] rounded-xl bg-orange-50/40 p-6 text-center space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-[#FB7E19]">
              Dosis Total a Pesar y Administrar:
            </p>
            <div className="text-4xl sm:text-5xl font-black font-mono text-gray-900 tracking-tight py-1">
              {formatNumberLocale(result.totalProductDoseG, 2)} <span className="text-2xl font-bold text-gray-500 uppercase">gramos</span>
            </div>
            <p className="text-xs font-mono text-gray-600 font-medium">
              de {drug.name} (Polvo oral / Premix)
            </p>
            <p className="text-[11px] font-mono text-gray-400 mt-1">
              Equivale a {formatNumberPrecision(result.productDosePerKgG, 3)} g de {drug.name} por kilo de peso vivo.
            </p>
          </div>

          {/* Active Ingredient Table */}
          <div className="border border-gray-200 rounded-lg overflow-hidden font-mono text-xs">
            <table className="w-full text-left">
              <thead className="bg-gray-100 uppercase font-bold text-[10px] text-gray-700 border-b border-gray-200">
                <tr>
                  <th className="py-2.5 px-3 border-r border-gray-200">Componente</th>
                  <th className="py-2.5 px-3 text-right border-r border-gray-200">Cantidad Total</th>
                  <th className="py-2.5 px-3">Unidad</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="py-2 px-3 border-r border-gray-200 font-bold">Levamisol Base Pura</td>
                  <td className="py-2 px-3 text-right border-r border-gray-200 font-black text-emerald-700">
                    {formatNumberPrecision(result.totalLevamisoleBaseMg, 1)}
                  </td>
                  <td className="py-2 px-3 text-gray-500">mg Base ({formatNumberPrecision(result.totalLevamisoleBaseG, 3)} g)</td>
                </tr>
                <tr>
                  <td className="py-2 px-3 border-r border-gray-200 font-bold">Levamisol Clorhidrato (Sal 46%)</td>
                  <td className="py-2 px-3 text-right border-r border-gray-200 font-black text-gray-900">
                    {formatNumberPrecision(result.totalLevamisoleHclMg, 1)}
                  </td>
                  <td className="py-2 px-3 text-gray-500">mg HCl ({formatNumberPrecision(result.totalLevamisoleHclG, 3)} g)</td>
                </tr>
                <tr className="bg-orange-50 font-black">
                  <td className="py-2 px-3 border-r border-gray-200">Producto Comercial {drug.name}</td>
                  <td className="py-2 px-3 text-right border-r border-gray-200 text-[#FB7E19]">
                    {formatNumberPrecision(result.totalProductDoseG, 2)}
                  </td>
                  <td className="py-2 px-3 text-gray-900">gramos</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Clinical Instructions & Signatures */}
          <div className="space-y-3 text-xs">
            <div className="p-3 bg-gray-50 rounded border-l-4 border-l-[#FB7E19]">
              <span className="font-bold uppercase tracking-wider text-gray-900 block mb-1">Vía de Administración:</span>
              <p className="text-gray-600">
                {species.administrationRoute}. Homogeneizar en la ración diaria antes de suministrar.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-8 font-mono">
              <div className="border-t border-gray-300 text-center pt-2">
                <span className="text-[11px] font-bold uppercase text-gray-900 block">Médico Veterinario</span>
                <span className="text-[10px] text-gray-400">Firma & Timbre</span>
              </div>
              <div className="border-t border-gray-300 text-center pt-2">
                <span className="text-[11px] font-bold uppercase text-gray-900 block">Responsable de Aplicación</span>
                <span className="text-[10px] text-gray-400">Fecha y Hora</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
