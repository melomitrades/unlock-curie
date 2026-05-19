'use client'
import { useState } from 'react'
import EnigmeCard from './EnigmeCard'

export default function RoomView({ room, sessionId, unlockedRooms, solvedEnigmes, onUnlock, onSolvedEnigme }) {
  const [code, setCode] = useState('')
  const [status, setStatus] = useState('idle') // idle | loading | error | success
  const [attempts, setAttempts] = useState(0)
  const isUnlocked = unlockedRooms.includes(room.id)

  async function handleVerify() {
    if (code.length !== 6) return
    setStatus('loading')
    try {
      const res = await fetch('/api/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, roomId: room.id, code })
      })
      const data = await res.json()
      if (data.correct) {
        setStatus('success')
        onUnlock(room.id)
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

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 animate-fadeIn">

      {/* Room header */}
      <div className="mb-6">
        <p className="text-xs text-gold tracking-widest uppercase mb-1">Salle {room.id}</p>
        <h2 className="font-serif text-2xl text-parchment mb-2">{room.title}</h2>
        <p className="text-sm text-gray-400 italic leading-relaxed border-l-2 border-gold/20 pl-3">
          {room.ambiance}
        </p>
      </div>

      {/* Enigmes */}
      <div className="space-y-3 mb-8">
        <p className="text-xs text-text-dim tracking-widest uppercase">Résous les énigmes</p>
        {room.enigmes.map(enigme => (
          <EnigmeCard
            key={enigme.id}
            enigme={enigme}
            sessionId={sessionId}
            solved={solvedEnigmes.includes(enigme.id)}
            onSolved={onSolvedEnigme}
          />
        ))}
      </div>

      {/* Code input */}
      <div className={`border rounded-xl p-5 transition-all ${isUnlocked ? 'border-green-500/40 bg-green-950/15' : 'border-gold/20 bg-navy/60'}`}>
        {isUnlocked ? (
          <div className="text-center">
            <div className="text-2xl mb-2">🔓</div>
            <p className="text-green-400 font-bold text-sm mb-1">Salle déverrouillée !</p>
            <p className="font-serif text-gold text-2xl tracking-[0.4rem]">{room.code}</p>
            {room.id < 5 && (
              <p className="text-xs text-text-dim mt-3">Passe à la salle suivante →</p>
            )}
          </div>
        ) : (
          <>
            <p className="text-xs text-text-dim tracking-widest uppercase mb-3 text-center">
              🔐 Code de la salle ({6} chiffres)
            </p>
            <input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={6}
              value={code}
              onChange={e => setCode(e.target.value.replace(/\D/g, ''))}
              onKeyDown={e => e.key === 'Enter' && handleVerify()}
              placeholder="000000"
              className={`code-input ${status === 'error' ? 'error' : ''} ${status === 'success' ? 'success' : ''}`}
            />
            {status === 'error' && (
              <p className="text-red-400 text-xs text-center mt-2">
                Code incorrect {attempts > 1 ? `(${attempts} essais)` : ''} — vérifie tes calculs !
              </p>
            )}
            {attempts >= 3 && (
              <p className="text-amber-400/70 text-xs text-center mt-1">
                💡 Utilise les boutons "Voir la solution" si besoin
              </p>
            )}
            <button
              onClick={handleVerify}
              disabled={code.length !== 6 || status === 'loading'}
              className="w-full mt-3 bg-gold/10 hover:bg-gold/20 border border-gold/30 text-gold text-sm font-bold py-2.5 rounded-lg transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {status === 'loading' ? 'Vérification...' : 'Vérifier le code →'}
            </button>
          </>
        )}
      </div>
    </div>
  )
}
