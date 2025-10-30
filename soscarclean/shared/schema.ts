import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const bookings = pgTable("bookings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  address: text("address").notNull(),
  city: text("city").notNull(),
  postalCode: text("postal_code").notNull(),
  vehicleType: text("vehicle_type").notNull(),
  services: text("services").array().notNull(),
  date: text("date").notNull(),
  timeSlot: text("time_slot").notNull(),
  comment: text("comment").default(""),
  status: text("status").notNull().default('nouvelle'),
  total: integer("total").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertBookingSchema = createInsertSchema(bookings).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
}).extend({
  firstName: z.string().min(1, "Le prénom est requis"),
  lastName: z.string().min(1, "Le nom est requis"),
  phone: z.string().min(10, "Numéro de téléphone invalide"),
  email: z.string().email("Email invalide"),
  address: z.string().min(1, "L'adresse est requise"),
  city: z.string().min(1, "La ville est requise"),
  postalCode: z.string().regex(/^41\d{3}$/, "Code postal invalide pour le Loir-et-Cher"),
  vehicleType: z.enum(["citadine", "berline", "utilitaire", "tracteur"]),
  services: z.array(z.enum(["express", "exterior", "interior", "complete", "annexe"])).min(1, "Au moins un service requis"),
  date: z.string().min(1, "La date est requise"),
  timeSlot: z.enum(["morning", "afternoon", "evening"]),
  comment: z.string().optional(),
  status: z.enum(["nouvelle", "confirmee", "annulee"]).default("nouvelle"),
  total: z.number().positive("Le total doit être positif"),
});

export const updateBookingStatusSchema = z.object({
  status: z.enum(["nouvelle", "confirmee", "annulee"]),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertBooking = z.infer<typeof insertBookingSchema>;
export type Booking = typeof bookings.$inferSelect;
export type UpdateBookingStatus = z.infer<typeof updateBookingStatusSchema>;
