
import { pgTable, text, serial, integer, boolean, timestamp, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===
export const packages = pgTable("packages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  location: text("location").notNull(),
  price: integer("price").notNull(), // Storing as integer (cents) or simple number
  description: text("description").notNull(),
  image: text("image").notNull(),
  features: text("features").array(), // Array of strings for features like "Wifi", "Pool"
  rating: decimal("rating").default("4.5"),
  duration: text("duration").notNull(), // e.g., "3 Days, 2 Nights"
});

export const bookings = pgTable("bookings", {
  id: serial("id").primaryKey(),
  packageId: integer("package_id").notNull(),
  customerName: text("customer_name").notNull(),
  customerEmail: text("customer_email").notNull(),
  customerPhone: text("customer_phone").notNull(),
  travelDate: timestamp("travel_date").notNull(),
  guests: integer("guests").notNull().default(1),
  status: text("status").notNull().default("pending"), // pending, confirmed, cancelled
  createdAt: timestamp("created_at").defaultNow(),
});

// === SCHEMAS ===
export const insertPackageSchema = createInsertSchema(packages).omit({ id: true });
export const insertBookingSchema = createInsertSchema(bookings).omit({ id: true, createdAt: true, status: true });

// === TYPES ===
export type Package = typeof packages.$inferSelect;
export type InsertPackage = z.infer<typeof insertPackageSchema>;

export type Booking = typeof bookings.$inferSelect;
export type InsertBooking = z.infer<typeof insertBookingSchema>;

// Request types
export type CreateBookingRequest = InsertBooking;
export type CreatePackageRequest = InsertPackage;
