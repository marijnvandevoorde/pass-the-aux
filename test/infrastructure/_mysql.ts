import { loadEnv, loadConfig } from "../../src/infrastructure/config.ts";
import { createDbPool, type Db } from "../../src/infrastructure/mysql-pool.ts";

/** A pool on the configured test MySQL, or null when no server listens there
 *  (`npm test` without Docker). Any other failure (login, TLS, key retrieval)
 *  throws: skipping those once hid a broken production login (mysql2 3.26). */
export async function mysqlOrSkip(): Promise<Db | null> {
  loadEnv();
  const pool = createDbPool(loadConfig().db);
  try {
    await pool.query("SELECT 1");
    return pool;
  } catch (err) {
    await pool.end().catch(() => {});
    if ((err as { code?: string }).code === "ECONNREFUSED") return null;
    throw err;
  }
}
