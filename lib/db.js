import { neon } from '@neondatabase/serverless'

let _sql = null

export function getDb() {
  if (!_sql) {
    if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL manquant')
    _sql = neon(process.env.DATABASE_URL)
  }
  return _sql
}

export async function initDb() {
  const sql = getDb()

  await sql`
    CREATE TABLE IF NOT EXISTS sessions (
      id          TEXT PRIMARY KEY,
      classe      TEXT NOT NULL,
      eleve       TEXT NOT NULL,
      started_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      finished_at TIMESTAMPTZ,
      completed   BOOLEAN NOT NULL DEFAULT FALSE
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS room_progress (
      id          SERIAL PRIMARY KEY,
      session_id  TEXT NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
      room_id     INTEGER NOT NULL,
      attempts    INTEGER NOT NULL DEFAULT 0,
      unlocked_at TIMESTAMPTZ,
      UNIQUE(session_id, room_id)
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS enigme_progress (
      id          SERIAL PRIMARY KEY,
      session_id  TEXT NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
      enigme_id   TEXT NOT NULL,
      viewed_hint BOOLEAN NOT NULL DEFAULT FALSE,
      solved_at   TIMESTAMPTZ,
      UNIQUE(session_id, enigme_id)
    )
  `

  console.log('✅ Base de données initialisée')
}
