import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ServiceCard from '@/components/ServiceCard';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Star, MapPin, Clock, Phone, Home as HomeIcon, Building, Building2 } from 'lucide-react';
import { Link } from 'wouter';
import { SERVICES } from '@shared/services-config';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />

      <div className="section-divider"></div>

      {/* Services Section */}
      <section className="py-16 water-pattern bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent tracking-tight">
              Nos Prestations SOS Home Clean
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Du nettoyage résidentiel aux espaces professionnels, nous redonnons tout son éclat à vos locaux.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-6 max-w-6xl mx-auto">
            <div className="animate-fade-in-up stagger-1 h-full">
              <ServiceCard
                title={SERVICES.residential.name}
                description={SERVICES.residential.shortDescription}
                features={SERVICES.residential.features.slice(0, 4)}
                duration={SERVICES.residential.duration}
                price="À partir de 50€"
                icon={<HomeIcon className="w-5 h-5 icon-float" />}
                compact={true}
                calendlyUrl="/contact"
              />
            </div>

            <div className="animate-fade-in-up stagger-2 h-full">
              <ServiceCard
                title={SERVICES.hotel.name}
                description={SERVICES.hotel.shortDescription}
                features={SERVICES.hotel.features.slice(0, 4)}
                duration={SERVICES.hotel.duration}
                price="Devis personnalisé"
                icon={<Building className="w-5 h-5 icon-float" />}
                compact={true}
                calendlyUrl="/contact"
              />
            </div>

            <div className="animate-fade-in-up stagger-3 h-full">
              <ServiceCard
                title={SERVICES.office.name}
                description={SERVICES.office.shortDescription}
                features={SERVICES.office.features.slice(0, 4)}
                duration={SERVICES.office.duration}
                price="Devis personnalisé"
                icon={<Building2 className="w-5 h-5 icon-float" />}
                compact={true}
                calendlyUrl="/contact"
              />
            </div>

            <div className="animate-fade-in-up stagger-4 h-full">
              <ServiceCard
                title={SERVICES.cinema.name}
                description={SERVICES.cinema.shortDescription}
                features={SERVICES.cinema.features.slice(0, 4)}
                duration={SERVICES.cinema.duration}
                price="Devis personnalisé"
                isPopular={true}
                icon={<Sparkles className="w-5 h-5 icon-float" />}
                compact={true}
                calendlyUrl="/contact"
              />
            </div>
          </div>
          
          <div className="text-center mt-8">
            <Link href="/prestations">
              <Button variant="outline" size="lg" data-testid="button-view-all-services">
                Voir tous les détails
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* Why Choose Us Section */}
      <section className="py-16 water-pattern bg-gradient-to-b from-muted/20 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent tracking-tight">
              Pourquoi SOS Home Clean ?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center service-card-clean">
              <CardContent className="p-6">
                <div className="w-16 h-16 icon-clean-gradient icon-glow rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-semibold mb-2">Service à domicile & au travail</h3>
                <p className="text-sm text-muted-foreground">
                  Nous venons chez vous ou au travail. Plus besoin de vous déplacer !
                </p>
              </CardContent>
            </Card>

            <Card className="text-center service-card-clean">
              <CardContent className="p-6">
                <div className="w-16 h-16 icon-clean-gradient icon-glow rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-semibold mb-2">Disponibilité 7j/7</h3>
                <p className="text-sm text-muted-foreground">
                  Service tous les jours de 8h à 19h.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center service-card-clean">
              <CardContent className="p-6">
                <div className="w-16 h-16 icon-clean-gradient icon-glow rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-semibold mb-2">Qualité garantie</h3>
                <p className="text-sm text-muted-foreground">
                  Matériel professionnel et produits premium.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary via-primary to-accent text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl font-bold mb-4">Vos locaux propres, sans effort !</h2>
          <p className="text-lg mb-8 opacity-90">
            Contactez-nous dès maintenant pour un devis gratuit et personnalisé.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/contact">
              <Button
                size="lg"
                variant="secondary"
                className="text-lg px-8 bg-white text-primary hover:bg-white/90 cta-pulse"
                data-testid="button-cta-contact"
              >
                Nous contacter
              </Button>
            </Link>
            <a href="tel:0612345678">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 bg-transparent border-white text-white hover:bg-white hover:text-primary"
                data-testid="button-cta-phone"
              >
                <Phone className="w-5 h-5 mr-2" />
                06 12 34 56 78
              </Button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}