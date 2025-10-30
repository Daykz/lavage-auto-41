export type ServiceType = "express" | "interior" | "complete";
export type VehicleType = "citadine" | "berline" | "utilitaire" | "tracteur";
export type AdditionalServiceType =
  | "shampoo-leather"
  | "crevice-cleaning"
  | "odor-treatment"
  | "stain-removal"
  | "headlight-polish"
  | "wax-protection"
  | "engine-cleaning"
  | "decontamination"
  | "mattress-simple"
  | "mattress-double"
  | "mattress-queen-king"
  | "sofa-2-3-seats"
  | "sofa-4-5-seats"
  | "sofa-6-7-seats"
  | "carpet-small"
  | "carpet-medium"
  | "carpet-large"
  | "carpet-extra-large"
  | "chair"
  | "armchair";

export interface ServiceDetails {
  id: ServiceType;
  name: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  duration: string;
  pricing: Record<VehicleType, number>;
  icon: string;
  isPopular?: boolean;
}

export interface AdditionalService {
  id: AdditionalServiceType;
  name: string;
  description: string;
  price: number;
  category: "interior" | "exterior" | "annexe";
  compatibleWith: ServiceType[];
}

export const SERVICES: Record<ServiceType, ServiceDetails> = {
  express: {
    id: "express",
    name: "Formule Express",
    shortDescription: "Idéal pour un entretien rapide et régulier. Habitacle propre en 30 min.",
    fullDescription: "Notre formule express vous garantit un habitacle propre et accueillant en un minimum de temps. Parfaite pour un entretien hebdomadaire ou avant un rendez-vous important.",
    features: [
      "Aspiration complète (sièges, tapis, coffre)",
      "Nettoyage tableau de bord",
      "Nettoyage des vitres intérieures",
      "Rafraîchissement rapide de l'habitacle"
    ],
    duration: "30-40 min",
    pricing: {
      citadine: 30,
      berline: 30,
      utilitaire: 30,
      tracteur: 30
    },
    icon: "Zap"
  },
  interior: {
    id: "interior",
    name: "Formule Intérieur Complète",
    shortDescription: "Nettoyage en profondeur : élimine taches, bactéries et odeurs. Intérieur comme neuf.",
    fullDescription: "Un nettoyage intérieur approfondi qui redonne à votre habitacle son aspect d'origine. Traitement complet des tissus, plastiques et vitres pour un résultat impeccable.",
    features: [
      "Tout de la Formule Express",
      "Shampouinage des sièges (tissus)",
      "Shampouinage des tapis de sol",
      "Nettoyage complet des plastiques de l'habitacle",
      // "Vitres intérieures sans traces",
      "Désodorisant longue durée",
      "Nettoyage des portes et accoudoirs"
    ],
    duration: "1h30-2h",
    pricing: {
      citadine: 79,
      berline: 89,
      utilitaire: 50,
      tracteur: 119
    },
    icon: "Sparkles"
  },
  complete: {
    id: "complete",
    name: "Formule Intérieur/Extérieur Complet",
    shortDescription: "Le meilleur rapport qualité-prix. Intérieur et extérieur impeccables.",
    fullDescription: "Notre formule la plus demandée ! Combinaison parfaite du nettoyage intérieur et extérieur pour un véhicule impeccable de la carrosserie à l'habitacle.",
    features: [
      "Tous les services Intérieur Complet",
      "Tous les services Extérieur Complet",
      "Décontamination complète à la vapeur",
      "Nettoyage à la soufflette tornador",
      "Nettoyage ciel de toit",
      "Nettoyage des interstices (tableau de bord, aérations)",
      "Protection cuirs/plastiques",
      "Nettoyage encadrements de portes",
      "Traitement hydrofuge vitres",
      "Rénovateur brillance pneus",
      "Nettoyage jantes",
      "Shampooing extérieur avec gant",
      "Nettoyage finition brillance"
    ],
    duration: "3h-4h",
    pricing: {
      citadine: 99,
      berline: 109,
      utilitaire: 79,
      tracteur: 199
    },
    icon: "Shield",
    isPopular: true
  }
};

