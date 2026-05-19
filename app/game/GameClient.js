'use client'
import { useState } from 'react'
import { ROOMS } from '../../lib/gameData'
import LoginScreen from '../../components/LoginScreen'
import RoomMap from '../../components/RoomMap'
import RoomView from '../../components/RoomView'
import FinalScreen from '../../components/FinalScreen'

export default function GameClient() {
  const [session, setSession] = useState(null)
  const [currentRoom, setCurrentRoom] = useState(1)
  const [unlockedRooms, setUnlockedRooms] = useState([])
  const [solvedEnigmes, setSolvedEnigmes] = useState([])
  const [completed, setCompleted] = useState(false)

  function handleStart(data) {
    setSession(data)
    const unlocked = data.roomProgress
      .filter(r => r.unlocked_at)
      .map(r => r.room_id)
    setUnlockedRooms(unlocked)
    const solved = data.enigmeProgress
      .filter(e => e.solved_at)
      .map(e => e.enigme_id)
    setSolvedEnigmes(solved)
    // Navigate to first non-completed room
    const nextRoom = unlocked.length > 0 ? Math.min(unlocked.length + 1, 5) : 1
    setCurrentRoom(nextRoom)
  }

  function handleUnlock(roomId) {
    setUnlockedRooms(prev => prev.includes(roomId) ? prev : [...prev, roomId])
    // Auto-advance to next room
    if (roomId < 5) {
      setTimeout(() => setCurrentRoom(roomId + 1), 1200)
    }
  }

  if (!session) return <LoginScreen onStart={handleStart} />

  const showFinal = unlockedRooms.length === 5 && (currentRoom === 'final' || completed)
  const activeRoom = ROOMS.find(r => r.id === currentRoom)

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top bar */}
      <div className="border-b border-white/5 px-4 py-2 flex items-center justify-between bg-night/80 backdrop-blur-sm sticky top-0 z-10">
        <span className="font-serif text-sm text-gold">L'Énigme du Laboratoire Curie</span>
        <span className="text-xs text-text-dim">{session.eleve} · {session.classe}</span>
      </div>

      {/* Room navigation */}
      <RoomMap
        rooms={ROOMS}
        unlockedRooms={unlockedRooms}
        currentRoom={currentRoom}
        onSelectRoom={id => setCurrentRoom(id)}
      />

      {/* Final button when all rooms unlocked */}
      {unlockedRooms.length === 5 && currentRoom !== 'final' && (
        <div className="text-center py-3 bg-gold/5 border-b border-gold/10">
          <button
            onClick={() => setCurrentRoom('final')}
            className="text-xs text-gold border border-gold/30 px-4 py-1.5 rounded-full hover:bg-gold/10 transition-colors"
          >
            ⭐ Accéder au Code Final
          </button>
        </div>
      )}

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {currentRoom === 'final' ? (
          <FinalScreen
            sessionId={session.sessionId}
            onComplete={() => setCompleted(true)}
          />
        ) : activeRoom ? (
          <RoomView
            key={currentRoom}
            room={activeRoom}
            sessionId={session.sessionId}
            unlockedRooms={unlockedRooms}
            solvedEnigmes={solvedEnigmes}
            onUnlock={handleUnlock}
            onSolvedEnigme={id => setSolvedEnigmes(prev => prev.includes(id) ? prev : [...prev, id])}
          />
        ) : null}
      </div>
    </div>
  )
}
