import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ServiceCard from '@/components/ServiceCard';
import PricingCard from '@/components/PricingCard';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Car, Sparkles, Shield, Droplets, Star, MapPin, Clock, Phone, Truck, Zap } from 'lucide-react';
import { Link } from 'wouter';
import { SERVICES } from '@shared/services-config';
import CalendlyButton from '@/components/CalendlyButton';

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
              Nos Prestations de Lavage Auto
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Du lavage express au nettoyage complet, nous redonnons tout son éclat à votre véhicule à domicile.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6">
            <div className="animate-fade-in-up stagger-1 h-full">
              <ServiceCard
                title={SERVICES.express.name}
                description={SERVICES.express.shortDescription}
                features={SERVICES.express.features.slice(0, 4)}
                duration={SERVICES.express.duration}
                price={`${SERVICES.express.pricing.citadine}€`}
                icon={<Zap className="w-5 h-5 icon-float" />}
                compact={true}
                calendlyUrl="https://calendly.com/yassin-agour/formule-express"
              />
            </div>

            <div className="animate-fade-in-up stagger-2 h-full">
              <ServiceCard
                title={SERVICES.interior.name}
                description={SERVICES.interior.shortDescription}
                features={SERVICES.interior.features.slice(0, 4)}
                duration={SERVICES.interior.duration}
                price={`${SERVICES.interior.pricing.citadine}€`}
                icon={<Sparkles className="w-5 h-5 icon-float" />}
                compact={true}
                calendlyUrl="https://calendly.com/yassin-agour/formule-interieur"
              />
            </div>

            <div className="animate-fade-in-up stagger-3 h-full">
              <ServiceCard
                title={SERVICES.complete.name}
                description={SERVICES.complete.shortDescription}
                features={SERVICES.complete.features.slice(0, 4)}
                duration={SERVICES.complete.duration}
                price={`${SERVICES.complete.pricing.citadine}€`}
                isPopular={true}
                icon={<Shield className="w-5 h-5 icon-float" />}
                compact={true}
                calendlyUrl="https://calendly.com/yassin-agour/formule-complete"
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

      {/* Pricing Section */}
      <section className="py-16 water-pattern">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent tracking-tight">
              Tarifs Lavage Auto à Domicile
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Prix fixes sans surprise. Déplacement inclus dans toutes nos formules. Réservez en ligne.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <PricingCard
              vehicleType="Citadine"
              description="Peugeot 208, Clio..."
              pricing={[
                { service: "Express", price: `${SERVICES.express.pricing.citadine}€` },
                { service: "Intérieur", price: `${SERVICES.interior.pricing.citadine}€` },
                { service: "Complet", price: `${SERVICES.complete.pricing.citadine}€` }
              ]}
              icon={<Car className="w-6 h-6" />}
            />

            <PricingCard
              vehicleType="Utilitaire"
              description="Fourgons, camionnettes..."
              pricing={[
                { service: "Intérieur", price: `${SERVICES.interior.pricing.utilitaire}€` },
                { service: "Complet", price: `${SERVICES.complete.pricing.utilitaire}€` }
              ]}
              icon={<Truck className="w-6 h-6" />}
            />

            <PricingCard
              vehicleType="Berline/SUV"
              description="3008, Mégane, X3..."
              pricing={[
                { service: "Express", price: `${SERVICES.express.pricing.berline}€` },
                { service: "Intérieur", price: `${SERVICES.interior.pricing.berline}€` },
                { service: "Complet", price: `${SERVICES.complete.pricing.berline}€` }
              ]}
              isPopular={true}
              icon={<Zap className="w-6 h-6" />}
            />

            <PricingCard
              vehicleType="Tracteur"
              description="Tracteurs, engins..."
              pricing={[
                { service: "Intérieur", price: `${SERVICES.interior.pricing.tracteur}€` },
                { service: "Complet", price: `${SERVICES.complete.pricing.tracteur}€` }
              ]}
              icon={<Truck className="w-6 h-6" />}
            />
          </div>
          
          <div className="text-center mt-8">
            <Button variant="outline" size="lg" data-testid="button-view-all-pricing" asChild>
              <Link href="/tarifs#tarifs-vehicules">
                Grille complète des tarifs
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* How It Works Section */}
      <section className="py-16 water-pattern">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent tracking-tight">
              Lavage auto sans contrainte
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Gagnez du temps : nous venons laver votre voiture là où vous êtes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="text-center service-card-clean">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
                  1
                </div>
                <h3 className="font-semibold mb-2 text-lg">Réservez en ligne</h3>
                <p className="text-sm text-muted-foreground">
                  Choisissez votre formule, date et heure en quelques clics
                </p>
              </CardContent>
            </Card>

            <Card className="text-center service-card-clean">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
                  2
                </div>
                <h3 className="font-semibold mb-2 text-lg">On vient chez vous</h3>
                <p className="text-sm text-muted-foreground">
                  À votre domicile, travail ou parking. On apporte tout le matériel.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center service-card-clean">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
                  3
                </div>
                <h3 className="font-semibold mb-2 text-lg">Voiture impeccable</h3>
                <p className="text-sm text-muted-foreground">
                  Résultat professionnel garanti. Vous n'avez rien à faire !
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* Why Choose Us Section */}
      <section className="py-16 water-pattern bg-gradient-to-b from-muted/20 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent tracking-tight">
              Pourquoi S.O.S Car Clean ?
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
                  Service tous les jours de 8h à 19h, même le weekend.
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
          <h2 className="text-3xl font-bold mb-4">Votre voiture propre, chez vous !</h2>
          <p className="text-lg mb-8 opacity-90">
            Réservez S.O.S Car Clean maintenant ou contactez-nous pour un devis gratuit.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <CalendlyButton
              text="Réserver maintenant"
              size="lg"
              variant="secondary"
              className="text-lg px-8 bg-white text-primary hover:bg-white/90 cta-pulse"
              data-testid="button-cta-reservation"
            />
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