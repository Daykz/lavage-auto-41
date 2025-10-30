import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Scale, FileText, Shield } from 'lucide-react';

export default function Legal() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Page Header */}
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold mb-4">Mentions Légales</h1>
              <p className="text-muted-foreground text-lg">
                Informations légales concernant notre service de lavage automobile
              </p>
            </div>

            <div className="space-y-8">
              {/* Company Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <FileText className="w-5 h-5 text-primary" />
                    <span>Informations sur l'entreprise</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">Raison sociale</h3>
                    <p className="text-muted-foreground">Lavage Auto 41 - Auto-entrepreneur</p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-2">Siège social</h3>
                    <p className="text-muted-foreground">
                      123 Avenue de la République<br/>
                      41000 Blois, France
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h3 className="font-semibold mb-2">SIRET</h3>
                      <p className="text-muted-foreground">123 456 789 00012</p>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Code APE</h3>
                      <p className="text-muted-foreground">4520A</p>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-2">Contact</h3>
                    <p className="text-muted-foreground">
                      Téléphone : 06 12 34 56 78<br/>
                      Email : contact@lavageauto41.fr
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Hosting */}
              <Card>
                <CardHeader>
                  <CardTitle>Hébergement du site</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Ce site est hébergé par Replit Inc.<br/>
                    767 Bryant St, San Francisco, CA 94107, États-Unis
                  </p>
                </CardContent>
              </Card>

              {/* RGPD */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Shield className="w-5 h-5 text-primary" />
                    <span>Protection des données personnelles</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">Collecte des données</h3>
                    <p className="text-muted-foreground">
                      Les données personnelles collectées via notre formulaire de réservation 
                      (nom, téléphone, email, adresse) sont utilisées uniquement dans le cadre 
                      de la prestation de service demandée.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-2">Durée de conservation</h3>
                    <p className="text-muted-foreground">
                      Vos données sont conservées pendant 3 ans maximum après votre dernière 
                      prestation, puis supprimées de nos systèmes.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-2">Vos droits</h3>
                    <p className="text-muted-foreground">
                      Conformément au RGPD, vous disposez d'un droit d'accès, de rectification, 
                      d'effacement et de portabilité de vos données personnelles. Pour exercer 
                      ces droits, contactez-nous à contact@lavageauto41.fr
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Cookies */}
              <Card>
                <CardHeader>
                  <CardTitle>Cookies</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Ce site utilise uniquement des cookies techniques nécessaires à son 
                    fonctionnement. Aucun cookie de traçage ou publicitaire n'est utilisé.
                  </p>
                </CardContent>
              </Card>

              {/* Liability */}
              <Card>
                <CardHeader>
                  <CardTitle>Responsabilité</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">Assurance</h3>
                    <p className="text-muted-foreground">
                      Notre activité est couverte par une assurance responsabilité civile 
                      professionnelle auprès de AXA Assurances (Police n° 123456789).
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-2">Limitation de responsabilité</h3>
                    <p className="text-muted-foreground">
                      Notre responsabilité est limitée aux dommages directs causés par nos 
                      prestations. Nous déclinons toute responsabilité en cas de dommages 
                      préexistants non signalés ou de vol d'objets laissés dans le véhicule.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Applicable Law */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Scale className="w-5 h-5 text-primary" />
                    <span>Droit applicable</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Les présentes mentions légales sont soumises au droit français. 
                    En cas de litige, les tribunaux de Blois seront seuls compétents.
                  </p>
                </CardContent>
              </Card>

              <div className="text-center text-sm text-muted-foreground">
                <p>Dernière mise à jour : Décembre 2024</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}