import React from 'react';
import { Printer, RotateCcw } from 'lucide-react';
import { DrugFormulation } from '../types/calculator';

interface HeaderProps {
  drug: DrugFormulation;
  onResetToDefaults: () => void;
  onPrint: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  drug,
  onResetToDefaults,
  onPrint,
}) => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shrink-0 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between py-4 gap-4">
          
          {/* Logo & Title */}
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 bg-[#FB7E19] flex items-center justify-center text-white font-black text-xl rounded shadow-xs shrink-0">
              <span>L</span>
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-xl font-black tracking-tight uppercase text-gray-900">
                  {drug.name}
                </h1>
                <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-orange-50 text-[#FB7E19] border border-orange-200 uppercase tracking-wider">
                  Levamisol 46% HCl • 39,08% Base
                </span>
              </div>
              <p className="text-xs text-gray-500 font-medium mt-0.5">
                Calculador de Dosis
              </p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center flex-wrap gap-2">
            <button
              onClick={onPrint}
              title="Imprimir ficha clínica de dosificación"
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold uppercase tracking-wider rounded border border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700 hover:text-gray-900 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-gray-600" />
              <span>Imprimir Ficha</span>
            </button>

            <button
              onClick={onResetToDefaults}
              title="Restablecer valores estándar"
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold uppercase tracking-wider rounded border border-gray-200 bg-white hover:bg-orange-50 text-gray-600 hover:text-[#FB7E19] hover:border-orange-200 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#FB7E19]" />
              <span>Restablecer</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
