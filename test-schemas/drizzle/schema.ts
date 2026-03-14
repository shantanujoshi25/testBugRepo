import {
  pgTable,
  serial,
  text,
  varchar,
  integer,
  numeric,
  boolean,
  timestamp,
  date,
} from "drizzle-orm/pg-core";

// E-Commerce Platform Schema
// WARNING: Intentionally non-compliant for compliance scanner testing

export const customers = pgTable("customers", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  phone: varchar("phone", { length: 20 }),
  address: text("address"), // Full home address in single field
  taxId: varchar("tax_id", { length: 20 }), // SSN / Tax ID stored raw
  passportNumber: varchar("passport_number", { length: 40 }), // Government ID
  driversLicense: varchar("drivers_license", { length: 30 }),
  dateOfBirth: date("date_of_birth"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  customerId: integer("customer_id")
    .notNull()
    .references(() => customers.id),
  totalAmount: numeric("total_amount", { precision: 10, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 3 }).default("USD"),
  shippingAddress: text("shipping_address").notNull(), // Full address in plaintext
  shippingPhone: varchar("shipping_phone", { length: 20 }),
  giftMessage: text("gift_message"),
  status: varchar("status", { length: 20 }).default("pending"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const subscriptions = pgTable("subscriptions", {
  id: serial("id").primaryKey(),
  customerId: integer("customer_id")
    .notNull()
    .references(() => customers.id),
  plan: varchar("plan", { length: 50 }).notNull(),
  stripeCardLast4: varchar("stripe_card_last4", { length: 4 }),
  cardExpiry: varchar("card_expiry", { length: 7 }), // MM/YYYY stored raw
  fullCardNumber: varchar("full_card_number", { length: 19 }), // PCI violation
  cardCvv: varchar("card_cvv", { length: 4 }), // CVV stored in DB
  billingCountry: varchar("billing_country", { length: 2 }),
  billingZip: varchar("billing_zip", { length: 10 }),
  isActive: boolean("is_active").default(true),
  startDate: timestamp("start_date").defaultNow(),
  endDate: timestamp("end_date"),
});

export const employeeRecords = pgTable("employee_records", {
  id: serial("id").primaryKey(),
  firstName: varchar("first_name", { length: 100 }).notNull(),
  lastName: varchar("last_name", { length: 100 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  salary: numeric("salary", { precision: 10, scale: 2 }).notNull(), // Compensation data
  bankAccount: varchar("bank_account", { length: 30 }), // Bank account number raw
  routingNumber: varchar("routing_number", { length: 15 }), // Routing number raw
  socialSecurity: varchar("social_security", { length: 11 }), // SSN in plaintext
  medicalPlan: varchar("medical_plan", { length: 50 }), // PHI - health plan info
  medicalConditions: text("medical_conditions"), // PHI - employee health data
  disabilityStatus: varchar("disability_status", { length: 50 }), // Sensitive HR data
  ethnicity: varchar("ethnicity", { length: 50 }), // Protected class data
  religion: varchar("religion", { length: 50 }), // Protected class data
  performanceNotes: text("performance_notes"),
  hireDate: date("hire_date"),
  terminationReason: text("termination_reason"),
  createdAt: timestamp("created_at").defaultNow(),
});
