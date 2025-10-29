// src/db/seed.ts
import sqlite3 from 'sqlite3';
import path from 'path';

const dbPath = path.resolve(__dirname, '../../data/database.sqlite');
const db = new sqlite3.Database(dbPath);

const seedData = async () => {
  db.serialize(() => {
    // 1. Create tables
    db.run(`
      CREATE TABLE IF NOT EXISTS players (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL UNIQUE,
        level INTEGER DEFAULT 1,
        activated BOOLEAN DEFAULT 1,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        last_active DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS kills (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        player_id INTEGER NOT NULL,
        victim_id INTEGER,
        timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (player_id) REFERENCES players(id)
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        description TEXT,
        price DECIMAL(10,2) NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        player_id INTEGER NOT NULL,
        item_id INTEGER NOT NULL,
        quantity INTEGER NOT NULL,
        total_amount DECIMAL(10,2) NOT NULL,
        timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (player_id) REFERENCES players(id),
        FOREIGN KEY (item_id) REFERENCES items(id)
      )
    `);

    // 2. Clear existing data
    db.run(`DELETE FROM orders`);
    db.run(`DELETE FROM kills`);
    db.run(`DELETE FROM items`);
    db.run(`DELETE FROM players`);

    // 3. Seed players
    const players = [
      { username: 'DragonSlayer', level: 15, activated: 1 },
      { username: 'ShadowNinja', level: 12, activated: 1 },
      { username: 'IceWizard', level: 8, activated: 1 },
      { username: 'FireKnight', level: 20, activated: 1 },
      { username: 'StormMage', level: 5, activated: 1 },
      { username: 'DarkAssassin', level: 18, activated: 0 },
      { username: 'HolyPaladin', level: 10, activated: 1 },
      { username: 'NatureRanger', level: 7, activated: 1 },
      { username: 'ChaosSorcerer', level: 14, activated: 1 },
      { username: 'BloodWarrior', level: 11, activated: 1 }
    ];

    const playerStmt = db.prepare(`
      INSERT INTO players (username, level, activated, created_at, last_active)
      VALUES (?, ?, ?, datetime('now', '-' || ? || ' days'), datetime('now', '-' || ? || ' hours'))
    `);

    players.forEach((player) => {
      const daysAgo = Math.floor(Math.random() * 30) + 1;
      const hoursAgo = Math.floor(Math.random() * 24);
      playerStmt.run(player.username, player.level, player.activated, daysAgo, hoursAgo);
    });
    playerStmt.finalize();

    // 4. Seed items
    const items = [
      { name: 'Magic Wand', description: 'A powerful wand infused with arcane energy', price: 250.00 },
      { name: 'Steel Sword', description: 'A sharp blade forged from the finest steel', price: 180.00 },
      { name: 'Health Potion', description: 'Restores 50 HP instantly', price: 25.00 },
      { name: 'Mana Elixir', description: 'Restores 100 MP over time', price: 35.00 },
      { name: 'Dragon Scale Armor', description: 'Legendary armor made from dragon scales', price: 850.00 },
      { name: 'Enchanted Bow', description: 'Shoots arrows with magical precision', price: 320.00 },
      { name: 'Mystic Amulet', description: 'Increases magical resistance by 15%', price: 450.00 },
      { name: 'Speed Boots', description: 'Increases movement speed by 20%', price: 200.00 },
      { name: 'Phoenix Feather', description: 'Grants one automatic resurrection', price: 1200.00 },
      { name: 'Invisibility Cloak', description: 'Become invisible for 30 seconds', price: 680.00 }
    ];

    const itemStmt = db.prepare(`
      INSERT INTO items (name, description, price, created_at)
      VALUES (?, ?, ?, datetime('now', '-' || ? || ' days'))
    `);

    items.forEach((item) => {
      const daysAgo = Math.floor(Math.random() * 60) + 1;
      itemStmt.run(item.name, item.description, item.price, daysAgo);
    });
    itemStmt.finalize();

    // 5. GET השחקנים והפריטים שנוצרו
    db.all('SELECT id FROM players', [], (err, playerRows: any[]) => {
      if (err) {
        console.error('❌ Error fetching players:', err);
        return;
      }

      db.all('SELECT id, price FROM items', [], (err, itemRows: any[]) => {
        if (err) {
          console.error('❌ Error fetching items:', err);
          return;
        }

        const playerIds = playerRows.map(row => row.id);
        const itemsData = itemRows.map(row => ({ id: row.id, price: row.price }));

        console.log(`📋 Found ${playerIds.length} players with IDs: ${playerIds.join(', ')}`);
        console.log(`📋 Found ${itemsData.length} items with IDs: ${itemsData.map(i => i.id).join(', ')}`);

        // 6. Seed kills עם IDs אמיתיים מה-GET
        const killStmt = db.prepare(`
          INSERT INTO kills (player_id, victim_id, timestamp)
          VALUES (?, ?, datetime('now', '-' || ? || ' days', '-' || ? || ' hours'))
        `);

        const numKills = 30 + Math.floor(Math.random() * 21);
        for (let i = 0; i < numKills; i++) {
          const killerIndex = Math.floor(Math.random() * playerIds.length);
          let victimIndex = Math.floor(Math.random() * playerIds.length);
          
          // ודא שהרוצח והקורבן לא אותו אדם
          while (victimIndex === killerIndex) {
            victimIndex = Math.floor(Math.random() * playerIds.length);
          }
          
          const daysAgo = Math.floor(Math.random() * 20);
          const hoursAgo = Math.floor(Math.random() * 24);
          killStmt.run(playerIds[killerIndex], playerIds[victimIndex], daysAgo, hoursAgo);
        }
        killStmt.finalize();

        // 7. Seed orders עם IDs אמיתיים מה-GET
        const orderStmt = db.prepare(`
          INSERT INTO orders (player_id, item_id, quantity, total_amount, timestamp)
          VALUES (?, ?, ?, ?, datetime('now', '-' || ? || ' days', '-' || ? || ' hours'))
        `);

        const numOrders = 20 + Math.floor(Math.random() * 11);
        for (let i = 0; i < numOrders; i++) {
          const playerIndex = Math.floor(Math.random() * playerIds.length);
          const itemIndex = Math.floor(Math.random() * itemsData.length);
          const quantity = Math.floor(Math.random() * 3) + 1; // 1-3 פריטים
          
          const selectedItem = itemsData[itemIndex];
          const totalAmount = selectedItem.price * quantity;
          
          const daysAgo = Math.floor(Math.random() * 25);
          const hoursAgo = Math.floor(Math.random() * 24);
          orderStmt.run(playerIds[playerIndex], selectedItem.id, quantity, totalAmount, daysAgo, hoursAgo);
        }
        orderStmt.finalize();

        console.log('✅ Database seeded successfully!');
        console.log(`   - ${playerIds.length} players created`);
        console.log(`   - ${itemsData.length} items created`);
        console.log(`   - ${numKills} kills recorded`);
        console.log(`   - ${numOrders} orders created`);
        
        db.close();
      });
    });
  });
};

db.on('open', () => {
  seedData();
});

db.on('error', (err) => {
  console.error('❌ Database error:', err);
});