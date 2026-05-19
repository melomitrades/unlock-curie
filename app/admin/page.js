'use client'
import { useState } from 'react'

function fmt(min) {
  if (!min) return '—'
  const m = Math.round(min)
  return m >= 60 ? `${Math.floor(m/60)}h${String(m%60).padStart(2,'0')}` : `${m} min`
}

function fmtDate(d) {
  if (!d) return '—'
  return new Date(d).toLocaleString('fr-FR', { day:'2-digit', month:'2-digit', hour:'2-digit', minute:'2-digit' })
}

export default function AdminPage() {
  const [secret, setSecret] = useState('')
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [filterClasse, setFilterClasse] = useState('Toutes')

  async function load() {
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`/api/admin?secret=${encodeURIComponent(secret)}`)
      const json = await res.json()
      if (json.error) { setError(json.error); setLoading(false); return }
      setData(json)
    } catch {
      setError('Erreur réseau')
    }
    setLoading(false)
  }

  if (!data) return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <h1 className="font-serif text-2xl text-gold text-center mb-6">Tableau de bord</h1>
        <input
          type="password"
          value={secret}
          onChange={e => setSecret(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && load()}
          placeholder="Mot de passe admin"
          className="w-full bg-navy border border-white/10 rounded-lg px-4 py-3 text-parchment text-sm focus:outline-none focus:border-gold/50 mb-3"
        />
        {error && <p className="text-red-400 text-xs mb-3 text-center">{error}</p>}
        <button onClick={load} disabled={loading} className="w-full bg-gold text-night font-bold py-3 rounded-lg text-sm">
          {loading ? 'Chargement...' : 'Accéder →'}
        </button>
      </div>
    </div>
  )

  const classes = ['Toutes', ...Object.keys(data.byClasse).sort()]
  const sessions = filterClasse === 'Toutes' ? data.sessions : data.byClasse[filterClasse] || []

  const stats = {
    total: sessions.length,
    completed: sessions.filter(s => s.completed).length,
    avgTime: sessions.filter(s => s.completed && s.duration_min).reduce((a,s,_,arr) => a + s.duration_min/arr.length, 0),
    avgRooms: sessions.reduce((a,s,_,arr) => a + Number(s.rooms_unlocked)/arr.length, 0),
  }

  return (
    <div className="min-h-screen px-4 py-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-2xl text-gold">Tableau de bord</h1>
          <p className="text-xs text-text-dim mt-1">L'Énigme du Laboratoire Curie</p>
        </div>
        <button onClick={() => { setData(null); setSecret('') }} className="text-xs text-text-dim border border-white/10 px-3 py-1.5 rounded-lg hover:bg-white/5">
          Déconnexion
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {[
          { label: 'Élèves', val: stats.total },
          { label: 'Jeu terminé', val: stats.completed },
          { label: 'Temps moyen', val: fmt(stats.avgTime) },
          { label: 'Salles moy.', val: stats.avgRooms.toFixed(1) + ' / 5' },
        ].map(s => (
          <div key={s.label} className="bg-navy border border-white/10 rounded-xl p-4 text-center">
            <p className="text-xs text-text-dim mb-1">{s.label}</p>
            <p className="font-serif text-2xl text-parchment">{s.val}</p>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div className="flex gap-2 flex-wrap mb-4">
        {classes.map(c => (
          <button
            key={c}
            onClick={() => setFilterClasse(c)}
            className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${filterClasse === c ? 'bg-gold text-night border-gold font-bold' : 'border-white/10 text-text-dim hover:bg-white/5'}`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-navy border border-white/10 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-xs text-text-dim">
                <th className="text-left px-4 py-3">Élève</th>
                <th className="text-left px-4 py-3">Classe</th>
                <th className="text-center px-3 py-3">Salles</th>
                <th className="text-center px-3 py-3">Énigmes</th>
                <th className="text-center px-3 py-3">Indices</th>
                <th className="text-center px-3 py-3">Essais</th>
                <th className="text-center px-3 py-3">Durée</th>
                <th className="text-center px-3 py-3">Statut</th>
                <th className="text-right px-4 py-3">Début</th>
              </tr>
            </thead>
            <tbody>
              {sessions.map((s, i) => (
                <tr key={s.id} className={`border-b border-white/5 hover:bg-white/3 ${i % 2 === 0 ? '' : 'bg-white/2'}`}>
                  <td className="px-4 py-2.5 text-parchment font-medium">{s.eleve}</td>
                  <td className="px-4 py-2.5 text-text-dim">{s.classe}</td>
                  <td className="px-3 py-2.5 text-center">
                    <span className={`text-xs font-bold ${Number(s.rooms_unlocked) === 5 ? 'text-green-400' : 'text-gold'}`}>
                      {s.rooms_unlocked} / 5
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-center text-text-dim text-xs">{s.enigmes_solved} / 15</td>
                  <td className="px-3 py-2.5 text-center">
                    <span className={`text-xs ${Number(s.hints_used) > 5 ? 'text-orange-400' : 'text-text-dim'}`}>
                      {s.hints_used}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-center text-text-dim text-xs">{s.total_attempts}</td>
                  <td className="px-3 py-2.5 text-center text-text-dim text-xs">{fmt(s.duration_min)}</td>
                  <td className="px-3 py-2.5 text-center">
                    {s.completed
                      ? <span className="text-xs bg-green-950/60 text-green-300 px-2 py-0.5 rounded-full">✓ Terminé</span>
                      : <span className="text-xs bg-amber-950/40 text-amber-400 px-2 py-0.5 rounded-full">En cours</span>
                    }
                  </td>
                  <td className="px-4 py-2.5 text-right text-xs text-text-dim">{fmtDate(s.started_at)}</td>
                </tr>
              ))}
              {sessions.length === 0 && (
                <tr><td colSpan={9} className="text-center py-8 text-text-dim text-sm">Aucune session</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-xs text-white/20 text-center mt-6">
        Actualise la page pour voir les nouvelles données.
      </p>
    </div>
  )
}
