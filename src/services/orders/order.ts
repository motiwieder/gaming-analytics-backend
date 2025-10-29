import sqlite3 from 'sqlite3';
import path from 'path';

const dbPath = path.resolve(__dirname, '../../../data/database.sqlite');

export interface TotalPurchaseAmount {
  playerId: number;
  totalAmount: number;
  orderCount: number;
}

/**
 * Business logic: Get the total amount of purchases for a specific player
 */
export const getPlayerTotalPurchases = (playerId: number): Promise<TotalPurchaseAmount> => {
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
        COALESCE(SUM(total_amount), 0) as totalAmount,
        COUNT(*) as orderCount
      FROM orders
      WHERE player_id = ?
      GROUP BY player_id
    `;

    db.get(query, [playerId], (err, row: any) => {
      db.close();

      if (err) {
        reject(err);
        return;
      }

      if (!row) {
        // Player exists but has no orders
        resolve({
          playerId,
          totalAmount: 0,
          orderCount: 0
        });
        return;
      }

      // Convert to proper types
      const result: TotalPurchaseAmount = {
        playerId: parseInt(row.playerId),
        totalAmount: parseFloat(row.totalAmount),
        orderCount: parseInt(row.orderCount)
      };

      resolve(result);
    });
  });
};

/**
 * Business logic: Verify if a player exists
 */


