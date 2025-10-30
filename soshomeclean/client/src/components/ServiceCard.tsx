import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Clock, List } from 'lucide-react';
import CalendlyButton from '@/components/CalendlyButton';
import { Link } from 'wouter';

interface PriceItem {
  label: string;
  price: string;
}

interface ServiceCardProps {
  title: string;
  description: string;
  features: string[];
  featurePrices?: string[];
  duration?: string;
  price?: string;
  priceList?: PriceItem[];
  isPopular?: boolean;
  icon: React.ReactNode;
  compact?: boolean;
  serviceCount?: number;
  calendlyUrl?: string;
}

export default function ServiceCard({
  title,
  description,
  features,
  featurePrices,
  duration,
  price,
  priceList,
  isPopular = false,
  icon,
  compact = false,
  serviceCount,
  calendlyUrl
}: ServiceCardProps) {

  return (
    <Card className={`relative service-card-clean card-shine card-pattern overflow-visible rounded-xl h-full flex flex-col ${isPopular ? 'ring-2 ring-primary shadow-xl' : 'shadow-md'}`}>
      {isPopular && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
          <Badge className="badge-sparkle text-white px-4 py-1.5 shadow-lg border-0 rounded-full">
            ⭐ Plus populaire
          </Badge>
        </div>
      )}

      <CardHeader className={`text-center ${compact ? 'pb-3' : 'pb-4'}`}>
        <div className={`mx-auto ${compact ? 'mb-1' : 'mb-4'} ${compact ? 'w-12 h-12' : 'w-16 h-16'} icon-clean-gradient icon-glow rounded-full flex items-center justify-center text-white shadow-lg transition-transform duration-300`}>
          {icon}
        </div>
        <CardTitle className="text-xl font-bold text-foreground min-h-[3.5rem] flex items-center justify-center">{title}</CardTitle>
        <p className={`text-muted-foreground text-sm ${compact ? 'min-h-[6rem]' : 'min-h-[2.5rem]'} flex items-center justify-center`}>{description}</p>
        {price && (
          <div className="mt-4">
            <Badge className="bg-gradient-to-r from-primary to-accent text-white border-0 px-4 py-1.5 text-lg font-bold">
              {price}
            </Badge>
          </div>
        )}
        {priceList && (
          <div className="mt-3 space-y-1">
            {priceList.map((item, index) => (
              <div key={index} className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">{item.label}</span>
                <span className="font-semibold text-primary">{item.price}</span>
              </div>
            ))}
          </div>
        )}
      </CardHeader>

      {/* Separator with shimmer */}
      <div className="h-px shimmer-line mx-6"></div>

      <CardContent className="pt-6 flex-1 flex flex-col">
        <div className="space-y-2.5 mb-6 flex-1">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center justify-between gap-2">
              <div className="flex items-center space-x-2.5 flex-1">
                <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                <span className="text-sm text-card-foreground font-medium">{feature}</span>
              </div>
              {featurePrices && featurePrices[index] && (
                <Badge variant="outline" className="text-xs font-bold text-primary border-primary/30">
                  {featurePrices[index]}
                </Badge>
              )}
            </div>
          ))}
        </div>

        <div className="space-y-2">
          {serviceCount && (
            <div className="bg-muted/50 rounded-lg p-2 flex items-center justify-center">
              <List className="w-4 h-4 text-primary mr-2" />
              <span className="text-sm font-medium text-muted-foreground">
                {serviceCount} service{serviceCount > 1 ? 's' : ''} inclus
              </span>
            </div>
          )}
          {duration && (
            <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-xl p-3 flex items-center justify-center">
              <Clock className="w-4 h-4 text-primary mr-2" />
              <Badge className="bg-gradient-to-r from-primary to-accent text-white border-0 rounded-full">
                {duration}
              </Badge>
            </div>
          )}
          {calendlyUrl && (
            <>
              {calendlyUrl.startsWith('#') ? (
                <Button
                  variant="default"
                  size="default"
                  className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
                  onClick={() => {
                    const targetId = calendlyUrl.substring(1);
                    const element = document.getElementById(targetId);
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                >
                  Voir les prix
                </Button>
              ) : calendlyUrl.startsWith('/') ? (
                <Link href={calendlyUrl}>
                  <Button
                    variant="default"
                    size="default"
                    className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
                  >
                    Nous contacter
                  </Button>
                </Link>
              ) : (
                <CalendlyButton
                  text="Réserver cette formule"
                  variant="default"
                  size="default"
                  className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
                  calendlyUrl={calendlyUrl}
                />
              )}
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}