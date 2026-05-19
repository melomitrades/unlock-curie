const fs = require('fs')
const path = require('path')
try {
  const envFile = fs.readFileSync(path.join(__dirname, '..', '.env.local'), 'utf8')
  for (const line of envFile.split('\n')) {
    const match = line.match(/^([^#=]+)=(.*)$/)
    if (match) process.env[match[1].trim()] = match[2].trim()
  }
} catch {}
const { neon } = require('@neondatabase/serverless')

async function init() {
  const sql = neon(process.env.DATABASE_URL)
  await sql`CREATE TABLE IF NOT EXISTS sessions (id TEXT PRIMARY KEY, classe TEXT NOT NULL, eleve TEXT NOT NULL, started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), finished_at TIMESTAMPTZ, completed BOOLEAN NOT NULL DEFAULT FALSE)`
  await sql`CREATE TABLE IF NOT EXISTS room_progress (id SERIAL PRIMARY KEY, session_id TEXT NOT NULL REFERENCES sessions(id) ON DELETE CASCADE, room_id INTEGER NOT NULL, attempts INTEGER NOT NULL DEFAULT 0, unlocked_at TIMESTAMPTZ, UNIQUE(session_id, room_id))`
  await sql`CREATE TABLE IF NOT EXISTS enigme_progress (id SERIAL PRIMARY KEY, session_id TEXT NOT NULL REFERENCES sessions(id) ON DELETE CASCADE, enigme_id TEXT NOT NULL, viewed_hint BOOLEAN NOT NULL DEFAULT FALSE, solved_at TIMESTAMPTZ, UNIQUE(session_id, enigme_id))`
  console.log('✅ Tables créées avec succès')
  process.exit(0)
}

init().catch(e => { console.error(e); process.exit(1) })