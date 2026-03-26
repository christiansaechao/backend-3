import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma";
import Config from "../config";
import { Pool } from "pg";

if (!Config.db_url) {
  throw new Error("There was an issue loading the connection string");
}

const pool = new Pool({
  connectionString: Config.db_url,
});

const adapter = new PrismaPg(pool);

export const prisma = new PrismaClient({ adapter });