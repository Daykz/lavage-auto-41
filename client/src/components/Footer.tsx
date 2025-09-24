import { Link } from 'wouter';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Phone, Mail, Clock, Star } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-muted/30 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold">L</span>
              </div>
              <span className="font-bold text-lg">Lavage Auto 41</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Service professionnel de lavage automobile à domicile dans le Loir-et-Cher. 
              Redonnez de l'éclat à votre véhicule sans vous déplacer.
            </p>
            <div className="flex items-center space-x-2">
              <Star className="w-4 h-4 text-yellow-500" />
              <Star className="w-4 h-4 text-yellow-500" />
              <Star className="w-4 h-4 text-yellow-500" />
              <Star className="w-4 h-4 text-yellow-500" />
              <Star className="w-4 h-4 text-yellow-500" />
              <span className="text-sm text-muted-foreground ml-2">5/5 (100+ avis)</span>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="font-semibold">Nos Services</h3>
            <div className="space-y-2 text-sm">
              <div className="text-muted-foreground hover:text-foreground cursor-pointer">
                Lavage extérieur
              </div>
              <div className="text-muted-foreground hover:text-foreground cursor-pointer">
                Lavage intérieur
              </div>
              <div className="text-muted-foreground hover:text-foreground cursor-pointer">
                Lavage complet
              </div>
              <div className="text-muted-foreground hover:text-foreground cursor-pointer">
                Lavage premium
              </div>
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
                  Loir-et-Cher (41)
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-primary" />
                <span className="text-muted-foreground">
                  8h - 20h, 7j/7
                </span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-4">
            <h3 className="font-semibold">Réservation</h3>
            <Card className="p-4 bg-primary/5 border-primary/20">
              <div className="text-center space-y-3">
                <div className="text-2xl font-bold text-primary">Dès 25€</div>
                <p className="text-xs text-muted-foreground">
                  Devis gratuit par téléphone
                </p>
                <Link href="/reservation">
                  <Button size="sm" className="w-full" data-testid="button-footer-reservation">
                    Réserver maintenant
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-muted-foreground">
              © 2024 Lavage Auto 41. Tous droits réservés.
            </div>
            <div className="flex space-x-6 text-sm">
              <Link href="/mentions-legales" className="text-muted-foreground hover:text-foreground">
                Mentions légales
              </Link>
              <Link href="/cgv" className="text-muted-foreground hover:text-foreground">
                CGV
              </Link>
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