// Set up all your project configs here
import dotenv from "dotenv";
dotenv.config();

const config = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || "development",
  db_url: process.env.DATABASE_URL
};

export default config;
