import { getDb } from '../../../lib/db'

export async function POST(req) {
  try {
    const { classe, eleve } = await req.json()
    if (!classe?.trim() || !eleve?.trim()) {
      return Response.json({ error: 'Classe et nom requis' }, { status: 400 })
    }

    const sql = getDb()
    const cleanClasse = classe.trim().toUpperCase()
    const cleanEleve = eleve.trim()

    // Check for existing active session
    const existing = await sql`
      SELECT id, started_at FROM sessions
      WHERE classe = ${cleanClasse} AND eleve = ${cleanEleve} AND completed = FALSE
      ORDER BY started_at DESC LIMIT 1
    `

    if (existing.length > 0) {
      // Return existing session with progress
      const progress = await sql`
        SELECT room_id, attempts, unlocked_at FROM room_progress
        WHERE session_id = ${existing[0].id}
      `
      const hints = await sql`
        SELECT enigme_id, viewed_hint, solved_at FROM enigme_progress
        WHERE session_id = ${existing[0].id}
      `
      return Response.json({
        sessionId: existing[0].id,
        resumed: true,
        roomProgress: progress,
        enigmeProgress: hints
      })
    }

    // New session
    const id = `${cleanClasse}-${cleanEleve.replace(/\s+/g, '_')}-${Date.now()}`
    await sql`
      INSERT INTO sessions (id, classe, eleve)
      VALUES (${id}, ${cleanClasse}, ${cleanEleve})
    `

    return Response.json({ sessionId: id, resumed: false, roomProgress: [], enigmeProgress: [] })
  } catch (e) {
    console.error(e)
    return Response.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
