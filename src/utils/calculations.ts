import { DrugFormulation, CalculationResult } from '../types/calculator';

/**
 * Calculates drug dosage based on active ingredient base conversion
 * following the exact mathematical model of the Excel spreadsheet.
 */
export function calculateDosage(
  weightKg: number,
  doseBaseMgKg: number,
  drug: DrugFormulation
): CalculationResult {
  const safeWeight = Math.max(0.001, Number(weightKg) || 0);
  const safeDoseMgKg = Math.max(0.001, Number(doseBaseMgKg) || 0);

  // 1. Grams of active base per kg body weight:
  // e.g. 35 mg / 1000 = 0.035 g Levamisol Base / kg
  const doseBaseGKg = safeDoseMgKg / 1000;

  // 2. Base concentration in commercial drug:
  // e.g. 39.08 g Base per 100 g product = 0.3908 (or 390.8 mg Base / g product)
  const baseConcentrationRatio = drug.levamisoleBaseG / drug.batchSizeG;
  
  // 3. HCl salt concentration in commercial drug:
  // e.g. 46 g HCl per 100 g product = 0.46
  const hclConcentrationRatio = drug.levamisoleHclG / drug.batchSizeG;

  // 4. Product dosage per kilo of body weight:
  // e.g. 0.035 g base/kg / 0.3908 g base/g product = 0.0895598... g Levantel 46% / kg (Excel shows 0.090)
  const productDosePerKgG = doseBaseGKg / baseConcentrationRatio;
  const productDosePerKgMg = productDosePerKgG * 1000;

  // 5. Total product dose for the animal's weight:
  // e.g. 20 kg * 0.0895598... g/kg = 1.791197... g (Excel shows 1.79 gr)
  const totalProductDoseG = safeWeight * productDosePerKgG;
  const totalProductDoseMg = totalProductDoseG * 1000;

  // 6. Total active ingredient received:
  // Levamisol Base total
  const totalLevamisoleBaseMg = safeWeight * safeDoseMgKg;
  const totalLevamisoleBaseG = totalLevamisoleBaseMg / 1000;

  // Levamisol HCl total
  const totalLevamisoleHclG = totalProductDoseG * hclConcentrationRatio;
  const totalLevamisoleHclMg = totalLevamisoleHclG * 1000;

  // Exact Excel format table representation
  const excelRows = [
    {
      label: drug.name,
      value: drug.batchSizeG,
      unit: 'g',
      formulaDesc: 'Cantidad base de formulación comercial'
    },
    {
      label: 'Levamisol Clorhidrato (HCl)',
      value: drug.levamisoleHclG,
      unit: 'g',
      formulaDesc: `Contenido de sal clorhidrato en ${drug.batchSizeG}g de producto (${((drug.levamisoleHclG / drug.batchSizeG) * 100).toFixed(1)}%)`
    },
    {
      label: 'Levamisol Base',
      value: formatNumberLocale(drug.levamisoleBaseG, 2),
      unit: 'g',
      formulaDesc: `Equivalente en principio activo base en ${drug.batchSizeG}g de producto (${((drug.levamisoleBaseG / drug.batchSizeG) * 100).toFixed(2)}%)`
    },
    {
      label: 'Dosis (Levamisol Base)',
      value: formatNumberLocale(safeDoseMgKg, 2),
      unit: 'mg Levamisol Base/kilo',
      formulaDesc: 'Dosis terapéutica prescrita por kilo de peso'
    },
    {
      label: 'Dosis (Levamisol Base)',
      value: formatNumberLocale(doseBaseGKg, 4),
      unit: 'g Levamisol Base/kilo',
      formulaDesc: `${safeDoseMgKg} mg / 1.000 = ${doseBaseGKg.toFixed(4)} g/kg`
    },
    {
      label: `Dosis (${drug.name})`,
      value: formatNumberLocale(productDosePerKgG, 3),
      unit: `gr/kilos ${drug.name}`,
      formulaDesc: `${doseBaseGKg.toFixed(4)} g base/kg ÷ (${drug.levamisoleBaseG}g / ${drug.batchSizeG}g) = ${productDosePerKgG.toFixed(4)} g/kg`
    },
    {
      label: 'Kilos (Peso corporal)',
      value: formatNumberLocale(safeWeight, 2),
      unit: 'kilos',
      formulaDesc: 'Peso vivo del paciente o biomasa individual'
    },
    {
      label: `Dosis Total (${drug.name})`,
      value: formatNumberLocale(totalProductDoseG, 2),
      unit: 'gr',
      formulaDesc: `${safeWeight} kg × ${productDosePerKgG.toFixed(4)} g/kg = ${totalProductDoseG.toFixed(3)} gr`,
      isHighlighted: true
    }
  ];

  return {
    weightKg: safeWeight,
    doseBaseMgKg: safeDoseMgKg,
    doseBaseGKg,
    baseConcentrationRatio,
    hclConcentrationRatio,
    productDosePerKgG,
    productDosePerKgMg,
    totalProductDoseG,
    totalProductDoseMg,
    totalLevamisoleBaseMg,
    totalLevamisoleBaseG,
    totalLevamisoleHclMg,
    totalLevamisoleHclG,
    excelRows
  };
}

export function formatNumberLocale(num: number, maxDecimals: number = 2): string {
  if (isNaN(num)) return '0';
  return num.toLocaleString('es-CL', {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxDecimals
  });
}

export function formatNumberPrecision(num: number, decimals: number = 2): string {
  if (isNaN(num)) return '0';
  return Number(num).toFixed(decimals);
}