export const ADDITIONAL_SERVICES: AdditionalService[] = [
  // Services Intérieur
  // {
  //   id: "shampoo-leather",
  //   name: "Nettoyage cuir professionnel",
  //   description: "Nettoyage et nourrissage des sièges cuir avec produits spécialisés",
  //   price: 20,
  //   category: "interior",
  //   compatibleWith: ["express", "interior", "complete", "premium"]
  // },
  // {
  //   id: "crevice-cleaning",
  //   name: "Traitement interstices (vapeur)",
  //   description: "Nettoyage en profondeur avec aiguilles vapeur des zones difficiles d'accès",
  //   price: 15,
  //   category: "interior",
  //   compatibleWith: ["interior", "complete", "premium"]
  // },
  // {
  //   id: "odor-treatment",
  //   name: "Traitement anti-odeurs persistantes",
  //   description: "Traitement à l'ozone pour éliminer les odeurs tenaces (tabac, animaux, humidité)",
  //   price: 15,
  //   category: "interior",
  //   compatibleWith: ["interior", "complete", "premium"]
  // },
  // {
  //   id: "stain-removal",
  //   name: "Détachage tache difficile",
  //   description: "Traitement spécialisé pour taches tenaces (café, vin, tâches organiques)",
  //   price: 10,
  //   category: "interior",
  //   compatibleWith: ["interior", "complete", "premium"]
  // },

  // Services Extérieur
  {
    id: "headlight-polish",
    name: "Polish phares (rénovation)",
    description: "Rénovation des optiques ternis pour retrouver transparence et éclairage optimal",
    price: 20,
    category: "exterior",
    compatibleWith: ["exterior", "complete"]
  },
  {
    id: "wax-protection",
    name: "Cire protection 6 mois",
    description: "Application de cire synthétique haute protection contre les UV et intempéries",
    price: 30,
    category: "exterior",
    compatibleWith: ["exterior", "complete"]
  },
  {
    id: "engine-cleaning",
    name: "Nettoyage moteur",
    description: "Dégraissage et nettoyage du compartiment moteur à la vapeur",
    price: 25,
    category: "exterior",
    compatibleWith: ["exterior", "complete"]
  },
  {
    id: "decontamination",
    name: "Décontamination carrosserie",
    description: "Élimination goudron, résine, insectes et particules ferrées incrustées",
    price: 20,
    category: "exterior",
    compatibleWith: ["exterior", "complete"]
  },

];

// Fonction helper pour calculer le prix total
export function calculateTotalPrice(
  vehicleType: VehicleType,
  services: ServiceType[],
  additionalServices: AdditionalServiceType[] = []
): number {
  let total = 0;

  // Prix des services principaux
  services.forEach(serviceId => {
    total += SERVICES[serviceId].pricing[vehicleType];
  });

  // Prix des services additionnels
  additionalServices.forEach(serviceId => {
    const service = ADDITIONAL_SERVICES.find(s => s.id === serviceId);
    if (service) {
      total += service.price;
    }
  });

  return total;
}

// Fonction helper pour obtenir les services additionnels compatibles
export function getCompatibleAdditionalServices(
  serviceType: ServiceType
): AdditionalService[] {
  return ADDITIONAL_SERVICES.filter(service =>
    service.compatibleWith.includes(serviceType)
  );
}

// Labels français pour l'UI
export const SERVICE_LABELS: Record<ServiceType, string> = {
  express: "Express",
  interior: "Intérieur",
  complete: "Complet"
};

export const VEHICLE_TYPE_LABELS: Record<VehicleType, string> = {
  citadine: "Citadine",
  berline: "Berline/SUV",
  utilitaire: "Utilitaire",
  tracteur: "Tracteur / Gros véhicule"
};

// Configuration des frais de déplacement selon la distance
export interface DistanceRange {
  min: number;
  max: number | null; // null = illimité
  label: string;
  cities?: string;
  price: number;
  isFree?: boolean;
  requiresQuote?: boolean; // true = devis sur demande
}

export const DISTANCE_PRICING: DistanceRange[] = [
  {
    min: 0,
    max: 20,
    label: "0-20 km",
    cities: "Noyers-sur-Cher, Mareuil-sur-Cher, Thésée, Monthou-sur-Cher, Contres",
    price: 0,
    isFree: true
  },
  {
    min: 20,
    max: 40,
    label: "20-40 km",
    cities: "Selles-sur-Cher, Montrichard, Valençay, Romorantin, Amboise, Bracieux",
    price: 5
  },
  {
    min: 40,
    max: 60,
    label: "40-60 km",
    cities: "Chambord, Chaumont-sur-Loire, Mer, Neung-sur-Beuvron, Blois, Salbris",
    price: 10
  },
  {
    min: 60,
    max: null,
    label: "Au-delà de 60 km",
    cities: "Vendôme, Beaugency, Tours, Châteauroux",
    price: 0,
    requiresQuote: true
  }
];
