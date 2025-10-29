import sqlite3 from 'sqlite3';
import path from 'path';

const dbPath = path.resolve(__dirname, '../../../data/database.sqlite');

export interface TopKiller {
  playerId: number;
  killCount: number;
}

/**
 * Business logic: Get top killers by number of kills
 */
export const getTopKillers = (limit: number): Promise<TopKiller[]> => {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(dbPath, (err) => {
      if (err) {
        reject(err);
        return;
      }
    });

    const query = `
      SELECT 
        player_id as playerId,
        COUNT(*) as killCount
      FROM kills
      GROUP BY player_id
      ORDER BY killCount DESC
      LIMIT ?
    `;

    db.all(query, [limit], (err, rows: any[]) => {
      db.close();

      if (err) {
        reject(err);
        return;
      }

      if (!rows || rows.length === 0) {
        resolve([]);
        return;
      }

      // Convert to proper types
      const result: TopKiller[] = rows.map((row: TopKiller) => ({
        playerId: row.playerId,
        killCount: row.killCount
      }));

      resolve(result);
    });
  });
};
