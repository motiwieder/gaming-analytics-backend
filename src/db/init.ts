import fs from 'fs';
import sqlite3 from 'sqlite3';
import path from 'path';

const dbPath = path.resolve(__dirname, '../../data/database.sqlite');
const schemaPath = path.resolve(__dirname, './schema.sql');

export const initDatabase = () => {
  const db = new sqlite3.Database(dbPath);
  const schema = fs.readFileSync(schemaPath, 'utf8');
  db.exec(schema, (err) => {
    if (err) console.error('❌ DB init error:', err);
    else console.log('✅ Database initialized');
  });
  return db;
};
