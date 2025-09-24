import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { MapPin, Clock, Star, Phone } from 'lucide-react';
import heroImage from '@assets/stock_images/clean_shiny_car_prof_714aad4d.jpg';

export default function HeroSection() {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Voiture propre après lavage professionnel" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Lavage Auto à Domicile
            <span className="block text-2xl md:text-3xl font-medium text-green-400 mt-2">
              dans le Loir-et-Cher (41)
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-gray-200 leading-relaxed">
            Service professionnel de lavage automobile. Nous nous déplaçons chez vous 
            pour redonner de l'éclat à votre véhicule.
          </p>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            <div className="flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-green-400" />
              <span className="font-medium">Loir-et-Cher (41)</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-green-400" />
              <span className="font-medium">8h - 20h, 7j/7</span>
            </div>
            <div className="flex items-center space-x-2">
              <Star className="w-5 h-5 text-yellow-400" />
              <span className="font-medium">Service 5★</span>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/reservation">
              <Button 
                size="lg" 
                className="text-lg px-8 py-3 bg-green-600 hover:bg-green-700 border-green-700"
                data-testid="button-hero-reservation"
              >
                Réserver maintenant
              </Button>
            </Link>
            <Link href="/tarifs">
              <Button 
                variant="outline" 
                size="lg" 
                className="text-lg px-8 py-3 bg-white/10 backdrop-blur border-white/30 hover:bg-white/20 text-white"
                data-testid="button-hero-tarifs"
              >
                Voir les tarifs
              </Button>
            </Link>
          </div>

          {/* Contact Info */}
          <div className="mt-8">
            <a href="tel:0612345678" className="inline-flex items-center space-x-2 text-lg font-medium text-green-400 hover:text-green-300 transition-colors">
              <Phone className="w-5 h-5" />
              <span>06 12 34 56 78</span>
            </a>
            <p className="text-sm text-gray-300 mt-2">Devis gratuit par téléphone</p>
          </div>
        </div>
      </div>

      {/* Quick Info Cards */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-full max-w-4xl px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-white/10 backdrop-blur border-white/20 text-white p-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">30€</div>
              <div className="text-sm">À partir de</div>
            </div>
          </Card>
          <Card className="bg-white/10 backdrop-blur border-white/20 text-white p-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">7j/7</div>
              <div className="text-sm">Service disponible</div>
            </div>
          </Card>
          <Card className="bg-white/10 backdrop-blur border-white/20 text-white p-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">100+</div>
              <div className="text-sm">Clients satisfaits</div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}