import { useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PricingCard from '@/components/PricingCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Car, Truck, Zap, Phone, Clock, MapPin, Navigation, Bed, Sofa, PawPrint, Armchair } from 'lucide-react';
import { SERVICES, SERVICE_LABELS, DISTANCE_PRICING } from '@shared/services-config';
import CalendlyButton from '@/components/CalendlyButton';

export default function Pricing() {

  // Scroll automatique vers l'ancre si présente dans l'URL
  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash;
      if (hash) {
        setTimeout(() => {
          const element = document.querySelector(hash);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 100);
      }
    };

    // Scroll au montage si hash présent
    scrollToHash();

    // Écouter les changements de hash
    window.addEventListener('hashchange', scrollToHash);

    // Nettoyer l'écouteur au démontage
    return () => {
      window.removeEventListener('hashchange', scrollToHash);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <section className="py-16 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Page Header */}
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Nos Tarifs
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Tarifs transparents et compétitifs. Déplacement gratuit jusqu'à 20 km,
                puis supplément selon la distance.
              </p>
              <Badge className="mt-4 badge-sparkle text-white border-0 px-4 py-1.5">
                Paiement après prestation
              </Badge>
            </div>

            {/* Main Pricing Cards */}
            <div id="tarifs-vehicules" className="scroll-offset grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              <PricingCard
                vehicleType="Citadine"
                description="Peugeot 208, Renault Clio, Citroën C3..."
                pricing={[
                  { service: SERVICE_LABELS.express, price: `${SERVICES.express.pricing.citadine}€` },
                  { service: SERVICE_LABELS.interior, price: `${SERVICES.interior.pricing.citadine}€` },
                  { service: SERVICE_LABELS.complete, price: `${SERVICES.complete.pricing.citadine}€` }
                ]}
                icon={<Car className="w-6 h-6" />}
              />

              <PricingCard
                vehicleType="Utilitaire"
                description="Fourgons, camionnettes..."
                pricing={[
                  { service: SERVICE_LABELS.interior, price: `${SERVICES.interior.pricing.utilitaire}€` },
                  { service: SERVICE_LABELS.complete, price: `${SERVICES.complete.pricing.utilitaire}€` }
                ]}
                icon={<Truck className="w-6 h-6" />}
              />

              <PricingCard
                vehicleType="Berline/SUV"
                description="Berlingo, Renault Mégane, BMW X3..."
                pricing={[
                  { service: SERVICE_LABELS.express, price: `${SERVICES.express.pricing.berline}€` },
                  { service: SERVICE_LABELS.interior, price: `${SERVICES.interior.pricing.berline}€` },
                  { service: SERVICE_LABELS.complete, price: `${SERVICES.complete.pricing.berline}€` }
                ]}
                isPopular={true}
                icon={<Zap className="w-6 h-6" />}
              />

              <PricingCard
                vehicleType="Tracteur / Gros véhicule"
                description="Tracteurs agricoles, engins de chantier..."
                pricing={[
                  { service: SERVICE_LABELS.interior, price: `${SERVICES.interior.pricing.tracteur}€` },
                  { service: SERVICE_LABELS.complete, price: `${SERVICES.complete.pricing.tracteur}€` }
                ]}
                icon={<Truck className="w-6 h-6" />}
              />
            </div>

            {/* Distance Pricing Section */}
            <div id="frais-deplacement" className="scroll-offset mb-16">
              <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Frais de Déplacement
              </h2>
              <Card className="service-card-clean">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Navigation className="w-5 h-5 text-primary" />
                    <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                      Tarifs selon la distance
                    </span>
                  </CardTitle>
                  <p className="text-muted-foreground">
                    Les frais de déplacement sont calculés depuis Saint-Aignan-sur-Cher.
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {DISTANCE_PRICING.map((range, index) => (
                      <div
                        key={index}
                        className={`p-5 border rounded-xl transition-all hover:shadow-lg ${
                          range.isFree
                            ? 'border-emerald-check bg-gradient-to-br from-green-50 to-emerald-50 hover:border-emerald-check'
                            : range.requiresQuote
                            ? 'border-blue-500/30 bg-gradient-to-br from-blue-50 to-sky-50 hover:border-blue-500'
                            : 'border-primary/20 bg-white/50 hover:border-primary'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-2">
                            <MapPin className={`w-5 h-5 ${range.isFree ? 'text-emerald-check' : range.requiresQuote ? 'text-blue-600' : 'text-primary'}`} />
                            <span className="font-semibold text-lg">{range.label}</span>
                          </div>
                          {range.isFree ? (
                            <Badge className="bg-emerald-check text-white border-0 font-bold">
                              GRATUIT
                            </Badge>
                          ) : range.requiresQuote ? (
                            <Badge className="bg-gradient-to-r from-blue-500 to-sky-500 text-white border-0 font-bold">
                              SUR DEVIS
                            </Badge>
                          ) : (
                            <Badge className="bg-gradient-to-r from-primary to-accent text-white border-0 font-bold">
                              +{range.price}€
                            </Badge>
                          )}
                        </div>
                        {range.cities && (
                          <p className={`text-xs font-medium ${range.isFree ? 'text-emerald-700' : range.requiresQuote ? 'text-blue-700' : 'text-muted-foreground'}`}>
                            📍 {range.cities}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mt-6 text-center">
                    💡 La distance est calculée depuis Saint-Aignan-sur-Cher jusqu'à votre adresse. Pour les distances au-delà de 60 km, contactez-nous pour un devis personnalisé en fonction du kilométrage exact.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <Card className="text-center service-card-clean">
                <CardContent className="p-6">
                  <div className="w-16 h-16 icon-clean-gradient rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold mb-2">Disponibilité</h3>
                  <p className="text-sm text-muted-foreground">
                    Service 7j/7 de 8h à 19h<br/>
                    Même les weekends et jours fériés
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center service-card-clean">
                <CardContent className="p-6">
                  <div className="w-16 h-16 icon-clean-gradient rounded-full flex items-center justify-center mx-auto mb-4">
                    <MapPin className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold mb-2">Zone d'intervention</h3>
                  <p className="text-sm text-muted-foreground">
                    Tout le Loir-et-Cher (41)<br/>
                    Gratuit jusqu'à 20 km
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center service-card-clean">
                <CardContent className="p-6">
                  <div className="w-16 h-16 icon-clean-gradient rounded-full flex items-center justify-center mx-auto mb-4">
                    <Phone className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold mb-2">Une question ?</h3>
                  <p className="text-sm text-muted-foreground">
                    Notre équipe est à votre écoute<br/>
                    pour répondre à vos questions
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Pricing Details */}
            <Card className="mb-8 service-card-clean">
              <CardHeader>
                <CardTitle className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Conditions Tarifaires
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div>
                    <h4 className="font-semibold mb-2 text-accent">✓ Inclus dans nos tarifs :</h4>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li>• Déplacement gratuit jusqu'à 20 km</li>
                      <li>• Matériel professionnel</li>
                      <li>• Produits de qualité</li>
                      {/* <li>• Eau fournie</li> */}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2 text-primary">+ Suppléments possibles :</h4>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li>• Véhicule très sale : +10€ à +20€</li>
                      <li>• Poils d'animaux : +10€</li>
                      <li>• Intervention urgente : +50€</li>
                      <li>• Déplacement au-delà de 20 km : <a href="#frais-deplacement" className="text-primary hover:underline cursor-pointer">voir grille tarifaire</a></li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2 text-emerald-check">💳 Modes de paiement :</h4>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li>• Espèces</li>
                      <li>• CB sans contact</li>
                      {/* <li>• Virement bancaire</li> */}
                    </ul>
                    <p className="text-xs text-muted-foreground mt-2 italic">
                      Paiement après prestation uniquement
                    </p>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm text-blue-900">
                      <strong>📌 À prévoir sur place :</strong> Un accès à une prise électrique et à un point d'eau est nécessaire pour réaliser la prestation.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* CTA Section */}
            <Card className="bg-primary text-primary-foreground">
              <CardContent className="p-8 text-center">
                <h2 className="text-2xl font-bold mb-4">Besoin d'un devis personnalisé ?</h2>
                <p className="mb-6 opacity-90">
                  Contactez-nous pour obtenir un devis gratuit adapté à vos besoins spécifiques.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <CalendlyButton
                    text="Réserver maintenant"
                    size="lg"
                    variant="secondary"
                    className="text-lg px-8"
                    data-testid="button-pricing-book"
                  />
                  <a href="tel:0612345678">
                    <Button
                      size="lg"
                      variant="outline"
                      className="text-lg px-8 bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                      data-testid="button-pricing-call"
                    >
                      <Phone className="w-5 h-5 mr-2" />
                      Devis gratuit
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}