import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertBookingSchema, updateBookingStatusSchema } from "@shared/schema";
import { ZodError, z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Booking routes
  app.post('/api/bookings', async (req, res) => {
    try {
      const bookingData = insertBookingSchema.parse(req.body);
      const booking = await storage.createBooking(bookingData);
      res.status(201).json({ success: true, booking });
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({ 
          success: false, 
          error: 'Validation error', 
          details: error.errors 
        });
      } else {
        console.error('Error creating booking:', error);
        res.status(500).json({ 
          success: false, 
          error: 'Internal server error' 
        });
      }
    }
  });

  app.get('/api/bookings', async (req, res) => {
    try {
      const querySchema = z.object({
        status: z.enum(['nouvelle', 'confirmee', 'annulee']).optional(),
        search: z.string().min(1).max(100).optional()
      });
      
      const { status, search } = querySchema.parse(req.query);
      
      let bookings;
      if (search) {
        bookings = await storage.searchBookings(search);
      } else if (status) {
        bookings = await storage.getBookingsByStatus(status);
      } else {
        bookings = await storage.getBookings();
      }
      
      res.json({ success: true, bookings });
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({ 
          success: false, 
          error: 'Invalid query parameters', 
          details: error.errors 
        });
      } else {
        console.error('Error fetching bookings:', error);
        res.status(500).json({ 
          success: false, 
          error: 'Internal server error' 
        });
      }
    }
  });

  app.get('/api/bookings/:id', async (req, res) => {
    try {
      const booking = await storage.getBooking(req.params.id);
      if (!booking) {
        return res.status(404).json({ 
          success: false, 
          error: 'Booking not found' 
        });
      }
      res.json({ success: true, booking });
    } catch (error) {
      console.error('Error fetching booking:', error);
      res.status(500).json({ 
        success: false, 
        error: 'Internal server error' 
      });
    }
  });

  app.put('/api/bookings/:id/status', async (req, res) => {
    try {
      const statusUpdate = updateBookingStatusSchema.parse(req.body);
      const booking = await storage.updateBookingStatus(req.params.id, statusUpdate);
      
      if (!booking) {
        return res.status(404).json({ 
          success: false, 
          error: 'Booking not found' 
        });
      }
      
      res.json({ success: true, booking });
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({ 
          success: false, 
          error: 'Validation error', 
          details: error.errors 
        });
      } else {
        console.error('Error updating booking status:', error);
        res.status(500).json({ 
          success: false, 
          error: 'Internal server error' 
        });
      }
    }
  });

  // CSV Export route
  app.get('/api/bookings/export/csv', async (req, res) => {
    try {
      const bookings = await storage.getBookings();
      
      // CSV header
      const csvHeader = [
        'ID',
        'Nom',
        'Prénom', 
        'Téléphone',
        'Email',
        'Adresse',
        'Ville',
        'Code Postal',
        'Type Véhicule',
        'Services',
        'Date',
        'Créneau',
        'Statut',
        'Total',
        'Commentaire',
        'Créé le'
      ].join(',');

      // Helper function to escape CSV values
      const escapeCSV = (value: string) => {
        if (value.includes('"') || value.includes(',') || value.includes('\n')) {
          return `"${value.replace(/"/g, '""')}"`;
        }
        return value;
      };

      // CSV rows
      const csvRows = bookings.map(booking => [
        booking.id,
        escapeCSV(booking.lastName),
        escapeCSV(booking.firstName),
        escapeCSV(booking.phone),
        escapeCSV(booking.email),
        escapeCSV(booking.address),
        escapeCSV(booking.city),
        booking.postalCode,
        booking.propertyType,
        escapeCSV(booking.services.join(';')),
        booking.date,
        booking.timeSlot,
        booking.status,
        booking.total.toString(),
        escapeCSV(booking.comment || ''),
        new Date(booking.createdAt).toLocaleDateString('fr-FR')
      ].join(','));

      const csv = [csvHeader, ...csvRows].join('\n');
      
      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader('Content-Disposition', 'attachment; filename="reservations.csv"');
      res.send('\uFEFF' + csv); // BOM for Excel compatibility
    } catch (error) {
      console.error('Error exporting CSV:', error);
      res.status(500).json({ 
        success: false, 
        error: 'Internal server error' 
      });
    }
  });

  // Simple auth endpoint for admin
  app.post('/api/auth/admin', async (req, res) => {
    try {
      const authSchema = z.object({
        password: z.string().min(1, 'Password is required')
      });
      
      const { password } = authSchema.parse(req.body);
      const adminPassword = process.env.ADMIN_PASSWORD;
      
      if (!adminPassword) {
        console.error('ADMIN_PASSWORD not configured');
        return res.status(500).json({ 
          success: false, 
          error: 'Server configuration error' 
        });
      }
      
      if (password === adminPassword) {
        res.json({ success: true, authenticated: true });
      } else {
        res.status(401).json({ success: false, error: 'Invalid password' });
      }
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({ 
          success: false, 
          error: 'Validation error', 
          details: error.errors 
        });
      } else {
        console.error('Error authenticating admin:', error);
        res.status(500).json({ 
          success: false, 
          error: 'Internal server error' 
        });
      }
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
