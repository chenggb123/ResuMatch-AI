import mysql from 'mysql2/promise';
import { drizzle } from 'drizzle-orm/mysql2';

import * as schema from './schema';

const poolConnection = mysql.createPool({
  host: '127.0.0.1',
  port: 3306,
  user: 'root',
  password: 'resumatch123',
  database: 'resumatch',
  waitForConnections: true,
  connectionLimit: 10,
  charsetNumber: 224, // utf8mb4_unicode_ci
});

export const db = drizzle(poolConnection, { schema, mode: 'default' });
export { schema };
