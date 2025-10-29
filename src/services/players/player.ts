import sqlite3 from 'sqlite3';
import path from 'path';

const dbPath = path.resolve(__dirname, '../../../data/database.sqlite');

export const playerExists = (playerId: number): Promise<boolean> => {
    return new Promise((resolve, reject) => {
      const db = new sqlite3.Database(dbPath, (err) => {
        if (err) {
          reject(err);
          return;
        }
      });
  
      const query = 'SELECT COUNT(*) as count FROM players WHERE id = ?';
  
      db.get(query, [playerId], (err, row: any) => {
        db.close();
  
        if (err) {
          reject(err);
          return;
        }
  
        resolve(parseInt(row.count) > 0);
      });
    });
  };

/**
 * Business logic: Get the number of currently active players
 */
export const getActivePlayersCount = (): Promise<number> => {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(dbPath, (err) => {
      if (err) {
        reject(err);
        return;
      }
    });

    const query = 'SELECT COUNT(*) as count FROM players WHERE activated = 1';

    db.get(query, [], (err, row: any) => {
      db.close();

      if (err) {
        reject(err);
        return;
      }

      resolve(parseInt(row.count));
    });
  });
};