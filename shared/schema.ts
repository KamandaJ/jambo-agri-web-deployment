import { sql } from "drizzle-orm";
import {
  integer,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const enquiries = pgTable("enquiries", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  submissionKey: uuid("submission_key").notNull().unique(),
  name: varchar("name", { length: 100 }).notNull(),
  email: varchar("email", { length: 254 }).notNull(),
  message: text("message").notNull(),
  consentedAt: timestamp("consented_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  status: varchar("status", { length: 24 }).notNull().default("new"),
  notificationStatus: varchar("notification_status", { length: 24 })
    .notNull()
    .default("pending"),
  notificationAttempts: integer("notification_attempts").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const emailSubscriptions = pgTable("email_subscriptions", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email", { length: 254 }).notNull().unique(),
  status: varchar("status", { length: 24 }).notNull().default("pending"),
  consentTextVersion: varchar("consent_text_version", { length: 24 })
    .notNull()
    .default("updates-v1"),
  consentSource: varchar("consent_source", { length: 40 })
    .notNull()
    .default("contact-page"),
  consentedAt: timestamp("consented_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  confirmedAt: timestamp("confirmed_at", { withTimezone: true }),
  unsubscribedAt: timestamp("unsubscribed_at", { withTimezone: true }),
  confirmationTokenHash: varchar("confirmation_token_hash", { length: 64 })
    .unique(),
  confirmationExpiresAt: timestamp("confirmation_expires_at", {
    withTimezone: true,
  }),
  unsubscribeTokenHash: varchar("unsubscribe_token_hash", { length: 64 })
    .notNull()
    .unique(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const emailSubscriptionEvents = pgTable("email_subscription_events", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  subscriptionId: uuid("subscription_id")
    .notNull()
    .references(() => emailSubscriptions.id, { onDelete: "cascade" }),
  eventType: varchar("event_type", { length: 24 }).notNull(),
  consentTextVersion: varchar("consent_text_version", { length: 24 }).notNull(),
  source: varchar("source", { length: 40 }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});
