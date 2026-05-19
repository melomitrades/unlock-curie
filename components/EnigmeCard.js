'use client'
import { useState } from 'react'

function formatText(text) {
  return text.split('\n').map((line, i) => {
    const parts = line.split(/\*\*(.*?)\*\*/g)
    return (
      <span key={i}>
        {parts.map((part, j) =>
          j % 2 === 1 ? <strong key={j} className="text-gold font-bold">{part}</strong> : part
        )}
        {i < text.split('\n').length - 1 && <br />}
      </span>
    )
  })
}

export default function EnigmeCard({ enigme, sessionId, solved, onSolved }) {
  const [open, setOpen] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [showSolution, setShowSolution] = useState(false)

  async function handleHint() {
    setShowHint(true)
    await fetch('/api/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId, enigmeId: enigme.id, viewedHint: true })
    })
  }

  async function handleSolution() {
    setShowSolution(true)
    if (!solved) {
      await fetch('/api/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, enigmeId: enigme.id })
      })
      onSolved(enigme.id)
    }
  }

  return (
    <div className={`border rounded-xl overflow-hidden transition-all ${solved ? 'border-green-500/30 bg-green-950/10' : 'border-white/10 bg-navy/40'}`}>

      {/* Header */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-white/5 transition-colors"
      >
        <span className={`text-xs px-2 py-0.5 rounded font-bold ${enigme.niveau === 'difficile' ? 'bg-orange-950/60 text-orange-300' : 'bg-emerald-950/60 text-emerald-300'}`}>
          {enigme.niveau}
        </span>
        <span className="text-sm font-bold text-parchment flex-1">{enigme.label}</span>
        <span className="text-xs text-text-dim italic">{enigme.theme}</span>
        {solved && <span className="text-green-400 text-xs ml-2">✓</span>}
        <span className="text-white/30 text-xs ml-1">{open ? '▲' : '▼'}</span>
      </button>

      {/* Body */}
      {open && (
        <div className="px-4 pb-4 pt-1 border-t border-white/5 animate-fadeIn">

          {/* Enonce */}
          <div className="text-sm text-gray-300 leading-relaxed mb-4 bg-night/60 rounded-lg p-3 border border-white/5">
            {formatText(enigme.enonce)}
          </div>

          {/* Question */}
          <p className="text-sm font-bold text-parchment mb-4">
            ❓ {enigme.question}
          </p>

          {/* Buttons */}
          <div className="flex gap-2 flex-wrap">
            {!showHint && !showSolution && (
              <button
                onClick={handleHint}
                className="text-xs border border-white/10 text-text-dim px-3 py-1.5 rounded-lg hover:bg-white/5 transition-colors"
              >
                💡 Indice
              </button>
            )}
            <button
              onClick={handleSolution}
              className="text-xs border border-gold/30 text-gold px-3 py-1.5 rounded-lg hover:bg-gold/10 transition-colors"
            >
              {showSolution ? 'Solution affichée' : 'Voir la solution'}
            </button>
          </div>

          {/* Hint */}
          {showHint && !showSolution && (
            <div className="mt-3 bg-amber-950/30 border border-amber-500/20 rounded-lg p-3 text-xs text-amber-200">
              💡 {enigme.indice}
            </div>
          )}

          {/* Solution */}
          {showSolution && (
            <div className="mt-3 bg-emerald-950/30 border border-emerald-500/20 rounded-lg p-3 animate-fadeIn">
              <p className="text-xs font-bold text-emerald-300 mb-2">✅ Solution :</p>
              <pre className="text-xs text-emerald-100 whitespace-pre-wrap font-sans leading-relaxed">
                {enigme.solution.calcul}
              </pre>
              <p className="text-xs text-emerald-200 mt-2 font-bold">→ {enigme.solution.reponse}</p>
              <p className="text-xs text-emerald-400/70 mt-2 italic">{enigme.solution.explication}</p>
              <div className="mt-3 text-center">
                <span className="text-xs text-text-dim">Code partiel :</span>
                <span className="ml-2 font-serif text-lg text-gold tracking-widest">{enigme.solution.codePartiel}</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
