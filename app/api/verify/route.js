import { getDb } from '../../../lib/db'
import { ROOMS, FINAL_CODE } from '../../../lib/gameData'

export async function POST(req) {
  try {
    const { sessionId, roomId, code, enigmeId, viewedHint } = await req.json()
    const sql = getDb()

    // Verify session
    const session = await sql`SELECT id, completed FROM sessions WHERE id = ${sessionId}`
    if (session.length === 0) return Response.json({ error: 'Session introuvable' }, { status: 404 })

    // Handle hint tracking
    if (enigmeId && viewedHint) {
      await sql`
        INSERT INTO enigme_progress (session_id, enigme_id, viewed_hint)
        VALUES (${sessionId}, ${enigmeId}, TRUE)
        ON CONFLICT (session_id, enigme_id) DO UPDATE SET viewed_hint = TRUE
      `
      return Response.json({ ok: true })
    }

    // Handle enigme solved
    if (enigmeId && !viewedHint) {
      await sql`
        INSERT INTO enigme_progress (session_id, enigme_id, solved_at)
        VALUES (${sessionId}, ${enigmeId}, NOW())
        ON CONFLICT (session_id, enigme_id) DO UPDATE SET solved_at = COALESCE(enigme_progress.solved_at, NOW())
      `
      return Response.json({ ok: true })
    }

    // Verify room code
    if (roomId && code) {
      // Final code check
      if (roomId === 'final') {
        const correct = code.trim().toUpperCase() === FINAL_CODE.toUpperCase()
        if (correct) {
          await sql`UPDATE sessions SET completed = TRUE, finished_at = NOW() WHERE id = ${sessionId}`
        }
        return Response.json({ correct })
      }

      const room = ROOMS.find(r => r.id === roomId)
      if (!room) return Response.json({ error: 'Salle introuvable' }, { status: 404 })

      const correct = code.trim() === room.code

      // Update attempts
      await sql`
        INSERT INTO room_progress (session_id, room_id, attempts, unlocked_at)
        VALUES (${sessionId}, ${roomId}, 1, ${correct ? new Date().toISOString() : null})
        ON CONFLICT (session_id, room_id) DO UPDATE
        SET attempts = room_progress.attempts + 1,
            unlocked_at = CASE WHEN ${correct} THEN COALESCE(room_progress.unlocked_at, NOW()) ELSE room_progress.unlocked_at END
      `

      return Response.json({ correct })
    }

    return Response.json({ error: 'Paramètres invalides' }, { status: 400 })
  } catch (e) {
    console.error(e)
    return Response.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
