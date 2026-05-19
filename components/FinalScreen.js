'use client'
import { useState } from 'react'
import { FINAL_NARRATIVE } from '../lib/gameData'

export default function FinalScreen({ sessionId, onComplete }) {
  const [code, setCode] = useState('')
  const [status, setStatus] = useState('idle')
  const [attempts, setAttempts] = useState(0)
  const [won, setWon] = useState(false)
  const [showNarrative, setShowNarrative] = useState(false)

  async function handleVerify() {
    if (!code.trim()) return
    setStatus('loading')
    try {
      const res = await fetch('/api/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, roomId: 'final', code })
      })
      const data = await res.json()
      if (data.correct) {
        setStatus('success')
        setWon(true)
        setTimeout(() => setShowNarrative(true), 1000)
        onComplete()
      } else {
        setStatus('error')
        setAttempts(a => a + 1)
        setCode('')
        setTimeout(() => setStatus('idle'), 800)
      }
    } catch {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 800)
    }
  }

  if (won && showNarrative) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-10 animate-fadeIn text-center">
        <div className="text-4xl mb-4">🏆</div>
        <h2 className="font-serif text-3xl text-gold mb-2">Enquête résolue !</h2>
        <p className="text-text-dim text-sm mb-8">Tu as résolu toutes les énigmes du Laboratoire Curie.</p>
        <div className="border border-gold/20 rounded-xl p-6 bg-navy/60 text-left">
          <pre className="font-serif text-sm text-parchment/90 leading-relaxed whitespace-pre-wrap">
            {FINAL_NARRATIVE}
          </pre>
        </div>
        <p className="text-xs text-text-dim mt-8">
          Félicitations ! Montre ce message à ton professeur. 🎉
        </p>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 animate-fadeIn">
      <div className="text-center mb-8">
        <div className="text-3xl mb-3">⭐</div>
        <h2 className="font-serif text-2xl text-parchment mb-2">Le Coffre Final</h2>
        <p className="text-sm text-gray-400 italic leading-relaxed max-w-md mx-auto">
          Les carnets sont là, devant vous. Le coffre demande le nom du coupable.
          Chaque salle vous a laissé un indice. Assemblez-les pour former le mot final.
        </p>
      </div>

      <div className="border border-gold/20 rounded-xl p-5 bg-navy/60 mb-6">
        <p className="text-xs text-text-dim mb-4 text-center tracking-widest uppercase">Indices des salles</p>
        <div className="grid grid-cols-5 gap-2 mb-4">
          {[
            { salle: 'I', lettre: 'P' },
            { salle: 'II', lettre: 'I' },
            { salle: 'III', lettre: 'E' },
            { salle: 'IV', lettre: 'R' },
            { salle: 'V', lettre: 'R' },
          ].map(({ salle, lettre }) => (
            <div key={salle} className="text-center bg-night/60 rounded-lg py-2 border border-white/5">
              <p className="text-xs text-text-dim">Salle {salle}</p>
              <p className="font-serif text-xl text-gold">?</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-center text-text-dim italic">
          Regarde la dernière lettre de chaque code de salle...
        </p>
      </div>

      {won ? (
        <div className="text-center py-6">
          <p className="text-gold font-serif text-2xl animate-shimmer">Bravo... 🔓</p>
        </div>
      ) : (
        <div className="border border-gold/20 rounded-xl p-5 bg-navy/60">
          <p className="text-xs text-text-dim tracking-widest uppercase mb-3 text-center">
            🔐 Nom du coupable (en majuscules)
          </p>
          <input
            type="text"
            value={code}
            onChange={e => setCode(e.target.value.toUpperCase())}
            onKeyDown={e => e.key === 'Enter' && handleVerify()}
            placeholder="??????"
            maxLength={10}
            className={`code-input text-2xl ${status === 'error' ? 'error' : ''}`}
            style={{ letterSpacing: '0.5rem' }}
          />
          {status === 'error' && (
            <p className="text-red-400 text-xs text-center mt-2">
              Ce n'est pas le bon nom... Relis les indices ! ({attempts} essai{attempts > 1 ? 's' : ''})
            </p>
          )}
          <button
            onClick={handleVerify}
            disabled={!code.trim() || status === 'loading'}
            className="w-full mt-3 bg-gold/10 hover:bg-gold/20 border border-gold/30 text-gold text-sm font-bold py-2.5 rounded-lg transition-colors disabled:opacity-40"
          >
            {status === 'loading' ? 'Vérification...' : 'Accuser le coupable →'}
          </button>
        </div>
      )}
    </div>
  )
}
