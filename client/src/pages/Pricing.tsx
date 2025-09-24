import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PricingCard from '@/components/PricingCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Car, Truck, Zap, Phone, Calculator, Clock, MapPin } from 'lucide-react';
import { Link } from 'wouter';

export default function Pricing() {
  const additionalServices = [
    { name: "Shampoing sièges", price: "+15€" },
    { name: "Rénovation cuirs", price: "+20€" },
    { name: "Nettoyage moteur", price: "+25€" },
    { name: "Traitement anti-odeurs", price: "+10€" },
    { name: "Polish phares", price: "+15€" },
    { name: "Cire longue durée", price: "+30€" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Page Header */}
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold mb-4">Nos Tarifs</h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Tarifs transparents et compétitifs. Tous les prix incluent le déplacement 
                dans le Loir-et-Cher. Devis gratuit par téléphone.
              </p>
              <Badge variant="secondary" className="mt-4">
                Paiement après prestation
              </Badge>
            </div>

            {/* Main Pricing Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              <PricingCard
                vehicleType="Citadine"
                description="Peugeot 208, Renault Clio, Citroën C3..."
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
                description="Peugeot 3008, Renault Mégane, BMW X3..."
                pricing={[
                  { service: "Extérieur", price: "30€" },
                  { service: "Intérieur", price: "25€" },
                  { service: "Complet", price: "45€" },
                  { service: "Premium", price: "65€" }
                ]}
                isPopular={true}
                icon={<Zap className="w-6 h-6" />}
              />
              
              <PricingCard
                vehicleType="Utilitaire"
                description="Fourgons, camionnettes, monospaces..."
                pricing={[
                  { service: "Extérieur", price: "40€" },
                  { service: "Intérieur", price: "35€" },
                  { service: "Complet", price: "60€" },
                  { service: "Premium", price: "80€" }
                ]}
                icon={<Truck className="w-6 h-6" />}
              />
            </div>

            {/* Additional Services */}
            <Card className="mb-12">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calculator className="w-5 h-5" />
                  <span>Services Complémentaires</span>
                </CardTitle>
                <p className="text-muted-foreground">
                  Optez pour nos services additionnels pour un résultat encore plus parfait.
                </p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {additionalServices.map((service, index) => (
                    <div key={index} className="flex justify-between items-center p-3 border rounded-md hover-elevate">
                      <span className="text-sm">{service.name}</span>
                      <Badge variant="outline">{service.price}</Badge>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground mt-4 text-center">
                  * Services complémentaires disponibles selon le type de véhicule
                </p>
              </CardContent>
            </Card>

            {/* Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <Card className="text-center hover-elevate">
                <CardContent className="p-6">
                  <Clock className="w-8 h-8 mx-auto mb-4 text-primary" />
                  <h3 className="font-semibold mb-2">Disponibilité</h3>
                  <p className="text-sm text-muted-foreground">
                    Service 7j/7 de 8h à 20h<br/>
                    Même les weekends et jours fériés
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center hover-elevate">
                <CardContent className="p-6">
                  <MapPin className="w-8 h-8 mx-auto mb-4 text-primary" />
                  <h3 className="font-semibold mb-2">Zone d'intervention</h3>
                  <p className="text-sm text-muted-foreground">
                    Tout le Loir-et-Cher (41)<br/>
                    Déplacement inclus dans nos tarifs
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center hover-elevate">
                <CardContent className="p-6">
                  <Phone className="w-8 h-8 mx-auto mb-4 text-primary" />
                  <h3 className="font-semibold mb-2">Devis gratuit</h3>
                  <p className="text-sm text-muted-foreground">
                    Contactez-nous pour un devis<br/>
                    personnalisé selon vos besoins
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Pricing Details */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Conditions Tarifaires</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-2 text-green-600">Inclus dans nos tarifs :</h4>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li>• Déplacement dans le Loir-et-Cher</li>
                      <li>• Matériel professionnel</li>
                      <li>• Produits de qualité</li>
                      <li>• Eau et électricité</li>
                      <li>• Assurance responsabilité civile</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2 text-blue-600">Suppléments possibles :</h4>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li>• Véhicule très sale : +10€ à +20€</li>
                      <li>• Accès difficile : devis sur mesure</li>
                      <li>• Intervention urgente : +15€</li>
                      <li>• Hors zone 41 : frais de déplacement</li>
                    </ul>
                  </div>
                </div>
                
                <div className="border-t pt-4">
                  <p className="text-sm text-muted-foreground">
                    <strong>Modes de paiement :</strong> Espèces, Chèque, Virement bancaire, CB sans contact.
                    Paiement uniquement après prestation terminée et contrôle qualité.
                  </p>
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
                  <Link href="/reservation">
                    <Button 
                      size="lg" 
                      variant="secondary"
                      className="text-lg px-8"
                      data-testid="button-pricing-book"
                    >
                      Réserver maintenant
                    </Button>
                  </Link>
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