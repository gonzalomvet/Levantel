import { DrugFormulation } from '../types/calculator';

export const DEFAULT_DRUG: DrugFormulation = {
  name: 'Levantel 46%',
  commercialName: 'Levantel 46% Polvo Oral / Premix',
  batchSizeG: 100, // 100 g de producto comercial
  levamisoleHclG: 46, // 46 g Levamisol Clorhidrato por 100g
  levamisoleBaseG: 39.08, // 39.08 g Levamisol Base por 100g (relación estequiométrica / certificado)
  unit: 'g',
  form: 'polvo'
};

export const COMMON_PACKAGING_SIZES = [
  { sizeG: 100, label: 'Sobre / Pote 100 g' },
  { sizeG: 500, label: 'Envase 500 g' },
  { sizeG: 1000, label: 'Bolsa 1 kg (1.000 g)' },
  { sizeG: 5000, label: 'Balde 5 kg (5.000 g)' },
  { sizeG: 25000, label: 'Saco 25 kg (25.000 g)' },
];
