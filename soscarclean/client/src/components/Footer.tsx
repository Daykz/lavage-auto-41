import { Link } from 'wouter';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Phone, Mail, Clock, Star, QrCode } from 'lucide-react';
import CalendlyButton from '@/components/CalendlyButton';
import logo from '@assets/stock_images/scc-logo5.svg';

export default function Footer() {
  return (
    <footer className="bg-muted/30 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center">
              <img src={logo} alt="S.O.S Car Clean Logo" className="h-16 w-auto object-contain" />
            </div>
            <p className="text-sm text-muted-foreground">
              Que ce soit chez vous, au travail ou sur un parking, S.O.S Car Clean vient à vous.
              Service professionnel de lavage et nettoyage automobile à domicile.
              Basé à Saint-Aignan-sur-Cher, nous intervenons dans tout le Loir-et-Cher (41).
            </p>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="font-semibold">Nos Services</h3>
            <div className="space-y-2 text-sm">
              <Link href="/tarifs#tarifs-vehicules" className="block text-muted-foreground hover:text-foreground">
                Formule Express
              </Link>
              <Link href="/tarifs#tarifs-vehicules" className="block text-muted-foreground hover:text-foreground">
                Intérieur Complet
              </Link>
              <Link href="/tarifs#tarifs-vehicules" className="block text-muted-foreground hover:text-foreground">
                Intérieur/Extérieur Complet
              </Link>
            </div>
          </div>

          {/* Service Area */}
          <div className="space-y-4">
            <h3 className="font-semibold">Zone d'intervention</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>✓ Saint-Aignan-sur-Cher</p>
              <p>✓ Noyers, Contres, Thésée</p>
              <p>✓ Blois, Romorantin</p>
              <p>✓ Montrichard, Selles-sur-Cher</p>
              <Link href="/tarifs#frais-deplacement" className="text-primary hover:underline block mt-2">
                Voir toutes les villes →
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold">Contact</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-primary" />
                <a href="tel:0612345678" className="text-muted-foreground hover:text-foreground">
                  06 12 34 56 78
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-primary" />
                <a href="mailto:contact@lavageauto41.fr" className="text-muted-foreground hover:text-foreground">
                  contact@lavageauto41.fr
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="text-muted-foreground">
                  Saint-Aignan-sur-Cher (41)
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-primary" />
                <span className="text-muted-foreground">
                  8h - 19h, 7j/7
                </span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-4">
            <h3 className="font-semibold">Réservation</h3>
            <Card className="p-4 bg-primary/5 border-primary/20">
              <div className="text-center space-y-3">
                <div className="text-2xl font-bold text-primary">Dès 30€</div>
                <CalendlyButton
                  text="Réserver maintenant"
                  size="sm"
                  className="w-full"
                  data-testid="button-footer-reservation"
                />
              </div>
            </Card>

            {/* QR Code Section - À réactiver plus tard avec un vrai QR code */}
            {/* <Card className="p-4 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
              <div className="text-center space-y-2">
                <div className="flex items-center justify-center">
                  <div className="w-24 h-24 bg-white rounded-lg flex items-center justify-center border-2 border-primary/20">
                    <QrCode className="w-16 h-16 text-primary" />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  Scannez pour voir notre vidéo de lavage automobile
                </p>
              </div>
            </Card> */}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-muted-foreground">
              © 2024 S.O.S Car Clean. Tous droits réservés.
            </div>
            <div className="flex space-x-6 text-sm">
              <Link href="/contact" className="text-muted-foreground hover:text-foreground">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}