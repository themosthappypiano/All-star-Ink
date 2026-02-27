import { drizzle as pgDrizzle } from "drizzle-orm/node-postgres";
import { drizzle as sqliteDrizzle } from "drizzle-orm/better-sqlite3";
import pg from "pg";
import Database from "better-sqlite3";
import * as schema from "@shared/schema";

const { Pool } = pg;

if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL = "file:./dev.db";
  console.log("DATABASE_URL not set, using default SQLite database: ./dev.db");
}

const isLocal = process.env.DATABASE_URL.startsWith("file:");

export let pool: pg.Pool | undefined;
export let db: ReturnType<typeof pgDrizzle> | ReturnType<typeof sqliteDrizzle>;

if (isLocal) {
  const sqlite = new Database(process.env.DATABASE_URL.replace("file:", ""));
  db = sqliteDrizzle(sqlite, { schema });
} else {
  pool = new Pool({ connectionString: process.env.DATABASE_URL });
  db = pgDrizzle(pool, { schema });
}
