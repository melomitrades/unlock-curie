'use client'
import { useState } from 'react'

export default function LoginScreen({ onStart }) {
  const [classe, setClasse] = useState('')
  const [eleve, setEleve] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    if (!classe.trim() || !eleve.trim()) return setError('Remplis les deux champs !')
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ classe, eleve })
      })
      const data = await res.json()
      if (data.error) { setError(data.error); setLoading(false); return }
      onStart(data)
    } catch {
      setError('Erreur de connexion. Réessaie.')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">

      {/* Stars */}
      <div className="text-gold text-sm tracking-[6px] mb-6 animate-shimmer">✦ ✦ ✦</div>

      {/* Title */}
      <h1 className="font-serif text-4xl md:text-5xl text-parchment text-center leading-tight mb-2">
        L'Énigme du<br />Laboratoire Curie
      </h1>
      <p className="text-text-dim text-sm tracking-widest uppercase mb-10">
        Unlock · Maths 4ème · Paris 1898
      </p>

      {/* Narrative intro */}
      <div className="max-w-lg text-center text-sm text-gray-400 leading-relaxed mb-10 border border-gold/10 rounded-xl p-6 bg-navy/40">
        <span className="text-gold font-serif text-base">Paris, 26 décembre 1898.</span>
        <br /><br />
        Les carnets de recherche de Marie Curie ont disparu. Quelqu'un a dérobé la formule du Radium.
        L'Académie des Sciences vous mandate pour mener l'enquête.
        <br /><br />
        Résolvez les énigmes mathématiques laissées par Marie pour retrouver les carnets et confondre le coupable.
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4">
        <div>
          <label className="text-xs text-text-dim tracking-widest uppercase block mb-2">Ta classe</label>
          <input
            type="text"
            value={classe}
            onChange={e => setClasse(e.target.value)}
            placeholder="ex : 4ème A"
            className="w-full bg-navy border border-white/10 rounded-lg px-4 py-3 text-parchment text-sm focus:outline-none focus:border-gold/50 transition-colors placeholder:text-white/20"
            autoComplete="off"
          />
        </div>
        <div>
          <label className="text-xs text-text-dim tracking-widest uppercase block mb-2">Ton prénom et nom</label>
          <input
            type="text"
            value={eleve}
            onChange={e => setEleve(e.target.value)}
            placeholder="ex : Ada Lovelace"
            className="w-full bg-navy border border-white/10 rounded-lg px-4 py-3 text-parchment text-sm focus:outline-none focus:border-gold/50 transition-colors placeholder:text-white/20"
            autoComplete="off"
          />
        </div>

        {error && <p className="text-red-400 text-xs text-center">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gold text-night font-bold py-3 rounded-lg text-sm tracking-wider uppercase hover:bg-gold-dim transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-2"
        >
          {loading ? 'Connexion...' : 'Commencer l\'enquête →'}
        </button>
      </form>

      <p className="text-xs text-white/20 mt-8">
        5 salles · 15 énigmes · ~3 heures
      </p>
    </div>
  )
}
