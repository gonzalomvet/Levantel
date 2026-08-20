import { SpeciesDoseProfile } from '../types/calculator';

export const SPECIES_PROFILES: SpeciesDoseProfile[] = [
  {
    id: 'bovinos',
    name: 'Bovinos',
    category: 'Ganadería',
    icon: 'Beef',
    defaultDoseBaseMgKg: 7.5,
    isDoseModifiable: false,
    description: 'Terneros, novillos, vaquillas y adultos.',
    indications: 'Nematodos gastrointestinales y pulmonares (Dictyocaulus viviparus, Ostertagia, Haemonchus).',
    administrationRoute: 'Vía oral individual o en ración diaria',
    typicalWeightMin: 40,
    typicalWeightMax: 800,
    defaultWeight: 200,
    weightUnit: 'kg',
    referenceNotes: 'Dosis terapéutica fija: 7.5 mg Levamisol Base/kg peso vivo.'
  },
  {
    id: 'ovinos_caprinos',
    name: 'Ovinos y Caprinos',
    category: 'Ganadería',
    icon: 'Feather',
    defaultDoseBaseMgKg: 7.5,
    isDoseModifiable: false,
    description: 'Corderos, borregas, ovejas y cabras.',
    indications: 'Nematodos gastrointestinales y pulmonares (Dictyocaulus filaria, Haemonchus).',
    administrationRoute: 'Vía oral directa',
    typicalWeightMin: 5,
    typicalWeightMax: 100,
    defaultWeight: 35,
    weightUnit: 'kg',
    referenceNotes: 'Dosis terapéutica fija: 7.5 mg Levamisol Base/kg peso vivo.'
  },
  {
    id: 'porcinos',
    name: 'Porcinos',
    category: 'Porcinos',
    icon: 'Beef',
    defaultDoseBaseMgKg: 8.0,
    isDoseModifiable: false,
    description: 'Lechones, crecimiento y engorda.',
    indications: 'Ascaris suum, Metastrongylus apri, Oesophagostomum.',
    administrationRoute: 'Vía oral en agua de bebida o mezclado con alimento',
    typicalWeightMin: 10,
    typicalWeightMax: 300,
    defaultWeight: 50,
    weightUnit: 'kg',
    referenceNotes: 'Dosis terapéutica fija: 8.0 mg Levamisol Base/kg peso vivo.'
  },
  {
    id: 'aves',
    name: 'Aves de Corral',
    category: 'Aves',
    icon: 'Feather',
    defaultDoseBaseMgKg: 35.0, // Default 35 mg/kg
    doseRangeDisplay: '30 a 40 mg/kg',
    doseMinMgKg: 30.0,
    doseMaxMgKg: 40.0,
    isDoseModifiable: true,
    description: 'Pollos broiler, ponedoras y pavos.',
    indications: 'Ascaridia galli, Heterakis gallinarum, Capillaria spp.',
    administrationRoute: 'Vía oral disuelto en agua de bebida',
    typicalWeightMin: 0.2,
    typicalWeightMax: 10.0,
    defaultWeight: 2.0,
    weightUnit: 'kg',
    referenceNotes: 'Dosis terapéutica: 30 a 40 mg Levamisol Base/kg peso vivo (Default: 35 mg/kg).'
  }
];
