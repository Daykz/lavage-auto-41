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

export default function Home() {
  // TODO: remove mock data - replace with real customer testimonials
  const testimonials = [
    {
      name: "Marie L.",
      rating: 5,
      comment: "Service impeccable ! Ma voiture n'avait jamais été aussi propre.",
      city: "Blois"
    },
    {
      name: "Pierre D.", 
      rating: 5,
      comment: "Très professionnel, ponctuel et tarifs corrects. Je recommande !",
      city: "Vendôme"
    },
    {
      name: "Sarah M.",
      rating: 5,
      comment: "Pratique de ne pas avoir à se déplacer. Résultat parfait.",
      city: "Romorantin"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      
      {/* Services Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Nos Prestations</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Du lavage simple au service premium, nous nous adaptons à vos besoins 
              pour redonner tout son éclat à votre véhicule.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
          
          <div className="text-center mt-8">
            <Link href="/prestations">
              <Button variant="outline" size="lg" data-testid="button-view-all-services">
                Voir tous les détails
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Nos Tarifs</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Tarifs transparents adaptés à votre type de véhicule. 
              Devis gratuit par téléphone.
            </p>
          </div>
          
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
          
          <div className="text-center mt-8">
            <Link href="/tarifs">
              <Button variant="outline" size="lg" data-testid="button-view-all-pricing">
                Grille complète des tarifs
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Pourquoi nous choisir ?</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center hover-elevate">
              <CardContent className="p-6">
                <MapPin className="w-12 h-12 mx-auto mb-4 text-primary" />
                <h3 className="font-semibold mb-2">Service à domicile</h3>
                <p className="text-sm text-muted-foreground">
                  Nous venons directement chez vous. Plus besoin de vous déplacer !
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center hover-elevate">
              <CardContent className="p-6">
                <Clock className="w-12 h-12 mx-auto mb-4 text-primary" />
                <h3 className="font-semibold mb-2">Disponibilité 7j/7</h3>
                <p className="text-sm text-muted-foreground">
                  Service disponible tous les jours de 8h à 20h, même le weekend.
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center hover-elevate">
              <CardContent className="p-6">
                <Star className="w-12 h-12 mx-auto mb-4 text-primary" />
                <h3 className="font-semibold mb-2">Qualité garantie</h3>
                <p className="text-sm text-muted-foreground">
                  Matériel professionnel et produits de qualité pour un résultat parfait.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Avis Clients</h2>
            <p className="text-muted-foreground text-lg">
              Ce que disent nos clients satisfaits
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover-elevate">
                <CardContent className="p-6">
                  <div className="flex items-center mb-3">
                    <div className="flex space-x-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <Badge variant="secondary" className="ml-2">{testimonial.city}</Badge>
                  </div>
                  <p className="text-sm mb-3">"{testimonial.comment}"</p>
                  <p className="text-sm font-medium">- {testimonial.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Prêt à redonner de l'éclat à votre véhicule ?</h2>
          <p className="text-lg mb-8 opacity-90">
            Réservez dès maintenant votre créneau ou contactez-nous pour un devis gratuit.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/reservation">
              <Button 
                size="lg" 
                variant="secondary" 
                className="text-lg px-8"
                data-testid="button-cta-reservation"
              >
                Réserver maintenant
              </Button>
            </Link>
            <a href="tel:0612345678">
              <Button 
                size="lg" 
                variant="outline" 
                className="text-lg px-8 bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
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