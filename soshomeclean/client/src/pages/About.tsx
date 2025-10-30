import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Heart, Target, Shield, Leaf, Users, Award, TrendingUp, Clock, Smile, Phone } from 'lucide-react';
import { Link } from 'wouter';

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-primary via-primary/95 to-accent text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4 bg-white/20 text-white border-0">Notre Histoire</Badge>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6">Pourquoi S.O.S Home Clean ?</h1>
            <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto">
              Une passion pour le détail, un engagement pour l'excellence, et un service qui vient à vous, à domicile comme au travail.
            </p>
          </div>
        </div>
      </section>

      {/* Notre Histoire */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Notre Histoire
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    S.O.S Home Clean est né d'une passion pour le nettoyage et d'un constat simple : avoir un intérieur propre et sain ne devrait pas être une corvée.
                  </p>
                  <p>
                    Basés à Saint-Aignan-sur-Cher, nous avons décidé de révolutionner le nettoyage à domicile en apportant un service professionnel directement chez nos clients, dans tout le Loir-et-Cher.
                  </p>
                  <p>
                    Chaque logement, bureau ou espace que nous nettoyons est traité avec le même soin que si c'était le nôtre. Notre équipe utilise exclusivement du matériel professionnel et des produits écologiques pour un résultat impeccable.
                  </p>
                </div>
              </div>
              <div>
                <Card className="service-card-clean">
                  <CardContent className="p-8">
                    <div className="space-y-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 icon-clean-gradient rounded-full flex items-center justify-center">
                          <Heart className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold">Passion</h3>
                          <p className="text-sm text-muted-foreground">Pour le nettoyage et le détail</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 icon-clean-gradient rounded-full flex items-center justify-center">
                          <Users className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold">Proximité</h3>
                          <p className="text-sm text-muted-foreground">Service à domicile 7j/7</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 icon-clean-gradient rounded-full flex items-center justify-center">
                          <Award className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold">Excellence</h3>
                          <p className="text-sm text-muted-foreground">Satisfaction garantie</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* Notre Mission */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Target className="w-16 h-16 mx-auto mb-6 text-primary" />
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Notre Mission</h2>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              Rendre le nettoyage à domicile accessible, écologique et sans contrainte.
              Nous croyons que chaque espace mérite un entretien professionnel,
              et que nos clients méritent de gagner du temps sans compromis sur la qualité.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <Card className="text-center service-card-clean">
                <CardContent className="p-6">
                  <div className="text-4xl font-bold text-primary mb-2">100%</div>
                  <p className="text-sm text-muted-foreground">Mobile</p>
                </CardContent>
              </Card>
              <Card className="text-center service-card-clean">
                <CardContent className="p-6">
                  <div className="text-4xl font-bold text-primary mb-2">7j/7</div>
                  <p className="text-sm text-muted-foreground">Disponible</p>
                </CardContent>
              </Card>
              <Card className="text-center service-card-clean">
                <CardContent className="p-6">
                  <div className="text-4xl font-bold text-primary mb-2">🌱</div>
                  <p className="text-sm text-muted-foreground">Écologique</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* Votre bien-être */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Heart className="w-16 h-16 mx-auto mb-6 text-primary" />
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Votre bien-être, notre priorité</h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Nous tenons à cœur que vous vous sentiez à l'aise dans votre intérieur.
              Plus qu'un simple nettoyage, nous créons un environnement propre et sain
              où vous vous sentez bien, heureux, et serein au quotidien.
            </p>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* Nos Valeurs */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Nos Valeurs
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Ce qui guide notre travail au quotidien
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              <Card className="text-center service-card-clean hover-elevate">
                <CardContent className="p-6">
                  <div className="w-16 h-16 icon-clean-gradient icon-glow rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold mb-2">Qualité</h3>
                  <p className="text-sm text-muted-foreground">
                    Matériel professionnel et produits premium pour un résultat impeccable
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center service-card-clean hover-elevate">
                <CardContent className="p-6">
                  <div className="w-16 h-16 icon-clean-gradient icon-glow rounded-full flex items-center justify-center mx-auto mb-4">
                    <Leaf className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold mb-2">Écologie</h3>
                  <p className="text-sm text-muted-foreground">
                    Produits écologiques et eau osmosée pour respecter l'environnement
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center service-card-clean hover-elevate">
                <CardContent className="p-6">
                  <div className="w-16 h-16 icon-clean-gradient icon-glow rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold mb-2">Satisfaction</h3>
                  <p className="text-sm text-muted-foreground">
                    Votre satisfaction est notre priorité
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center service-card-clean hover-elevate">
                <CardContent className="p-6">
                  <div className="w-16 h-16 icon-clean-gradient icon-glow rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold mb-2">Flexibilité</h3>
                  <p className="text-sm text-muted-foreground">
                    Service 7j/7 de 8h à 19h
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center service-card-clean hover-elevate lg:col-start-2">
                <CardContent className="p-6">
                  <div className="w-16 h-16 icon-clean-gradient icon-glow rounded-full flex items-center justify-center mx-auto mb-4">
                    <Smile className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold mb-2">Bien-être</h3>
                  <p className="text-sm text-muted-foreground">
                    Votre confort et sérénité dans un environnement propre et sain
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary via-primary to-accent text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Rejoignez nos clients satisfaits</h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Faites confiance à S.O.S Home Clean pour un service professionnel, écologique et sans contrainte.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/contact">
              <Button
                size="lg"
                variant="secondary"
                className="text-lg px-8 bg-white text-primary hover:bg-white/90"
                data-testid="button-about-contact"
              >
                Nous contacter
              </Button>
            </Link>
            <a href="tel:0612345678">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 bg-transparent border-white text-white hover:bg-white hover:text-primary"
                data-testid="button-about-phone"
              >
                <Phone className="w-5 h-5 mr-2" />
                06 12 34 56 78
              </Button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
