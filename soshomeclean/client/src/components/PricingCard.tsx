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
  return (
    <Card className={`relative service-card-clean ${isPopular ? 'ring-2 ring-primary shadow-xl' : 'shadow-md'}`}>
      {isPopular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
          <Badge className="badge-sparkle text-white px-4 py-1.5 shadow-lg border-0">
            ⭐ Plus demandé
          </Badge>
        </div>
      )}

      <CardHeader className="text-center pb-4">
        <div className="mx-auto mb-3 w-14 h-14 icon-clean-gradient rounded-full flex items-center justify-center text-white shadow-lg">
          {icon}
        </div>
        <CardTitle className="text-xl font-bold text-foreground">{vehicleType}</CardTitle>
        <p className="text-muted-foreground text-sm">{description}</p>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="space-y-3">
          {pricing.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                <span className="text-sm text-card-foreground">{item.service}</span>
              </div>
              <span className="font-semibold text-primary">{item.price}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}