export type ServiceType = "residential" | "office" | "cinema" | "hotel";
export type PropertyType = "studio" | "t2t3" | "t4t5" | "villa";
export type AdditionalServiceType =
  | "deep-carpet"
  | "window-cleaning"
  | "kitchen-deep"
  | "bathroom-deep"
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
  | "armchair"
  | "pouf";

export interface ServiceDetails {
  id: ServiceType;
  name: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  duration: string;
  pricing: Record<PropertyType, number>;
  icon: string;
  isPopular?: boolean;
}

export interface AdditionalService {
  id: AdditionalServiceType;
  name: string;
  description: string;
  price: number;
  category: "deep" | "textile";
  compatibleWith: ServiceType[];
}

export const SERVICES: Record<ServiceType, ServiceDetails> = {
  residential: {
    id: "residential",
    name: "Formule Résidentielle",
    shortDescription: "Nettoyage textile à l'unité pour particuliers. Tarifs à partir de 50€.",
    fullDescription: "Service de nettoyage textile professionnel à l'unité pour votre domicile. Choisissez uniquement ce dont vous avez besoin : canapés, matelas, tapis, fauteuils, chaises. Tarification transparente à la pièce.",
    features: [
      "Matelas à partir de 60€",
      "Canapés à partir de 70€",
      "Tapis & Moquettes à partir de 25€",
      "Fauteuils 40€/unité",
      "Chaises 15€/unité",
      "Poufs 20€/unité"
    ],
    duration: "",
    pricing: {
      studio: 60,
      t2t3: 100,
      t4t5: 150,
      villa: 200
    },
    icon: "Home"
  },
  hotel: {
    id: "hotel",
    name: "Formule Hôtels",
    shortDescription: "Forfaits professionnels pour établissements hôteliers. Chambres et espaces communs.",
    fullDescription: "Service professionnel dédié aux établissements hôteliers. Nettoyage complet des chambres, suites et espaces communs. Forfaits adaptés à la superficie de vos espaces.",
    features: [
      "Canapé",
      "Lit",
      "Fauteuil",
      "Tapis & Moquettes",
      "Chaise",
      "Oreiller"
    ],
    duration: "",
    pricing: {
      studio: 80,
      t2t3: 120,
      t4t5: 180,
      villa: 250
    },
    icon: "Building",
    isPopular: false
  },
  office: {
    id: "office",
    name: "Formule Bureaux",
    shortDescription: "Espaces professionnels impeccables. Intervention discrète et efficace.",
    fullDescription: "Nettoyage professionnel de vos bureaux et espaces de coworking. Intervention possible en horaires décalés pour ne pas perturber votre activité.",
    features: [
      "Canapé",
      "Fauteuil",
      "Chaise",
      "Tapis & Moquettes"
    ],
    duration: "",
    pricing: {
      studio: 100,
      t2t3: 150,
      t4t5: 220,
      villa: 300
    },
    icon: "Briefcase",
    isPopular: true
  },
  cinema: {
    id: "cinema",
    name: "Formule Salles & Événements",
    shortDescription: "Cinémas, théâtres, salles de spectacle. Nettoyage rapide et efficace.",
    fullDescription: "Nettoyage professionnel de salles de spectacle, cinémas et espaces événementiels. Service adapté aux contraintes horaires des exploitants.",
    features: [
      "Fauteuil",
      "Chaise",
      "Canapé",
      "Tapis & Moquettes"
    ],
    duration: "",
    pricing: {
      studio: 150,
      t2t3: 220,
      t4t5: 320,
      villa: 450
    },
    icon: "Theater"
  }
};

