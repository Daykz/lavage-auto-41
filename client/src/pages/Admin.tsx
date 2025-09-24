import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Eye, Download, Search, Filter, Calendar, Car, MapPin, Phone } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Booking {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  vehicleType: string;
  services: string[];
  date: string;
  timeSlot: string;
  status: 'nouvelle' | 'confirmee' | 'annulee';
  comment?: string;
  createdAt: string;
  total: number;
}

export default function Admin() {
  const { toast } = useToast();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filteredBookings, setFilteredBookings] = useState<Booking[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  // TODO: remove mock data - replace with real API calls
  const mockBookings: Booking[] = [
    {
      id: '1',
      firstName: 'Marie',
      lastName: 'Dupont',
      phone: '06 12 34 56 78',
      email: 'marie.dupont@email.fr',
      address: '123 rue de la Paix',
      city: 'Blois',
      vehicleType: 'berline',
      services: ['complete'],
      date: '2024-12-15',
      timeSlot: 'morning',
      status: 'nouvelle',
      comment: 'Garage fermé, accès par la cour',
      createdAt: '2024-12-10T10:00:00Z',
      total: 45
    },
    {
      id: '2',
      firstName: 'Pierre',
      lastName: 'Martin',
      phone: '06 87 65 43 21',
      email: 'p.martin@email.fr',
      address: '456 avenue des Fleurs',
      city: 'Vendôme',
      vehicleType: 'citadine',
      services: ['exterior', 'interior'],
      date: '2024-12-16',
      timeSlot: 'afternoon',
      status: 'confirmee',
      createdAt: '2024-12-09T14:30:00Z',
      total: 45
    },
    {
      id: '3',
      firstName: 'Sarah',
      lastName: 'Leblanc',
      phone: '06 11 22 33 44',
      email: 'sarah.leblanc@email.fr',
      address: '789 boulevard Victor Hugo',
      city: 'Romorantin',
      vehicleType: 'utilitaire',
      services: ['premium'],
      date: '2024-12-14',
      timeSlot: 'morning',
      status: 'annulee',
      comment: 'Client a annulé, reprogrammer plus tard',
      createdAt: '2024-12-08T09:15:00Z',
      total: 80
    }
  ];

  useEffect(() => {
    if (isAuthenticated) {
      // TODO: remove mock functionality - replace with real API call
      setBookings(mockBookings);
      setFilteredBookings(mockBookings);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    let filtered = bookings;

    if (statusFilter !== 'all') {
      filtered = filtered.filter(booking => booking.status === statusFilter);
    }

    if (searchQuery) {
      filtered = filtered.filter(booking => 
        booking.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        booking.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        booking.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
        booking.phone.includes(searchQuery)
      );
    }

    setFilteredBookings(filtered);
  }, [bookings, statusFilter, searchQuery]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: remove mock functionality - implement real authentication
    if (password === 'admin123') {
      setIsAuthenticated(true);
      toast({
        title: "Connexion réussie",
        description: "Bienvenue dans l'espace admin.",
      });
    } else {
      toast({
        title: "Erreur de connexion",
        description: "Mot de passe incorrect.",
        variant: "destructive"
      });
    }
  };

  const updateBookingStatus = (bookingId: string, newStatus: Booking['status']) => {
    console.log(`Updating booking ${bookingId} to status ${newStatus}`);
    // TODO: remove mock functionality - implement real API call
    
    setBookings(prev => prev.map(booking => 
      booking.id === bookingId ? { ...booking, status: newStatus } : booking
    ));
    
    toast({
      title: "Statut mis à jour",
      description: `Réservation marquée comme ${newStatus}.`,
    });
  };

  const exportToCSV = () => {
    console.log('Exporting bookings to CSV');
    // TODO: remove mock functionality - implement real CSV export
    
    const csvContent = [
      ['ID', 'Nom', 'Téléphone', 'Email', 'Ville', 'Véhicule', 'Services', 'Date', 'Créneau', 'Statut', 'Total'].join(','),
      ...filteredBookings.map(booking => [
        booking.id,
        `${booking.firstName} ${booking.lastName}`,
        booking.phone,
        booking.email,
        booking.city,
        booking.vehicleType,
        booking.services.join(';'),
        booking.date,
        booking.timeSlot,
        booking.status,
        `${booking.total}€`
      ].join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'reservations.csv';
    a.click();
    
    toast({
      title: "Export terminé",
      description: "Le fichier CSV a été téléchargé.",
    });
  };

  const getStatusBadge = (status: Booking['status']) => {
    const statusConfig = {
      nouvelle: { variant: 'default' as const, label: 'Nouvelle' },
      confirmee: { variant: 'secondary' as const, label: 'Confirmée' },
      annulee: { variant: 'destructive' as const, label: 'Annulée' }
    };
    
    const config = statusConfig[status];
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const getServiceLabel = (serviceId: string) => {
    const services: Record<string, string> = {
      exterior: 'Extérieur',
      interior: 'Intérieur',
      complete: 'Complet',
      premium: 'Premium'
    };
    return services[serviceId] || serviceId;
  };

  const getTimeSlotLabel = (slot: string) => {
    const slots: Record<string, string> = {
      morning: 'Matin (8h-12h)',
      afternoon: 'Après-midi (14h-18h)',
      evening: 'Fin de journée (18h-20h)'
    };
    return slots[slot] || slot;
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-center">Administration</CardTitle>
            <p className="text-center text-muted-foreground">
              Connectez-vous pour accéder à l'espace admin
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="password">Mot de passe</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  data-testid="input-admin-password"
                />
              </div>
              <Button type="submit" className="w-full" data-testid="button-admin-login">
                Se connecter
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Administration</h1>
            <p className="text-muted-foreground">Gestion des réservations</p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" onClick={exportToCSV} data-testid="button-export-csv">
              <Download className="w-4 h-4 mr-2" />
              Export CSV
            </Button>
            <Button variant="outline" onClick={() => setIsAuthenticated(false)}>
              Déconnexion
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total</p>
                  <p className="text-2xl font-bold">{bookings.length}</p>
                </div>
                <Calendar className="w-8 h-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Nouvelles</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {bookings.filter(b => b.status === 'nouvelle').length}
                  </p>
                </div>
                <Eye className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Confirmées</p>
                  <p className="text-2xl font-bold text-green-600">
                    {bookings.filter(b => b.status === 'confirmee').length}
                  </p>
                </div>
                <Car className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Annulées</p>
                  <p className="text-2xl font-bold text-red-600">
                    {bookings.filter(b => b.status === 'annulee').length}
                  </p>
                </div>
                <Filter className="w-8 h-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="search">Rechercher</Label>
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
                  <Input
                    id="search"
                    placeholder="Nom, téléphone, ville..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                    data-testid="input-admin-search"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>Statut</Label>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger data-testid="select-admin-status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous les statuts</SelectItem>
                    <SelectItem value="nouvelle">Nouvelles</SelectItem>
                    <SelectItem value="confirmee">Confirmées</SelectItem>
                    <SelectItem value="annulee">Annulées</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex items-end">
                <Button variant="outline" className="w-full">
                  Réinitialiser
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Bookings Table */}
        <Card>
          <CardHeader>
            <CardTitle>
              Réservations ({filteredBookings.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredBookings.map((booking) => (
                <Card key={booking.id} className="hover-elevate">
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      {/* Client Info */}
                      <div>
                        <div className="font-semibold">
                          {booking.firstName} {booking.lastName}
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <Phone className="w-3 h-3" />
                          <span>{booking.phone}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <MapPin className="w-3 h-3" />
                          <span>{booking.city}</span>
                        </div>
                      </div>
                      
                      {/* Service Info */}
                      <div>
                        <div className="font-medium text-sm">
                          {booking.vehicleType} • {booking.services.map(getServiceLabel).join(', ')}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {booking.date} • {getTimeSlotLabel(booking.timeSlot)}
                        </div>
                        <div className="font-semibold text-primary">
                          {booking.total}€
                        </div>
                      </div>
                      
                      {/* Status */}
                      <div>
                        {getStatusBadge(booking.status)}
                        <div className="text-xs text-muted-foreground mt-1">
                          ID: {booking.id}
                        </div>
                      </div>
                      
                      {/* Actions */}
                      <div className="flex flex-col space-y-2">
                        <Select
                          value={booking.status}
                          onValueChange={(value) => updateBookingStatus(booking.id, value as Booking['status'])}
                        >
                          <SelectTrigger className="w-full" data-testid={`select-booking-status-${booking.id}`}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="nouvelle">Nouvelle</SelectItem>
                            <SelectItem value="confirmee">Confirmée</SelectItem>
                            <SelectItem value="annulee">Annulée</SelectItem>
                          </SelectContent>
                        </Select>
                        
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedBooking(booking)}
                          data-testid={`button-view-booking-${booking.id}`}
                        >
                          <Eye className="w-3 h-3 mr-1" />
                          Détails
                        </Button>
                      </div>
                    </div>
                    
                    {booking.comment && (
                      <div className="mt-3 p-3 bg-muted/50 rounded-md">
                        <p className="text-sm">
                          <span className="font-medium">Commentaire:</span> {booking.comment}
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
              
              {filteredBookings.length === 0 && (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">
                    Aucune réservation trouvée avec ces filtres.
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Booking Details Modal */}
        {selectedBooking && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <Card className="w-full max-w-2xl max-h-[80vh] overflow-y-auto">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Détails de la réservation</CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedBooking(null)}
                  data-testid="button-close-booking-details"
                >
                  ✕
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-2">Informations client</h4>
                    <div className="space-y-1 text-sm">
                      <p><strong>Nom:</strong> {selectedBooking.firstName} {selectedBooking.lastName}</p>
                      <p><strong>Téléphone:</strong> {selectedBooking.phone}</p>
                      <p><strong>Email:</strong> {selectedBooking.email}</p>
                      <p><strong>Adresse:</strong> {selectedBooking.address}, {selectedBooking.city}</p>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2">Prestation</h4>
                    <div className="space-y-1 text-sm">
                      <p><strong>Véhicule:</strong> {selectedBooking.vehicleType}</p>
                      <p><strong>Services:</strong> {selectedBooking.services.map(getServiceLabel).join(', ')}</p>
                      <p><strong>Date:</strong> {selectedBooking.date}</p>
                      <p><strong>Créneau:</strong> {getTimeSlotLabel(selectedBooking.timeSlot)}</p>
                      <p><strong>Total:</strong> {selectedBooking.total}€</p>
                    </div>
                  </div>
                </div>
                
                {selectedBooking.comment && (
                  <div>
                    <h4 className="font-semibold mb-2">Commentaire</h4>
                    <p className="text-sm p-3 bg-muted/50 rounded-md">
                      {selectedBooking.comment}
                    </p>
                  </div>
                )}
                
                <div>
                  <h4 className="font-semibold mb-2">Statut</h4>
                  <div className="flex items-center space-x-2">
                    {getStatusBadge(selectedBooking.status)}
                    <span className="text-sm text-muted-foreground">
                      Créée le {new Date(selectedBooking.createdAt).toLocaleDateString('fr-FR')}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}