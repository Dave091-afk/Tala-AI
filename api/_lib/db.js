import mysql from "mysql2/promise";

let pool;

export function getDb() {
  if (!pool) {
    const required = ["MYSQL_HOST", "MYSQL_USER", "MYSQL_PASSWORD", "MYSQL_DATABASE"];
    const missing = required.filter((key) => !process.env[key]);
    if (missing.length) {
      const error = new Error(`Missing database environment variables: ${missing.join(", ")}`);
      error.statusCode = 503;
      throw error;
    }

    pool = mysql.createPool({
      host: process.env.MYSQL_HOST,
      port: Number(process.env.MYSQL_PORT || 3306),
      user: process.env.MYSQL_USER,
      password: process.env.MYSQL_PASSWORD,
      database: process.env.MYSQL_DATABASE,
      waitForConnections: true,
      connectionLimit: 5,
      queueLimit: 0,
      ssl: process.env.MYSQL_SSL === "true" ? { rejectUnauthorized: true } : undefined
    });
  }
  return pool;
}
