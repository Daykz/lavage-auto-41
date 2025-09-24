import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle } from 'lucide-react';

interface PricingItem {
  service: string;
  price: string;
}

interface PricingCardProps {
  vehicleType: string;
  description: string;
  pricing: PricingItem[];
  isPopular?: boolean;
  icon: React.ReactNode;
}

export default function PricingCard({ 
  vehicleType, 
  description, 
  pricing, 
  isPopular = false,
  icon 
}: PricingCardProps) {
  
  const handleSelectVehicle = () => {
    console.log(`Vehicle type ${vehicleType} selected for booking`);
    // TODO: remove mock functionality - implement real booking navigation with vehicle pre-selected
  };

  return (
    <Card className={`relative hover-elevate transition-all duration-300 ${isPopular ? 'ring-2 ring-primary shadow-lg' : ''}`}>
      {isPopular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <Badge className="bg-primary text-primary-foreground px-3 py-1">
            Plus demandé
          </Badge>
        </div>
      )}
      
      <CardHeader className="text-center pb-4">
        <div className="mx-auto mb-3 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
          {icon}
        </div>
        <CardTitle className="text-xl font-bold">{vehicleType}</CardTitle>
        <p className="text-muted-foreground text-sm">{description}</p>
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="space-y-3 mb-6">
          {pricing.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                <span className="text-sm">{item.service}</span>
              </div>
              <span className="font-semibold text-primary">{item.price}</span>
            </div>
          ))}
        </div>
        
        <Button 
          className="w-full" 
          variant={isPopular ? "default" : "outline"}
          onClick={handleSelectVehicle}
          data-testid={`button-pricing-${vehicleType.toLowerCase().replace(/\s+/g, '-')}`}
        >
          Réserver - {vehicleType}
        </Button>
        
        <p className="text-xs text-muted-foreground text-center mt-3">
          Devis gratuit • Paiement après prestation
        </p>
      </CardContent>
    </Card>
  );
}