interface TimeSlot {
  time: string
  available: boolean
  booked?: boolean
  locked?: boolean
}

interface TimeSlotGridProps {
  slots: TimeSlot[]
  selectedSlot?: string
  onSlotSelect?: (time: string) => void
  mode?: 'booking' | 'admin'
  onSlotAction?: (time: string, action: string) => void
}

export default function TimeSlotGrid({ 
  slots, 
  selectedSlot, 
  onSlotSelect, 
  mode = 'booking',
  onSlotAction 
}: TimeSlotGridProps) {
  const handleSlotClick = (slot: TimeSlot) => {
    if (mode === 'booking') {
      if (!slot.booked && !slot.locked && onSlotSelect) {
        onSlotSelect(slot.time)
      }
    } else if (mode === 'admin') {
      if (onSlotAction) {
        if (slot.locked) {
          onSlotAction(slot.time, 'unlock')
        } else if (slot.available) {
          onSlotAction(slot.time, 'lock')
        }
      }
    }
  }

  const getSlotClassName = (slot: TimeSlot) => {
    const baseClasses = 'p-3 rounded-md text-sm font-medium transition-colors'
    
    if (slot.locked) {
      return `${baseClasses} bg-red-100 text-red-800 cursor-pointer hover:bg-red-200`
    }
    
    if (slot.booked) {
      return `${baseClasses} bg-blue-100 text-blue-800 ${mode === 'booking' ? 'cursor-not-allowed' : 'cursor-default'}`
    }
    
    if (selectedSlot === slot.time) {
      return `${baseClasses} bg-blue-600 text-white`
    }
    
    return `${baseClasses} bg-green-100 text-green-800 cursor-pointer hover:bg-green-200`
  }

  const getSlotStatus = (slot: TimeSlot) => {
    if (slot.locked) return 'Locked'
    if (slot.booked) return 'Booked'
    return 'Available'
  }

  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {slots.map((slot) => (
          <button
            key={slot.time}
            onClick={() => handleSlotClick(slot)}
            disabled={mode === 'booking' && (slot.booked || slot.locked)}
            className={getSlotClassName(slot)}
          >
            {slot.time}
            <div className="text-xs mt-1">
              {getSlotStatus(slot)}
            </div>
          </button>
        ))}
      </div>
      
      <div className="mt-4 flex items-center space-x-4 text-sm">
        <div className="flex items-center">
          <div className="w-3 h-3 bg-green-100 rounded mr-2"></div>
          <span>Available</span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 bg-blue-100 rounded mr-2"></div>
          <span>Booked</span>
        </div>
        {mode === 'admin' && (
          <div className="flex items-center">
            <div className="w-3 h-3 bg-red-100 rounded mr-2"></div>
            <span>Locked</span>
          </div>
        )}
        {selectedSlot && (
          <div className="flex items-center">
            <div className="w-3 h-3 bg-blue-600 rounded mr-2"></div>
            <span>Selected</span>
          </div>
        )}
      </div>
    </div>
  )
}
