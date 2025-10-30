import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Phone, MapPin, Clock } from 'lucide-react';
import { FaFacebook, FaInstagram, FaTiktok, FaSnapchatGhost } from 'react-icons/fa';
import heroImage from '@assets/stock_images/bg-soshomeclean.jpeg';

export default function HeroSection() {
  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex items-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Intérieur propre après nettoyage professionnel à domicile"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      </div>

      {/* Main Content - Centered */}
      <div className="relative z-30 container mx-auto px-4 sm:px-6 py-8 sm:py-16">
        <div className="max-w-3xl mx-auto text-center text-white">
          {/* Social Networks */}
          <div className="flex items-center justify-center gap-3 mb-6 sm:mb-0 sm:absolute sm:top-6 sm:right-6">
            <a
              href="https://www.facebook.com/profile.php?id=61572095264059"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center hover:bg-white/20 hover:scale-110 transition-all duration-300 group relative"
              aria-label="Facebook"
            >
              <FaFacebook className="w-6 h-6 text-[#1877F2] group-hover:text-white transition-colors" />
              <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-accent text-white text-xs font-medium px-4 py-2 rounded-full shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-200 pointer-events-none">
                soscarclean soscarclean
              </span>
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center hover:bg-white/20 hover:scale-110 transition-all duration-300 group relative"
              aria-label="Instagram"
            >
              <FaInstagram className="w-6 h-6 text-[#E1306C] group-hover:text-white transition-colors" />
              <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-accent text-white text-xs font-medium px-4 py-2 rounded-full shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-200 pointer-events-none">
                @soscarclean
              </span>
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center hover:bg-white/20 hover:scale-110 transition-all duration-300 group relative"
              aria-label="TikTok"
            >
              <FaTiktok className="w-6 h-6 text-black group-hover:text-white transition-colors" />
              <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-accent text-white text-xs font-medium px-4 py-2 rounded-full shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-200 pointer-events-none">
                @soscarclean
              </span>
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center hover:bg-white/20 hover:scale-110 transition-all duration-300 group relative"
              aria-label="Snapchat"
            >
              <FaSnapchatGhost className="w-6 h-6 text-[#FFFC00] group-hover:text-white transition-colors" />
              <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-accent text-white text-xs font-medium px-4 py-2 rounded-full shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-200 pointer-events-none">
                @sos_carclean41
              </span>
            </a>
          </div>

          {/* Title */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold leading-none tracking-tight mb-6 sm:mb-8">
            SOS Home Clean
          </h1>

          {/* Slogan */}
          <p className="text-xl sm:text-2xl md:text-3xl font-medium bg-gradient-to-r from-accent via-sky-300 to-accent bg-clip-text text-transparent mb-6 sm:mb-8">
            Nettoyage professionnel à domicile et en entreprise
          </p>

          {/* Service Description */}
          <p className="text-lg sm:text-xl text-white/90 font-light mb-4 sm:mb-6 max-w-2xl mx-auto">
            Votre spécialiste du nettoyage à domicile et en entreprise dans le Loir-et-Cher
          </p>

          {/* Water & Electricity Info */}
          <div className="flex items-center justify-center space-x-2 text-white/80 text-sm sm:text-base mb-8 sm:mb-10">
            <span className="text-lg">💧</span>
            <span>Eau & électricité nécessaire</span>
            <span className="text-lg">⚡</span>
          </div>

          {/* Phone Number */}
          <a
            href="tel:0612345678"
            className="inline-flex items-center space-x-3 text-xl sm:text-2xl font-bold text-white hover:text-accent transition-colors group mb-6 sm:mb-8"
          >
            <div className="w-12 h-12 bg-accent/20 backdrop-blur-md border border-accent/30 rounded-full flex items-center justify-center group-hover:bg-accent/30 transition-all">
              <Phone className="w-6 h-6 text-accent" />
            </div>
            <span>06 12 34 56 78</span>
          </a>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8 sm:mb-12">
            <Link href="/contact" className="w-full sm:w-auto">
              <Button
                size="lg"
                className="text-lg px-10 py-6 bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity font-semibold shadow-2xl w-full"
                data-testid="button-hero-contact"
              >
                Nous contacter
              </Button>
            </Link>
            <Link href="/tarifs" className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-10 py-6 bg-white/10 backdrop-blur-md border-white/30 hover:bg-white/20 text-white font-semibold w-full shadow-xl"
                data-testid="button-hero-tarifs"
              >
                Voir les tarifs
              </Button>
            </Link>
          </div>

          {/* Bottom Bar - Info */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-6 sm:px-8 py-4 sm:py-5">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-6 text-white">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-white/80">à partir de</span>
                <span className="text-2xl font-bold text-accent">50€</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-accent" />
                <span className="font-medium">7j/7, 8h-19h</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-accent" />
                <span className="font-medium">Saint-Aignan-sur-Cher</span>
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}