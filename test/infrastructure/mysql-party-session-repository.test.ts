import test from "node:test";
import { mysqlOrSkip } from "./_mysql.ts";
import { MysqlPartySessionRepository } from "../../src/infrastructure/mysql-party-session-repository.ts";
import { partySessionContract } from "./_party-session-contract.ts";

// Against the dev MySQL (docker-compose.mysql.yml) or a throwaway
// MySQL (DB_HOST/DB_PORT/...); skips only when none is listening.

test("MySQL: party sessions round-trip, rev, touch and idle sweep (skips without a DB)", async (t) => {
  const pool = await mysqlOrSkip();
  if (!pool) {
    t.skip("no MySQL listening (start docker-compose.mysql.yml)");
    return;
  }
  try {
    await partySessionContract(new MysqlPartySessionRepository(pool), `it${Date.now().toString(36)}`);
  } finally {
    await pool.end();
  }
});
