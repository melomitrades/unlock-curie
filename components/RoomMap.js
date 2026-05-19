'use client'

const ROMAN = ['I', 'II', 'III', 'IV', 'V']

export default function RoomMap({ rooms, unlockedRooms, currentRoom, onSelectRoom }) {
  return (
    <div className="bg-navy/60 border-b border-white/5 px-4 py-3">
      <div className="flex items-center justify-center gap-2 max-w-2xl mx-auto">
        {rooms.map((room, i) => {
          const unlocked = unlockedRooms.includes(room.id)
          const active = currentRoom === room.id
          const accessible = i === 0 || unlockedRooms.includes(rooms[i - 1].id)

          return (
            <div key={room.id} className="flex items-center gap-2">
              <button
                onClick={() => accessible && onSelectRoom(room.id)}
                disabled={!accessible}
                className={`
                  flex flex-col items-center px-3 py-2 rounded-lg text-xs transition-all
                  ${active ? 'bg-gold text-night font-bold' : ''}
                  ${!active && unlocked ? 'text-gold/80 hover:bg-white/5 cursor-pointer' : ''}
                  ${!active && !unlocked && accessible ? 'text-white/40 hover:bg-white/5 cursor-pointer' : ''}
                  ${!accessible ? 'text-white/20 cursor-not-allowed' : ''}
                `}
                title={room.title}
              >
                <span className="font-serif text-base leading-none">{ROMAN[i]}</span>
                <span className="mt-0.5 text-[9px] tracking-wide hidden sm:block">
                  {unlocked ? '✓' : accessible ? '?' : '🔒'}
                </span>
              </button>
              {i < rooms.length - 1 && (
                <span className="text-white/10 text-xs">—</span>
              )}
            </div>
          )
        })}

        {/* Final code indicator */}
        <div className="flex items-center gap-2">
          <span className="text-white/10 text-xs">—</span>
          <div className={`flex flex-col items-center px-3 py-2 rounded-lg text-xs ${unlockedRooms.length === rooms.length ? 'text-gold/80' : 'text-white/20'}`}>
            <span className="font-serif text-base leading-none">★</span>
            <span className="mt-0.5 text-[9px] tracking-wide hidden sm:block">Final</span>
          </div>
        </div>
      </div>
    </div>
  )
}
