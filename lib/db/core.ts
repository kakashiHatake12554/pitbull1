import 'server-only'
import { Pool, type PoolClient } from 'pg'
import { starterRows } from './starter'
import type { Row } from './types'

/** Without DATABASE_URL the shop reads the starter files in /data and nothing can be saved. */
export const hasDatabase = () => Boolean(process.env.DATABASE_URL)

const store = globalThis as unknown as { pool?: Pool; ready?: Promise<void> }
const pool = () => (store.pool ??= new Pool({ connectionString: process.env.DATABASE_URL, max: 3 }))

const SCHEMA = `
CREATE TABLE IF NOT EXISTS records (
  collection text NOT NULL, id text NOT NULL, data jsonb NOT NULL,
  trashed boolean NOT NULL DEFAULT false, created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (collection, id)
);
CREATE TABLE IF NOT EXISTS owner (
  id integer PRIMARY KEY CHECK (id = 1), email text NOT NULL,
  password_hash text NOT NULL, recovery_hash text NOT NULL
);
CREATE TABLE IF NOT EXISTS sessions (token_hash text PRIMARY KEY, expires_at timestamptz NOT NULL);
CREATE TABLE IF NOT EXISTS activity (
  id serial PRIMARY KEY, at timestamptz NOT NULL DEFAULT now(), action text NOT NULL,
  ip text NOT NULL, city text NOT NULL, country text NOT NULL, device text NOT NULL, flag text
);
CREATE TABLE IF NOT EXISTS files (id text PRIMARY KEY, mime text NOT NULL, bytes bytea NOT NULL);
CREATE TABLE IF NOT EXISTS throttle (key text NOT NULL, at timestamptz NOT NULL DEFAULT now());
CREATE INDEX IF NOT EXISTS throttle_key ON throttle (key, at);
`

/** The first connected version kept products in their own table. Carry any edits across. */
async function earlierProducts(client: PoolClient): Promise<Row[] | null> {
  const found = await client.query("SELECT to_regclass('products') AS name")
  if (!found.rows[0].name) return null
  const { rows } = await client.query('SELECT data, state, stock, trashed FROM products ORDER BY created_at DESC')
  return rows.map(({ data: p, state, stock, trashed }) => ({
    id: p.id, slug: p.slug, name: p.name, category: p.category, price: String(p.price),
    previousPrice: String(p.previousPrice ?? ''), stock: String(stock),
    variants: (p.options ?? []).map((o: { name: string; values: string[] }) => `${o.name}: ${o.values.join(', ')}`).join('\n'),
    description: p.description, details: (p.details ?? []).join('\n'), featured: p.featured ? 'Yes' : 'No',
    image: p.images[0]?.src ?? '', image2: p.images[1]?.src ?? '', listedAt: p.listedAt, state, trashed,
  }))
}

/** Creates the tables and copies in the starter content, once. */
async function setUp() {
  const client = await pool().connect()
  try {
    await client.query('BEGIN')
    await client.query('SELECT pg_advisory_xact_lock(727002)')
    await client.query(SCHEMA)
    const seeded = await client.query("SELECT 1 FROM records WHERE collection = 'meta' AND id = 'seeded'")
    if (!seeded.rowCount) {
      const starter = starterRows()
      const products = await earlierProducts(client)
      if (products) starter.products = products
      for (const [collection, rows] of Object.entries(starter)) {
        for (const [i, { id, trashed, ...data }] of rows.entries()) {
          await client.query(
            "INSERT INTO records (collection, id, data, trashed, created_at) VALUES ($1, $2, $3, $4, now() - $5 * interval '1 second') ON CONFLICT DO NOTHING",
            [collection, id, data, Boolean(trashed), i],
          )
        }
      }
      await client.query("INSERT INTO records (collection, id, data) VALUES ('meta', 'seeded', '{}')")
    }
    await client.query('COMMIT')
  } catch (error) {
    await client.query('ROLLBACK')
    throw error
  } finally {
    client.release()
  }
}

export async function query(text: string, values: unknown[] = []) {
  await (store.ready ??= setUp().catch((error) => {
    store.ready = undefined
    throw error
  }))
  return pool().query(text, values)
}
