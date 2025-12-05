import { sql } from "drizzle-orm";
import {
  pgTable,
  integer,
  text,
  jsonb,
  serial,
  uuid,
  index,
  timestamp,
  bigint,
} from "drizzle-orm/pg-core";

const advocates = pgTable("advocates", {
  id: uuid('id').default(sql`gen_random_uuid()`).primaryKey(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  city: text("city").notNull(),
  degree: text("degree").notNull(),
  specialties: jsonb("payload").$type<string[]>().default([]).notNull(),
  yearsOfExperience: integer("years_of_experience").notNull(),
  phoneNumber: bigint("phone_number", { mode: "number" }).notNull(),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`),
}, (table) => ({
  idx_advocates_first_name: index('idx_advocates_first_name').on(table.firstName),
  idx_advocates_last_name: index('idx_advocates_last_name').on(table.lastName),
  idx_advocates_city: index('idx_advocates_city').on(table.city),
}));



export { advocates };
