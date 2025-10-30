import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { FaFacebook, FaTiktok, FaSnapchatGhost, FaInstagram } from 'react-icons/fa';

export default function Contact() {

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Page Header */}
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold mb-4">Contactez-nous</h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Une question ? Un devis ? N'hésitez pas à nous contacter.
                Nous vous répondrons dans les plus brefs délais.
              </p>
            </div>

            {/* Contact Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                {/* Phone */}
                <Card className="hover-elevate">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Phone className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">Téléphone</h3>
                        <a href="tel:0612345678" className="text-lg font-medium text-primary hover:underline">
                          06 12 34 56 78
                        </a>
                        <p className="text-sm text-muted-foreground mt-1">
                          Devis gratuit par téléphone
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Email */}
                <Card className="hover-elevate">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Mail className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">Email</h3>
                        <a href="mailto:contact@lavageauto41.fr" className="text-lg font-medium text-primary hover:underline">
                          contact@lavageauto41.fr
                        </a>
                        <p className="text-sm text-muted-foreground mt-1">
                          Réponse sous 24h
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Location */}
                <Card className="hover-elevate">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <MapPin className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">Notre localisation</h3>
                        <p className="text-lg font-medium">Saint-Aignan-sur-Cher (41)</p>
                        <p className="text-sm text-muted-foreground mt-1">
                          Intervention dans tout le Loir-et-Cher
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Hours */}
                <Card className="hover-elevate">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Clock className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">Horaires</h3>
                        <p className="text-lg font-medium">8h - 19h</p>
                        <p className="text-sm text-muted-foreground mt-1">
                          7j/7
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

            </div>

            {/* Social Media Section */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-center mb-8">Suivez-nous sur les réseaux sociaux</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {/* Facebook */}
                <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-6">
                    <a
                      href="https://www.facebook.com/profile.php?id=61572095264059"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col items-center space-y-4 group"
                    >
                      <div className="w-16 h-16 bg-gradient-to-br from-[#1877F2] to-[#0C63D4] rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                        <FaFacebook className="w-8 h-8 text-white" />
                      </div>
                      <div className="text-center">
                        <h3 className="font-semibold text-sm">Facebook</h3>
                        <p className="text-xs text-muted-foreground mt-1">
                          soscarclean soscarclean
                        </p>
                      </div>
                    </a>
                  </CardContent>
                </Card>

                {/* Instagram */}
                <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-6">
                    <a
                      href="#"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col items-center space-y-4 group"
                    >
                      <div className="w-16 h-16 bg-gradient-to-br from-[#F58529] via-[#DD2A7B] to-[#8134AF] rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                        <FaInstagram className="w-8 h-8 text-white" />
                      </div>
                      <div className="text-center">
                        <h3 className="font-semibold text-sm">Instagram</h3>
                        <p className="text-xs text-muted-foreground mt-1">
                          @soscarclean
                        </p>
                      </div>
                    </a>
                  </CardContent>
                </Card>

                {/* TikTok */}
                <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-6">
                    <a
                      href="#"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col items-center space-y-4 group"
                    >
                      <div className="w-16 h-16 bg-gradient-to-br from-black to-gray-800 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                        <FaTiktok className="w-8 h-8 text-white" />
                      </div>
                      <div className="text-center">
                        <h3 className="font-semibold text-sm">TikTok</h3>
                        <p className="text-xs text-muted-foreground mt-1">
                          @soscarclean
                        </p>
                      </div>
                    </a>
                  </CardContent>
                </Card>

                {/* Snapchat */}
                <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-6">
                    <a
                      href="#"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col items-center space-y-4 group"
                    >
                      <div className="w-16 h-16 bg-gradient-to-br from-[#FFFC00] to-[#FFF700] rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                        <FaSnapchatGhost className="w-8 h-8 text-white" />
                      </div>
                      <div className="text-center">
                        <h3 className="font-semibold text-sm">Snapchat</h3>
                        <p className="text-xs text-muted-foreground mt-1">
                          @sos_carclean41
                        </p>
                      </div>
                    </a>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Quick Contact CTA */}
            <Card className="bg-primary text-primary-foreground">
              <CardContent className="p-8 text-center">
                <h3 className="text-xl font-bold mb-3">Besoin d'un devis rapide ?</h3>
                <p className="text-sm mb-6 opacity-90 max-w-2xl mx-auto">
                  Appelez-nous directement pour obtenir votre devis gratuit en quelques minutes.
                </p>
                <a href="tel:0612345678">
                  <Button
                    variant="secondary"
                    size="lg"
                    className="text-base px-8"
                    data-testid="button-quick-call"
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    Appeler maintenant
                  </Button>
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}