export const ADDITIONAL_SERVICES: AdditionalService[] = [
  // Services en profondeur
  {
    id: "deep-carpet",
    name: "Shampouinage moquettes/tapis",
    description: "Nettoyage en profondeur avec machine à injection-extraction",
    price: 50,
    category: "deep",
    compatibleWith: ["residential", "office", "hotel", "cinema"]
  },
  {
    id: "window-cleaning",
    name: "Nettoyage vitres extérieures",
    description: "Nettoyage complet des vitres extérieures (jusqu'à 2 étages)",
    price: 40,
    category: "deep",
    compatibleWith: ["residential", "office", "hotel"]
  },
  {
    id: "kitchen-deep",
    name: "Dégraissage cuisine complet",
    description: "Nettoyage en profondeur four, hotte, plaques, frigo",
    price: 60,
    category: "deep",
    compatibleWith: ["residential", "office", "hotel"]
  },
  {
    id: "bathroom-deep",
    name: "Détartrage salle de bains",
    description: "Traitement anti-calcaire complet robinetterie et parois",
    price: 40,
    category: "deep",
    compatibleWith: ["residential", "office", "hotel"]
  },

  // Services textiles
  {
    id: "mattress-simple",
    name: "Nettoyage matelas simple (90x190)",
    description: "Shampouinage et désinfection en profondeur",
    price: 60,
    category: "textile",
    compatibleWith: ["residential", "office", "hotel", "cinema"]
  },
  {
    id: "mattress-double",
    name: "Nettoyage matelas double (140x190)",
    description: "Shampouinage et désinfection en profondeur",
    price: 80,
    category: "textile",
    compatibleWith: ["residential", "office", "hotel", "cinema"]
  },
  {
    id: "mattress-queen-king",
    name: "Nettoyage matelas queen/king (160x200/180x200)",
    description: "Shampouinage et désinfection en profondeur",
    price: 100,
    category: "textile",
    compatibleWith: ["residential", "office", "hotel", "cinema"]
  },
  {
    id: "sofa-2-3-seats",
    name: "Nettoyage canapé 2/3 places",
    description: "Shampouinage tissus avec extraction",
    price: 70,
    category: "textile",
    compatibleWith: ["residential", "office", "hotel", "cinema"]
  },
  {
    id: "sofa-4-5-seats",
    name: "Nettoyage canapé 4/5 places",
    description: "Shampouinage tissus avec extraction",
    price: 80,
    category: "textile",
    compatibleWith: ["residential", "office", "hotel", "cinema"]
  },
  {
    id: "sofa-6-7-seats",
    name: "Nettoyage canapé 6/7 places",
    description: "Shampouinage tissus avec extraction",
    price: 100,
    category: "textile",
    compatibleWith: ["residential", "office", "hotel", "cinema"]
  },
  {
    id: "carpet-small",
    name: "Nettoyage tapis petit (60x110/80x150)",
    description: "Shampouinage et extraction des saletés",
    price: 25,
    category: "textile",
    compatibleWith: ["residential", "office", "hotel", "cinema"]
  },
  {
    id: "carpet-medium",
    name: "Nettoyage tapis moyen (120x170/170x240)",
    description: "Shampouinage et extraction des saletés",
    price: 35,
    category: "textile",
    compatibleWith: ["residential", "office", "hotel", "cinema"]
  },
  {
    id: "carpet-large",
    name: "Nettoyage tapis large (200x290)",
    description: "Shampouinage et extraction des saletés",
    price: 50,
    category: "textile",
    compatibleWith: ["residential", "office", "hotel", "cinema"]
  },
  {
    id: "carpet-extra-large",
    name: "Nettoyage tapis très large",
    description: "Prix sur place selon dimensions",
    price: 0,
    category: "textile",
    compatibleWith: ["residential", "office", "hotel", "cinema"]
  },
  {
    id: "chair",
    name: "Nettoyage chaise (unité)",
    description: "Shampouinage tissus ou cuir selon matière",
    price: 15,
    category: "textile",
    compatibleWith: ["residential", "office", "hotel", "cinema"]
  },
  {
    id: "armchair",
    name: "Nettoyage fauteuil (unité)",
    description: "Shampouinage tissus ou cuir selon matière",
    price: 40,
    category: "textile",
    compatibleWith: ["residential", "office", "hotel", "cinema"]
  },
  {
    id: "pouf",
    name: "Nettoyage pouf (unité)",
    description: "Shampouinage tissus avec extraction",
    price: 20,
    category: "textile",
    compatibleWith: ["residential", "office", "hotel", "cinema"]
  }
];

// Fonction helper pour calculer le prix total
export function calculateTotalPrice(
  propertyType: PropertyType,
  services: ServiceType[],
  additionalServices: AdditionalServiceType[] = []
): number {
  let total = 0;

  // Prix des services principaux
  services.forEach(serviceId => {
    total += SERVICES[serviceId].pricing[propertyType];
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
  residential: "Résidentiel",
  hotel: "Hôtels",
  office: "Bureaux",
  cinema: "Salles"
};

export const PROPERTY_TYPE_LABELS: Record<PropertyType, string> = {
  studio: "Studio / T1 (< 30m²)",
  t2t3: "T2/T3 (30-60m²)",
  t4t5: "T4/T5 (60-100m²)",
  villa: "Villa / Grande surface (> 100m²)"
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
