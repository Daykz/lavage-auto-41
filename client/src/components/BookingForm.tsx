import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Calendar, Clock, Car, MapPin, Phone, Mail, User } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface BookingFormData {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  vehicleType: string;
  services: string[];
  date: string;
  timeSlot: string;
  comment: string;
}

export default function BookingForm() {
  const { toast } = useToast();
  const [formData, setFormData] = useState<BookingFormData>({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
    vehicleType: '',
    services: [],
    date: '',
    timeSlot: '',
    comment: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  const serviceOptions = [
    { id: 'exterior', label: 'Lavage extérieur', basePrice: { citadine: 25, berline: 30, utilitaire: 40 } },
    { id: 'interior', label: 'Lavage intérieur', basePrice: { citadine: 20, berline: 25, utilitaire: 35 } },
    { id: 'complete', label: 'Lavage complet', basePrice: { citadine: 35, berline: 45, utilitaire: 60 } },
    { id: 'premium', label: 'Lavage premium', basePrice: { citadine: 50, berline: 65, utilitaire: 80 } }
  ];

  const handleServiceChange = (serviceId: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      services: checked 
        ? [...prev.services, serviceId]
        : prev.services.filter(id => id !== serviceId)
    }));
  };

  const calculateTotal = () => {
    if (!formData.vehicleType || formData.services.length === 0) return 0;
    
    const vehicleKey = formData.vehicleType.toLowerCase() as keyof typeof serviceOptions[0]['basePrice'];
    return formData.services.reduce((total, serviceId) => {
      const service = serviceOptions.find(s => s.id === serviceId);
      return total + (service?.basePrice[vehicleKey] || 0);
    }, 0);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      console.log('Booking submitted:', formData);
      // TODO: remove mock functionality - implement real API call to submit booking
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast({
        title: "Réservation confirmée !",
        description: "Nous vous contacterons sous 24h pour confirmer votre créneau.",
      });
      
      // Reset form
      setFormData({
        firstName: '',
        lastName: '',
        phone: '',
        email: '',
        address: '',
        city: '',
        postalCode: '',
        vehicleType: '',
        services: [],
        date: '',
        timeSlot: '',
        comment: ''
      });
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Une erreur est survenue. Veuillez réessayer.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Calendar className="w-5 h-5 text-primary" />
          <span>Réservez votre lavage auto</span>
        </CardTitle>
        <p className="text-muted-foreground">
          Remplissez le formulaire ci-dessous. Nous vous contacterons pour confirmer.
        </p>
      </CardHeader>
      
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center space-x-2">
              <User className="w-4 h-4" />
              <span>Informations personnelles</span>
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">Prénom *</Label>
                <Input
                  id="firstName"
                  value={formData.firstName}
                  onChange={(e) => setFormData(prev => ({ ...prev, firstName: e.target.value }))}
                  required
                  data-testid="input-firstname"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Nom *</Label>
                <Input
                  id="lastName"
                  value={formData.lastName}
                  onChange={(e) => setFormData(prev => ({ ...prev, lastName: e.target.value }))}
                  required
                  data-testid="input-lastname"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Téléphone *</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                  placeholder="06 12 34 56 78"
                  required
                  data-testid="input-phone"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  required
                  data-testid="input-email"
                />
              </div>
            </div>
          </div>

          {/* Address Information */}
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center space-x-2">
              <MapPin className="w-4 h-4" />
              <span>Adresse d'intervention</span>
            </h3>
            
            <div className="space-y-2">
              <Label htmlFor="address">Adresse complète *</Label>
              <Input
                id="address"
                value={formData.address}
                onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
                placeholder="123 rue de la Paix"
                required
                data-testid="input-address"
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="city">Ville *</Label>
                <Input
                  id="city"
                  value={formData.city}
                  onChange={(e) => setFormData(prev => ({ ...prev, city: e.target.value }))}
                  placeholder="Blois, Vendôme..."
                  required
                  data-testid="input-city"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="postalCode">Code postal *</Label>
                <Input
                  id="postalCode"
                  value={formData.postalCode}
                  onChange={(e) => setFormData(prev => ({ ...prev, postalCode: e.target.value }))}
                  placeholder="41000"
                  maxLength={5}
                  required
                  data-testid="input-postal"
                />
              </div>
            </div>
          </div>

          {/* Vehicle & Services */}
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center space-x-2">
              <Car className="w-4 h-4" />
              <span>Véhicule et prestations</span>
            </h3>
            
            <div className="space-y-2">
              <Label>Type de véhicule *</Label>
              <Select value={formData.vehicleType} onValueChange={(value) => setFormData(prev => ({ ...prev, vehicleType: value }))}>
                <SelectTrigger data-testid="select-vehicle-type">
                  <SelectValue placeholder="Sélectionnez votre véhicule" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="citadine">Citadine</SelectItem>
                  <SelectItem value="berline">Berline/SUV</SelectItem>
                  <SelectItem value="utilitaire">Utilitaire</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-3">
              <Label>Prestations souhaitées *</Label>
              {serviceOptions.map((service) => (
                <div key={service.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={service.id}
                    checked={formData.services.includes(service.id)}
                    onCheckedChange={(checked) => handleServiceChange(service.id, checked as boolean)}
                    data-testid={`checkbox-service-${service.id}`}
                  />
                  <Label htmlFor={service.id} className="text-sm font-normal cursor-pointer">
                    {service.label}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Date & Time */}
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center space-x-2">
              <Clock className="w-4 h-4" />
              <span>Date et créneau</span>
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date">Date souhaitée *</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                  min={new Date().toISOString().split('T')[0]}
                  required
                  data-testid="input-date"
                />
              </div>
              <div className="space-y-2">
                <Label>Créneau horaire *</Label>
                <Select value={formData.timeSlot} onValueChange={(value) => setFormData(prev => ({ ...prev, timeSlot: value }))}>
                  <SelectTrigger data-testid="select-timeslot">
                    <SelectValue placeholder="Sélectionnez un créneau" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="morning">Matin (8h-12h)</SelectItem>
                    <SelectItem value="afternoon">Après-midi (14h-18h)</SelectItem>
                    <SelectItem value="evening">Fin de journée (18h-20h)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Comment */}
          <div className="space-y-2">
            <Label htmlFor="comment">Commentaire (optionnel)</Label>
            <Textarea
              id="comment"
              value={formData.comment}
              onChange={(e) => setFormData(prev => ({ ...prev, comment: e.target.value }))}
              placeholder="Instructions particulières, accès au véhicule..."
              rows={3}
              data-testid="textarea-comment"
            />
          </div>

          {/* Total & Submit */}
          {calculateTotal() > 0 && (
            <div className="bg-muted/50 p-4 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="font-medium">Total estimé:</span>
                <span className="text-2xl font-bold text-primary" data-testid="text-total">
                  {calculateTotal()}€
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Prix indicatif • Paiement après prestation
              </p>
            </div>
          )}

          <Button 
            type="submit" 
            className="w-full" 
            disabled={isSubmitting || formData.services.length === 0 || !formData.vehicleType}
            data-testid="button-submit-booking"
          >
            {isSubmitting ? "Envoi en cours..." : "Confirmer ma réservation"}
          </Button>
          
          <p className="text-xs text-muted-foreground text-center">
            En soumettant ce formulaire, vous acceptez nos conditions générales de vente.
          </p>
        </form>
      </CardContent>
    </Card>
  );
}