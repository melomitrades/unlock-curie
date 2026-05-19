import { getDb } from '../../../lib/db'

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url)
    const secret = searchParams.get('secret')

    if (secret !== process.env.ADMIN_SECRET) {
      return Response.json({ error: 'Non autorisé' }, { status: 401 })
    }

    const sql = getDb()

    const sessions = await sql`
      SELECT
        s.id,
        s.classe,
        s.eleve,
        s.started_at,
        s.finished_at,
        s.completed,
        EXTRACT(EPOCH FROM (COALESCE(s.finished_at, NOW()) - s.started_at))/60 AS duration_min,
        COUNT(DISTINCT rp.room_id) FILTER (WHERE rp.unlocked_at IS NOT NULL) AS rooms_unlocked,
        COALESCE(SUM(rp.attempts), 0) AS total_attempts,
        COUNT(DISTINCT ep.enigme_id) FILTER (WHERE ep.solved_at IS NOT NULL) AS enigmes_solved,
        COUNT(DISTINCT ep.enigme_id) FILTER (WHERE ep.viewed_hint = TRUE) AS hints_used
      FROM sessions s
      LEFT JOIN room_progress rp ON rp.session_id = s.id
      LEFT JOIN enigme_progress ep ON ep.session_id = s.id
      GROUP BY s.id
      ORDER BY s.started_at DESC
    `

    const byClasse = {}
    for (const s of sessions) {
      if (!byClasse[s.classe]) byClasse[s.classe] = []
      byClasse[s.classe].push(s)
    }

    return Response.json({ sessions, byClasse })
  } catch (e) {
    console.error(e)
    return Response.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
