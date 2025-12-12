import { Pool, PoolClient } from 'pg';

const pool = new Pool({
  connectionString: process.env.POSTGRES_URL,
});

pool.on('error', err => {
  console.error('Unexpected error on idle client', err);
});

export async function query(text: string, params?: unknown[]): Promise<any> {
  const start = Date.now();
  try {
    const res = await pool.query(text, params);
    const duration = Date.now() - start;
    console.log('Executed query', { text, duration, rows: res.rowCount });
    return res;
  } catch (error) {
    console.error('Database query error', { text, error });
    throw error;
  }
}

export async function getClient(): Promise<PoolClient> {
  return pool.connect();
}

export async function closePool(): Promise<void> {
  await pool.end();
}
