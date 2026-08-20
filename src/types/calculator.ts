export interface SpeciesDoseProfile {
  id: string;
  name: string;
  category: 'Acuicultura' | 'Ganadería' | 'Porcinos' | 'Aves' | 'Otros';
  icon: string;
  defaultDoseBaseMgKg: number; // mg Levamisol Base / kg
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
  totalProductDoseG: number; // Total grams of product (e.g., 1.79 g for 20kg at 35mg base/kg)
  totalProductDoseMg: number;
  totalLevamisoleBaseMg: number; // Total mg active base (e.g., 700 mg)
  totalLevamisoleBaseG: number; // 0.70 g
  totalLevamisoleHclMg: number; // Total mg HCl salt (e.g., 824 mg)
  totalLevamisoleHclG: number; // 0.824 g
  
  // Excel matching values
  excelRows: {
    label: string;
    value: string | number;
    unit: string;
    formulaDesc?: string;
    isHighlighted?: boolean;
  }[];
}
