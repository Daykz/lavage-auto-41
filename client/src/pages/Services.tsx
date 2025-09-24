import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ServiceCard from '@/components/ServiceCard';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Car, Sparkles, Shield, Droplets, Clock, CheckCircle } from 'lucide-react';
import { Link } from 'wouter';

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
    "Assurance responsabilité civile",
    "Satisfaction garantie ou on recommence",
    "Paiement après prestation"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Page Header */}
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold mb-4">Nos Prestations</h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Découvrez nos services professionnels de lavage automobile à domicile. 
                Du lavage simple au service premium, nous redonnons tout son éclat à votre véhicule.
              </p>
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              <ServiceCard
                title="Lavage Extérieur"
                description="Nettoyage complet de la carrosserie"
                features={[
                  "Prélavage haute pression",
                  "Shampooing carrosserie",
                  "Séchage microfibre",
                  "Nettoyage jantes et pneus",
                  "Finition plastiques extérieurs"
                ]}
                duration="45 min"
                icon={<Car className="w-6 h-6" />}
              />
              
              <ServiceCard
                title="Lavage Intérieur"
                description="Nettoyage habitacle complet"
                features={[
                  "Aspiration sièges et tapis",
                  "Aspiration coffre",
                  "Nettoyage vitres intérieures",
                  "Dépoussiérage tableau de bord",
                  "Désodorisant longue durée"
                ]}
                duration="30 min"
                icon={<Sparkles className="w-6 h-6" />}
              />
              
              <ServiceCard
                title="Lavage Complet"
                description="Extérieur + Intérieur"
                features={[
                  "Tous les services extérieur",
                  "Tous les services intérieur",
                  "Protection plastiques",
                  "Finition premium",
                  "Vérification état général"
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
                  "Polish et lustrage carrosserie",
                  "Cire de protection 6 mois",
                  "Rénovation cuirs/tissus",
                  "Traitement anti-rayures mineurs"
                ]}
                duration="2h"
                icon={<Droplets className="w-6 h-6" />}
              />
            </div>

            {/* Process Section */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-center mb-12">Notre Méthode</h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {processSteps.map((step) => (
                  <Card key={step.step} className="text-center hover-elevate">
                    <CardContent className="p-6">
                      <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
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
            <Card className="mb-8">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-center mb-8">Nos Garanties Qualité</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {guarantees.map((guarantee, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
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