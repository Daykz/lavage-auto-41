import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Clock } from 'lucide-react';

interface ServiceCardProps {
  title: string;
  description: string;
  features: string[];
  duration: string;
  isPopular?: boolean;
  icon: React.ReactNode;
}

export default function ServiceCard({ 
  title, 
  description, 
  features, 
  duration, 
  isPopular = false,
  icon 
}: ServiceCardProps) {
  
  const handleBookService = () => {
    console.log(`Service ${title} selected for booking`);
    // TODO: remove mock functionality - implement real booking navigation
  };

  return (
    <Card className={`relative hover-elevate transition-all duration-300 ${isPopular ? 'ring-2 ring-primary shadow-lg scale-105' : ''}`}>
      {isPopular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <Badge className="bg-primary text-primary-foreground px-3 py-1">
            Plus populaire
          </Badge>
        </div>
      )}
      
      <CardHeader className="text-center pb-4">
        <div className="mx-auto mb-3 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
          {icon}
        </div>
        <CardTitle className="text-xl font-bold">{title}</CardTitle>
        <p className="text-muted-foreground text-sm">{description}</p>
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="space-y-3 mb-6">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
              <span className="text-sm">{feature}</span>
            </div>
          ))}
        </div>
        
        <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4" />
            <span>{duration}</span>
          </div>
        </div>
        
        <Button 
          className="w-full" 
          variant={isPopular ? "default" : "outline"}
          onClick={handleBookService}
          data-testid={`button-service-${title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          Choisir cette prestation
        </Button>
      </CardContent>
    </Card>
  );
}