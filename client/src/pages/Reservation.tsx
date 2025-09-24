import Header from '@/components/Header';
import BookingForm from '@/components/BookingForm';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Phone, Clock, MapPin, CheckCircle } from 'lucide-react';

export default function Reservation() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Page Header */}
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold mb-4">Réservez votre lavage auto</h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Remplissez le formulaire ci-dessous pour réserver votre créneau. 
                Nous vous contacterons sous 24h pour confirmer votre rendez-vous.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Booking Form - Takes 2/3 width */}
              <div className="lg:col-span-2">
                <BookingForm />
              </div>

              {/* Info Sidebar - Takes 1/3 width */}
              <div className="space-y-6">
                {/* Contact Info */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Contact</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Phone className="w-5 h-5 text-primary" />
                      <div>
                        <div className="font-medium">06 12 34 56 78</div>
                        <div className="text-sm text-muted-foreground">Devis gratuit</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Clock className="w-5 h-5 text-primary" />
                      <div>
                        <div className="font-medium">8h - 20h</div>
                        <div className="text-sm text-muted-foreground">7 jours / 7</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <MapPin className="w-5 h-5 text-primary" />
                      <div>
                        <div className="font-medium">Loir-et-Cher (41)</div>
                        <div className="text-sm text-muted-foreground">Tous secteurs</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Process Steps */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Comment ça marche ?</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm flex items-center justify-center font-medium flex-shrink-0">
                        1
                      </div>
                      <div>
                        <div className="font-medium text-sm">Réservation</div>
                        <div className="text-xs text-muted-foreground">Remplissez le formulaire</div>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm flex items-center justify-center font-medium flex-shrink-0">
                        2
                      </div>
                      <div>
                        <div className="font-medium text-sm">Confirmation</div>
                        <div className="text-xs text-muted-foreground">Nous vous rappelons sous 24h</div>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm flex items-center justify-center font-medium flex-shrink-0">
                        3
                      </div>
                      <div>
                        <div className="font-medium text-sm">Intervention</div>
                        <div className="text-xs text-muted-foreground">Nous venons chez vous</div>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm flex items-center justify-center font-medium flex-shrink-0">
                        4
                      </div>
                      <div>
                        <div className="font-medium text-sm">Paiement</div>
                        <div className="text-xs text-muted-foreground">Après prestation</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Guarantees */}
                <Card className="bg-green-50 border-green-200">
                  <CardHeader>
                    <CardTitle className="text-lg text-green-800">Nos Garanties</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-sm text-green-800">Devis gratuit</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-sm text-green-800">Matériel professionnel</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-sm text-green-800">Satisfaction garantie</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-sm text-green-800">Paiement après service</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}