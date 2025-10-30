import PricingCard from '../PricingCard'
import { Car, Truck, Zap } from 'lucide-react'

export default function PricingCardExample() {
  return (
    <div className="p-8 bg-background">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <PricingCard
          vehicleType="Citadine"
          description="Véhicules jusqu'à 4m"
          pricing={[
            { service: "Extérieur", price: "25€" },
            { service: "Intérieur", price: "20€" },
            { service: "Complet", price: "35€" },
            { service: "Premium", price: "50€" }
          ]}
          icon={<Car className="w-6 h-6" />}
        />
        
        <PricingCard
          vehicleType="Berline/SUV"
          description="Véhicules de taille moyenne"
          pricing={[
            { service: "Extérieur", price: "60€" },
            { service: "Intérieur", price: "100€" },
            { service: "Complet", price: "180€" },
            { service: "Premium", price: "180€" }
          ]}
          isPopular={true}
          icon={<Zap className="w-6 h-6" />}
        />
        
        <PricingCard
          vehicleType="Utilitaire"
          description="Fourgons et grands véhicules"
          pricing={[
            { service: "Extérieur", price: "40€" },
            { service: "Intérieur", price: "35€" },
            { service: "Complet", price: "60€" },
            { service: "Premium", price: "80€" }
          ]}
          icon={<Truck className="w-6 h-6" />}
        />
      </div>
    </div>
  )
}