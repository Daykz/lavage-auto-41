import ServiceCard from '../ServiceCard'
import { Car, Sparkles, Shield, Droplets } from 'lucide-react'

export default function ServiceCardExample() {
  return (
    <div className="p-8 bg-background">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        <ServiceCard
          title="Lavage Extérieur"
          description="Nettoyage complet de la carrosserie"
          features={[
            "Prélavage haute pression",
            "Shampooing carrosserie",
            "Séchage microfibre",
            "Nettoyage jantes"
          ]}
          duration="45 min"
          icon={<Car className="w-6 h-6" />}
        />
        
        <ServiceCard
          title="Lavage Intérieur"
          description="Nettoyage habitacle complet"
          features={[
            "Aspiration complète",
            "Nettoyage vitres intérieures",
            "Dépoussiérage tableau de bord",
            "Désodorisant"
          ]}
          duration="30 min"
          icon={<Sparkles className="w-6 h-6" />}
        />
        
        <ServiceCard
          title="Lavage Complet"
          description="Extérieur + Intérieur"
          features={[
            "Tout le lavage extérieur",
            "Tout le lavage intérieur",
            "Protection plastiques",
            "Finition premium"
          ]}
          duration="1h15"
          isPopular={true}
          icon={<Shield className="w-6 h-6" />}
        />
        
        <ServiceCard
          title="Lavage Premium"
          description="Service haut de gamme"
          features={[
            "Lavage complet inclus",
            "Polish et lustrage",
            "Cire de protection",
            "Rénovation cuirs"
          ]}
          duration="2h"
          icon={<Droplets className="w-6 h-6" />}
        />
      </div>
    </div>
  )
}