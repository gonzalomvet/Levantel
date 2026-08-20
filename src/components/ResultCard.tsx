import React, { useState } from 'react';
import { CalculationResult, DrugFormulation, SpeciesDoseProfile } from '../types/calculator';
import { formatNumberLocale, formatNumberPrecision } from '../utils/calculations';
import { Check, Copy, Sparkles } from 'lucide-react';

interface ResultCardProps {
  result: CalculationResult;
  drug: DrugFormulation;
  species: SpeciesDoseProfile;
}

export const ResultCard: React.FC<ResultCardProps> = ({
  result,
  drug,
  species,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const text = `Prescripción / Dosificación:\n- Fármaco: ${drug.name}\n- Especie: ${species.name}\n- Peso: ${result.weightKg} kg\n- Dosis Base: ${result.doseBaseMgKg} mg/kg\n- DOSIS A ADMINISTRAR: ${formatNumberPrecision(result.totalProductDoseG, 2)} g de ${drug.name}\n- Principio Activo Base: ${formatNumberPrecision(result.totalLevamisoleBaseMg, 1)} mg (${formatNumberPrecision(result.totalLevamisoleBaseG, 3)} g)\n- Levamisol Clorhidrato: ${formatNumberPrecision(result.totalLevamisoleHclMg, 1)} mg`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white border-2 border-gray-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between relative shadow-sm">
      
      {/* Top Bar Header */}
      <div>
        <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-6">
          <div>
            <p className="text-[#FB7E19] text-xs font-black uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Dosis Calculada</span>
            </p>
            <h3 className="text-lg font-black uppercase tracking-tight text-gray-900">
              {drug.name}
            </h3>
          </div>

          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-bold uppercase rounded border border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700 hover:text-gray-900 transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700 font-bold">Copiado</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-gray-500" />
                <span>Copiar</span>
              </>
            )}
          </button>
        </div>

        {/* Hero Result Box */}
        <div className="space-y-4">
          
          {/* Main Primary Hero Box */}
          <div className="p-6 rounded-xl border-2 border-[#FB7E19] bg-gradient-to-br from-orange-50/60 to-white relative shadow-xs">
            <div className="flex items-center justify-between">
              <p className="text-[#FB7E19] text-xs font-bold uppercase tracking-wider mb-1">
                Cantidad a Pesar y Administrar ({result.weightKg} kg)
              </p>
            </div>

            <div className="flex items-baseline gap-3 my-2">
              <span className="text-5xl sm:text-6xl font-black leading-none font-mono tracking-tight text-gray-900">
                {formatNumberLocale(result.totalProductDoseG, 2)}
              </span>
              <span className="text-2xl font-bold text-gray-500 uppercase font-sans">
                gramos (g)
              </span>
            </div>

            <p className="mt-3 text-xs text-gray-600 font-medium font-mono">
              Polvo oral / Premix medicado ({((result.totalProductDoseG / 100) * 100).toFixed(2)}% de sobre 100g)
            </p>
          </div>

        </div>
      </div>

      {/* Footer Formula Info */}
      <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
        <div>
          <p className="text-[10px] text-gray-400 uppercase font-mono font-bold">Fórmula de Cálculo</p>
          <p className="text-xs text-gray-600 font-mono">
            ({result.weightKg} kg × {(result.doseBaseMgKg / 1000).toFixed(3)} g) ÷ 0,3908 = <strong className="text-gray-900">{result.totalProductDoseG.toFixed(2)} g</strong>
          </p>
        </div>
        <div className="text-[11px] font-mono text-gray-400 font-bold uppercase bg-gray-50 px-2.5 py-1 rounded border border-gray-200">
          39,08% Base
        </div>
      </div>

    </div>
  );
};
