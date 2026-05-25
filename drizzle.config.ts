import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  dialect: 'mysql',
  schema: './src/lib/db/schema.ts',
  out: './src/lib/db/migrations',
  dbCredentials: {
    host: '127.0.0.1',
    port: 3307,
    user: 'resumatch',
    password: 'resumatch123',
    database: 'resumatch',
  },
});
