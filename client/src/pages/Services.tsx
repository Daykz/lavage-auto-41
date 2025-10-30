import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ServiceCard from '@/components/ServiceCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Car, Sparkles, Shield, Droplets, Clock, CheckCircle, Zap, Home, Bed, Sofa, PawPrint, Armchair } from 'lucide-react';
import { Link } from 'wouter';
import { SERVICES } from '@shared/services-config';

export default function Services() {
  const processSteps = [
    {
      step: 1,
      title: "Préparation",
      description: "Inspection du véhicule et préparation du matériel"
    },
    {
      step: 2,
      title: "Prélavage",
      description: "Rinçage haute pression pour décoller la saleté"
    },
    {
      step: 3,
      title: "Lavage",
      description: "Shampooing avec produits professionnels"
    },
    {
      step: 4,
      title: "Finition",
      description: "Séchage minutieux et finitions détaillées"
    }
  ];

  const guarantees = [
    "Matériel professionnel de qualité",
    "Produits écologiques certifiés",
    "Eau osmosée sans traces",
    // "Satisfaction garantie ou on recommence",
    "Paiement après prestation"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <section className="py-16 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Page Header */}
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Nos Prestations
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Découvrez nos services professionnels de lavage automobile à domicile.
                Du lavage simple au service premium, nous redonnons tout son éclat à votre véhicule.
              </p>
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 pt-6">
              <ServiceCard
                title={SERVICES.express.name}
                description={SERVICES.express.shortDescription}
                features={SERVICES.express.features}
                duration={SERVICES.express.duration}
                price={`À partir de ${SERVICES.express.pricing.citadine}€`}
                icon={<Zap className="w-6 h-6" />}
                serviceCount={4}
                calendlyUrl="https://calendly.com/yassin-agour/formule-express"
              />

              <ServiceCard
                title={SERVICES.exterior.name}
                description={SERVICES.exterior.shortDescription}
                features={SERVICES.exterior.features}
                duration={SERVICES.exterior.duration}
                price={`À partir de ${SERVICES.exterior.pricing.citadine}€`}
                icon={<Car className="w-6 h-6" />}
                serviceCount={7}
                calendlyUrl="https://calendly.com/yassin-agour/formule-exterieur"
              />

              <ServiceCard
                title={SERVICES.interior.name}
                description={SERVICES.interior.shortDescription}
                features={SERVICES.interior.features}
                duration={SERVICES.interior.duration}
                price={`À partir de ${SERVICES.interior.pricing.citadine}€`}
                icon={<Sparkles className="w-6 h-6" />}
                serviceCount={9}
                calendlyUrl="https://calendly.com/yassin-agour/formule-interieur"
              />

              <ServiceCard
                title={SERVICES.complete.name}
                description={SERVICES.complete.shortDescription}
                features={SERVICES.complete.features}
                duration={SERVICES.complete.duration}
                price={`À partir de ${SERVICES.complete.pricing.citadine}€`}
                isPopular={true}
                icon={<Shield className="w-6 h-6" />}
                serviceCount={24}
                calendlyUrl="https://calendly.com/yassin-agour/formule-complete"
              />

              {/* Premium temporairement désactivé */}
              {/* <ServiceCard
                title={SERVICES.premium.name}
                description={SERVICES.premium.shortDescription}
                features={SERVICES.premium.features}
                duration={SERVICES.premium.duration}
                price={`À partir de ${SERVICES.premium.pricing.citadine}€`}
                icon={<Droplets className="w-6 h-6" />}
              /> */}
            </div>

            {/* Annexe Section - Nettoyage Mobilier */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-center mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Nettoyage de Mobilier à Domicile
              </h2>
              <p className="text-muted-foreground text-center mb-8 max-w-2xl mx-auto">
                {SERVICES.annexe.fullDescription}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Matelas */}
                <Card className="service-card-clean">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <div className="w-10 h-10 icon-clean-gradient rounded-lg flex items-center justify-center">
                        <Bed className="w-5 h-5 text-white" />
                      </div>
                      <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Matelas</span>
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
                    <CardTitle className="flex items-center space-x-2">
                      <div className="w-10 h-10 icon-clean-gradient rounded-lg flex items-center justify-center">
                        <Sofa className="w-5 h-5 text-white" />
                      </div>
                      <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Canapés</span>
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

                {/* Tapis */}
                <Card className="service-card-clean">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <div className="w-10 h-10 icon-clean-gradient rounded-lg flex items-center justify-center">
                        <PawPrint className="w-5 h-5 text-white" />
                      </div>
                      <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Tapis</span>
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
                      <Badge className="bg-gradient-to-r from-primary to-accent text-white border-0">Prix sur place</Badge>
                    </div>
                  </CardContent>
                </Card>

                {/* Sièges */}
                <Card className="service-card-clean">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <div className="w-10 h-10 icon-clean-gradient rounded-lg flex items-center justify-center">
                        <Armchair className="w-5 h-5 text-white" />
                      </div>
                      <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Sièges</span>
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
                  </CardContent>
                </Card>
              </div>

              <p className="text-sm text-muted-foreground mt-6 text-center">
                💡 Shampouinage en profondeur avec extraction • Désinfection • Produits professionnels adaptés
              </p>
            </div>

            {/* Process Section */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-center mb-12 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Notre Méthode
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {processSteps.map((step) => (
                  <Card key={step.step} className="text-center service-card-clean">
                    <CardContent className="p-6">
                      <div className="w-12 h-12 icon-clean-gradient text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4 shadow-lg">
                        {step.step}
                      </div>
                      <h3 className="font-semibold mb-2">{step.title}</h3>
                      <p className="text-sm text-muted-foreground">{step.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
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
              <h3 className="text-2xl font-bold mb-4">Prêt à réserver ?</h3>
              <p className="text-muted-foreground mb-6">
                Choisissez votre prestation et réservez votre créneau en quelques clics.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/reservation">
                  <Button size="lg" data-testid="button-services-book">
                    Réserver maintenant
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