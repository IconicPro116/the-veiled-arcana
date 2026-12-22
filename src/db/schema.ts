import { pgTable, uuid, text, integer, timestamp } from "drizzle-orm/pg-core";

/**
 * Booking enquiries / reservations.
 * `status` is deliberately never "confirmed" unless a real scheduling backend
 * has confirmed it — the API only ever writes "requested" or "scheduled".
 */
export const bookings = pgTable("bookings", {
  id: uuid("id").defaultRandom().primaryKey(),
  reference: text("reference").notNull().unique(),
  readingId: text("reading_id").notNull(),
  readingName: text("reading_name").notNull(),
  durationMins: integer("duration_mins").notNull(),
  amount: integer("amount").notNull(),
  currency: text("currency").notNull(),
  preferredDate: text("preferred_date").notNull(),
  preferredTime: text("preferred_time").notNull(),
  timezone: text("timezone").notNull(),
  format: text("format").notNull(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  message: text("message"),
  status: text("status").notNull().default("requested"),
  paymentStatus: text("payment_status").notNull().default("unpaid"),
  source: text("source").notNull().default("website"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export type Booking = typeof bookings.$inferSelect;
export type NewBooking = typeof bookings.$inferInsert;
