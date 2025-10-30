import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ServiceCard from '@/components/ServiceCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sparkles, CheckCircle, Home, Bed, Sofa, PawPrint, Armchair, Building, Building2, Phone } from 'lucide-react';
import { Link } from 'wouter';
import { SERVICES } from '@shared/services-config';

export default function Services() {
  const guarantees = [
    "Matériel professionnel de qualité",
    "Produits écologiques certifiés",
    "Personnel qualifié et expérimenté",
    // "Satisfaction garantie ou on recommence",
    "Paiement après prestation"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <section className="py-16 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Page Header */}
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Nos Prestations
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Découvrez nos services professionnels de nettoyage à domicile et en entreprise.
                Du nettoyage résidentiel aux espaces professionnels, nous redonnons tout son éclat à vos locaux.
              </p>
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 pt-6">
              <ServiceCard
                title={SERVICES.residential.name}
                description={SERVICES.residential.shortDescription}
                features={SERVICES.residential.features}
                duration={SERVICES.residential.duration}
                price="À partir de 50€"
                icon={<Home className="w-6 h-6" />}
                calendlyUrl="#pricing-section"
              />

              <ServiceCard
                title={SERVICES.hotel.name}
                description={SERVICES.hotel.shortDescription}
                features={SERVICES.hotel.features}
                duration={SERVICES.hotel.duration}
                price="Devis personnalisé"
                icon={<Building className="w-6 h-6" />}
                calendlyUrl="/contact"
              />

              <ServiceCard
                title={SERVICES.office.name}
                description={SERVICES.office.shortDescription}
                features={SERVICES.office.features}
                duration={SERVICES.office.duration}
                price="Devis personnalisé"
                icon={<Building2 className="w-6 h-6" />}
                calendlyUrl="/contact"
              />

              <ServiceCard
                title={SERVICES.cinema.name}
                description={SERVICES.cinema.shortDescription}
                features={SERVICES.cinema.features}
                duration={SERVICES.cinema.duration}
                price="Devis personnalisé"
                isPopular={true}
                icon={<Sparkles className="w-6 h-6" />}
                calendlyUrl="/contact"
              />
            </div>

            {/* Services additionnels - Nettoyage Textile */}
            <div id="pricing-section" className="mb-16">
              <h2 className="text-3xl font-bold text-center mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Nettoyage Textile à Domicile
              </h2>
              <p className="text-muted-foreground text-center mb-8 max-w-2xl mx-auto">
                Shampouinage en profondeur de vos textiles : matelas, canapés, tapis, moquettes et fauteuils. Nettoyage professionnel avec extraction pour un résultat impeccable.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Matelas */}
                <Card className="service-card-clean">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-10 h-10 icon-clean-gradient rounded-lg flex items-center justify-center">
                          <Bed className="w-5 h-5 text-white" />
                        </div>
                        <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Matelas</span>
                      </div>
                      <a href="tel:0612345678">
                        <Button variant="ghost" size="sm" className="h-8 hover:bg-primary/10">
                          <Phone className="w-4 h-4 text-primary" />
                        </Button>
                      </a>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between items-center p-3 border rounded-lg hover:border-primary transition-colors">
                      <span className="text-sm">Simple (90x190)</span>
                      <Badge className="bg-gradient-to-r from-primary to-accent text-white border-0">60€</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 border rounded-lg hover:border-primary transition-colors">
                      <span className="text-sm">Double (140x190)</span>
                      <Badge className="bg-gradient-to-r from-primary to-accent text-white border-0">80€</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 border rounded-lg hover:border-primary transition-colors">
                      <span className="text-sm">Queen/King (160x200/180x200)</span>
                      <Badge className="bg-gradient-to-r from-primary to-accent text-white border-0">100€</Badge>
                    </div>
                  </CardContent>
                </Card>

                {/* Canapés */}
                <Card className="service-card-clean">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-10 h-10 icon-clean-gradient rounded-lg flex items-center justify-center">
                          <Sofa className="w-5 h-5 text-white" />
                        </div>
                        <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Canapés</span>
                      </div>
                      <a href="tel:0612345678">
                        <Button variant="ghost" size="sm" className="h-8 hover:bg-primary/10">
                          <Phone className="w-4 h-4 text-primary" />
                        </Button>
                      </a>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between items-center p-3 border rounded-lg hover:border-primary transition-colors">
                      <span className="text-sm">2/3 places</span>
                      <Badge className="bg-gradient-to-r from-primary to-accent text-white border-0">70€</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 border rounded-lg hover:border-primary transition-colors">
                      <span className="text-sm">4/5 places</span>
                      <Badge className="bg-gradient-to-r from-primary to-accent text-white border-0">80€</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 border rounded-lg hover:border-primary transition-colors">
                      <span className="text-sm">6/7 places</span>
                      <Badge className="bg-gradient-to-r from-primary to-accent text-white border-0">100€</Badge>
                    </div>
                  </CardContent>
                </Card>

                {/* Tapis & Moquettes */}
                <Card className="service-card-clean">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-10 h-10 icon-clean-gradient rounded-lg flex items-center justify-center">
                          <PawPrint className="w-5 h-5 text-white" />
                        </div>
                        <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Tapis & Moquettes</span>
                      </div>
                      <a href="tel:0612345678">
                        <Button variant="ghost" size="sm" className="h-8 hover:bg-primary/10">
                          <Phone className="w-4 h-4 text-primary" />
                        </Button>
                      </a>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between items-center p-3 border rounded-lg hover:border-primary transition-colors">
                      <span className="text-sm">Petit (60x110/80x150)</span>
                      <Badge className="bg-gradient-to-r from-primary to-accent text-white border-0">25€</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 border rounded-lg hover:border-primary transition-colors">
                      <span className="text-sm">Moyen (120x170/170x240)</span>
                      <Badge className="bg-gradient-to-r from-primary to-accent text-white border-0">35€</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 border rounded-lg hover:border-primary transition-colors">
                      <span className="text-sm">Large (200x290)</span>
                      <Badge className="bg-gradient-to-r from-primary to-accent text-white border-0">50€</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 border rounded-lg hover:border-primary transition-colors">
                      <span className="text-sm">Très large</span>
                      <Badge className="bg-gradient-to-r from-primary to-accent text-white border-0">Sur devis</Badge>
                    </div>
                  </CardContent>
                </Card>

                {/* Sièges */}
                <Card className="service-card-clean">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-10 h-10 icon-clean-gradient rounded-lg flex items-center justify-center">
                          <Armchair className="w-5 h-5 text-white" />
                        </div>
                        <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Sièges</span>
                      </div>
                      <a href="tel:0612345678">
                        <Button variant="ghost" size="sm" className="h-8 hover:bg-primary/10">
                          <Phone className="w-4 h-4 text-primary" />
                        </Button>
                      </a>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between items-center p-3 border rounded-lg hover:border-primary transition-colors">
                      <span className="text-sm">Chaise (unité)</span>
                      <Badge className="bg-gradient-to-r from-primary to-accent text-white border-0">15€</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 border rounded-lg hover:border-primary transition-colors">
                      <span className="text-sm">Fauteuil (unité)</span>
                      <Badge className="bg-gradient-to-r from-primary to-accent text-white border-0">40€</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 border rounded-lg hover:border-primary transition-colors">
                      <span className="text-sm">Pouf (unité)</span>
                      <Badge className="bg-gradient-to-r from-primary to-accent text-white border-0">20€</Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <p className="text-sm text-muted-foreground mt-6 text-center">
                💡 Shampouinage en profondeur avec extraction • Désinfection • Produits professionnels adaptés
              </p>
            </div>

            {/* Guarantees Section */}
            <Card className="mb-8 service-card-clean">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-center mb-8 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Nos Garanties Qualité
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {guarantees.map((guarantee, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span>{guarantee}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* CTA Section */}
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-4">Besoin d'un devis ?</h3>
              <p className="text-muted-foreground mb-6">
                Contactez-nous pour obtenir un devis personnalisé gratuit.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <Button size="lg" data-testid="button-services-contact">
                    Nous contacter
                  </Button>
                </Link>
                <Link href="/tarifs">
                  <Button variant="outline" size="lg" data-testid="button-services-pricing">
                    Voir les tarifs
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}