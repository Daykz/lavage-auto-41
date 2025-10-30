import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { File } from 'lucide-react';

export default function CGV() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Page Header */}
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold mb-4">Conditions Générales de Vente</h1>
              <p className="text-muted-foreground text-lg">
                Conditions applicables aux prestations de lavage automobile à domicile
              </p>
            </div>

            <div className="space-y-8">
              {/* Article 1 */}
              <Card>
                <CardHeader>
                  <CardTitle>Article 1 - Objet</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Les présentes conditions générales de vente (CGV) régissent les relations 
                    contractuelles entre Lavage Auto 41 et ses clients pour les prestations 
                    de lavage automobile à domicile dans le département du Loir-et-Cher.
                  </p>
                </CardContent>
              </Card>

              {/* Article 2 */}
              <Card>
                <CardHeader>
                  <CardTitle>Article 2 - Prestations proposées</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-muted-foreground">Nos prestations comprennent :</p>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                    <li>Lavage extérieur (carrosserie, jantes, vitres)</li>
                    <li>Lavage intérieur (aspiration, nettoyage surfaces)</li>
                    <li>Lavage complet (extérieur + intérieur)</li>
                    <li>Lavage premium (complet + polish/cire)</li>
                    <li>Services complémentaires sur demande</li>
                  </ul>
                  <p className="text-muted-foreground">
                    Toutes les prestations sont réalisées à l'adresse indiquée par le client 
                    dans le département du Loir-et-Cher (41).
                  </p>
                </CardContent>
              </Card>

              {/* Article 3 */}
              <Card>
                <CardHeader>
                  <CardTitle>Article 3 - Commande et réservation</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-muted-foreground">
                    La commande peut être passée par téléphone (06 12 34 56 78) ou via notre 
                    formulaire en ligne. Elle devient ferme après confirmation téléphonique 
                    de notre part sous 24h.
                  </p>
                  <p className="text-muted-foreground">
                    Le client s'engage à fournir des informations exactes concernant :
                  </p>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                    <li>L'adresse d'intervention et les conditions d'accès</li>
                    <li>Le type de véhicule et son état général</li>
                    <li>Les prestations souhaitées</li>
                    <li>Ses coordonnées complètes</li>
                  </ul>
                </CardContent>
              </Card>

              {/* Article 4 */}
              <Card>
                <CardHeader>
                  <CardTitle>Article 4 - Tarifs et paiement</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-muted-foreground">
                    Les tarifs en vigueur sont ceux affichés sur notre site web au moment 
                    de la commande. Ils incluent le déplacement dans le Loir-et-Cher.
                  </p>
                  <p className="text-muted-foreground">
                    Des suppléments peuvent s'appliquer en cas de :
                  </p>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                    <li>Véhicule exceptionnellement sale : +10€ à +20€</li>
                    <li>Conditions d'accès difficiles : sur devis</li>
                    <li>Intervention en urgence : +15€</li>
                  </ul>
                  <p className="text-muted-foreground">
                    Le paiement s'effectue uniquement après prestation, par espèces, 
                    chèque, virement bancaire ou CB sans contact.
                  </p>
                </CardContent>
              </Card>

              {/* Article 5 */}
              <Card>
                <CardHeader>
                  <CardTitle>Article 5 - Exécution du service</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-muted-foreground">
                    Le client doit être présent ou représenté lors de l'intervention. 
                    Il doit fournir l'accès au véhicule et aux branchements électriques 
                    si nécessaire.
                  </p>
                  <p className="text-muted-foreground">
                    Le client doit retirer tous objets de valeur du véhicule avant 
                    l'intervention. Lavage Auto 41 décline toute responsabilité en 
                    cas de vol ou détérioration d'objets laissés dans le véhicule.
                  </p>
                  <p className="text-muted-foreground">
                    En cas d'impossibilité d'accès (portail fermé, absence client, etc.), 
                    des frais de déplacement de 25€ pourront être facturés.
                  </p>
                </CardContent>
              </Card>

              {/* Article 6 */}
              <Card>
                <CardHeader>
                  <CardTitle>Article 6 - Annulation et report</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-muted-foreground">
                    Le client peut annuler ou reporter son rendez-vous gratuitement 
                    jusqu'à 2h avant l'heure prévue d'intervention.
                  </p>
                  <p className="text-muted-foreground">
                    En cas d'annulation tardive ou d'absence du client, des frais 
                    de déplacement de 25€ pourront être facturés.
                  </p>
                  <p className="text-muted-foreground">
                    Lavage Auto 41 se réserve le droit d'annuler une intervention 
                    en cas de conditions météorologiques défavorables (gel, pluie forte).
                  </p>
                </CardContent>
              </Card>

              {/* Article 7 */}
              <Card>
                <CardHeader>
                  <CardTitle>Article 7 - Garanties et responsabilités</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-muted-foreground">
                    Lavage Auto 41 s'engage à réaliser les prestations avec le matériel 
                    professionnel approprié et dans les règles de l'art.
                  </p>
                  <p className="text-muted-foreground">
                    Notre responsabilité est couverte par une assurance responsabilité 
                    civile professionnelle. Elle est limitée aux dommages directs causés 
                    lors de l'exécution de la prestation.
                  </p>
                  <p className="text-muted-foreground">
                    Nous déclinons toute responsabilité en cas de :
                  </p>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                    <li>Dommages préexistants non signalés</li>
                    <li>Véhicule présentant des défauts de carrosserie/peinture</li>
                    <li>Éléments fragiles non signalés (autocollants, chromes défaillants)</li>
                  </ul>
                </CardContent>
              </Card>

              {/* Article 8 */}
              <Card>
                <CardHeader>
                  <CardTitle>Article 8 - Satisfaction client</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    En cas de non-conformité de la prestation, le client dispose de 24h 
                    pour nous en faire part. Nous nous engageons à corriger gratuitement 
                    tout défaut constaté ou à rembourser la prestation.
                  </p>
                </CardContent>
              </Card>

              {/* Article 9 */}
              <Card>
                <CardHeader>
                  <CardTitle>Article 9 - Données personnelles</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Les données personnelles collectées sont utilisées uniquement pour 
                    l'exécution du service. Elles sont conservées 3 ans maximum puis 
                    supprimées. Le client dispose d'un droit d'accès, de rectification 
                    et d'effacement en contactant contact@lavageauto41.fr
                  </p>
                </CardContent>
              </Card>

              {/* Article 10 */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <File className="w-5 h-5 text-primary" />
                    <span>Article 10 - Droit applicable et litiges</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Les présentes CGV sont soumises au droit français. Tout litige sera 
                    soumis aux tribunaux compétents de Blois, après recherche amiable 
                    d'une solution.
                  </p>
                  <p className="text-muted-foreground mt-3">
                    En cas de litige, le client peut également recourir à la médiation 
                    de la consommation via la plateforme : 
                    <a href="https://www.economie.gouv.fr/mediation-conso" className="text-primary hover:underline ml-1">
                      mediation-conso.fr
                    </a>
                  </p>
                </CardContent>
              </Card>

              <div className="text-center text-sm text-muted-foreground">
                <p>
                  Conditions générales en vigueur au 1er décembre 2024<br/>
                  Lavage Auto 41 - SIRET : 123 456 789 00012
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}