export interface SpeciesDoseProfile {
  id: string;
  name: string;
  category: 'Ganadería' | 'Porcinos' | 'Aves' | 'Otros';
  icon: string;
  defaultDoseBaseMgKg: number; // mg Levamisol Base / kg
  doseRangeDisplay?: string; // e.g., '30 a 40 mg/kg'
  doseMinMgKg?: number; // 30 for Aves
  doseMaxMgKg?: number; // 40 for Aves
  isDoseModifiable?: boolean; // true only for Aves de corral
  description: string;
  indications: string;
  administrationRoute: string;
  typicalWeightMin: number;
  typicalWeightMax: number;
  defaultWeight: number;
  weightUnit: 'kg' | 'g';
  referenceNotes?: string;
}

export interface DrugFormulation {
  name: string;
  commercialName: string;
  batchSizeG: number; // 100 g
  levamisoleHclG: number; // 46 g
  levamisoleBaseG: number; // 39.08 g
  unit: string;
  density?: number; // for liquids if needed
  form: 'polvo' | 'liquido' | 'premix';
}

export interface CalculationResult {
  // Inputs
  weightKg: number;
  doseBaseMgKg: number;
  doseBaseGKg: number;
  
  // Drug characteristics
  baseConcentrationRatio: number; // 39.08 / 100 = 0.3908
  hclConcentrationRatio: number; // 46 / 100 = 0.46
  
  // Intermediate values
  productDosePerKgG: number; // g Levantel / kg = 0.0895598... (~0.090 g/kg)
  productDosePerKgMg: number; // mg Levantel / kg
  
  // Total dose for the specified weight
  totalProductDoseG: number; // Total grams of product
  totalProductDoseMg: number;
  totalLevamisoleBaseMg: number; // Total mg active base
  totalLevamisoleBaseG: number;
  totalLevamisoleHclMg: number; // Total mg HCl salt
  totalLevamisoleHclG: number;
  
  // Excel matching values
  excelRows: {
    label: string;
    value: string | number;
    unit: string;
    formulaDesc?: string;
    isHighlighted?: boolean;
  }[];
}
