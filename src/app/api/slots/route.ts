import { NextRequest, NextResponse } from 'next/server'

interface SlotStatus {
  date: string
  time: string
  status: 'available' | 'booked' | 'locked'
}

// Simulated locked slots storage (in production, use a real database)
let lockedSlots: { date: string; time: string }[] = []

// Generate available time slots for a given date
function generateTimeSlots(date: string) {
  const dateObj = new Date(date)
  const dayOfWeek = dateObj.getDay()
  const isWeekend = dayOfWeek === 0 || dayOfWeek === 6

  const slots: string[] = []

  if (isWeekend) {
    // Weekend: 5:00 AM - 10:00 PM (17 slots)
    for (let hour = 5; hour <= 21; hour++) {
      slots.push(`${hour.toString().padStart(2, '0')}:00`)
    }
  } else {
    // Weekday: Morning (5:00-10:00) and Evening (20:00-22:00)
    // Morning slots
    for (let hour = 5; hour <= 9; hour++) {
      slots.push(`${hour.toString().padStart(2, '0')}:00`)
    }
    // Evening slots
    for (let hour = 20; hour <= 21; hour++) {
      slots.push(`${hour.toString().padStart(2, '0')}:00`)
    }
  }

  return slots
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const date = searchParams.get('date')

  if (!date) {
    return NextResponse.json({
      success: false,
      error: 'Date parameter is required'
    }, { status: 400 })
  }

  try {
    // Get all possible time slots for the date
    const timeSlots = generateTimeSlots(date)

    // Get bookings for this date (simulated - in production, query database)
    const bookedSlots = ['09:00', '20:00'] // Simulated booked slots

    // Get locked slots for this date
    const lockedSlotsForDate = lockedSlots
      .filter(slot => slot.date === date)
      .map(slot => slot.time)

    // Create slot status array
    const slotStatuses: SlotStatus[] = timeSlots.map(time => {
      let status: 'available' | 'booked' | 'locked' = 'available'
      
      if (lockedSlotsForDate.includes(time)) {
        status = 'locked'
      } else if (bookedSlots.includes(time)) {
        status = 'booked'
      }

      return {
        date,
        time,
        status
      }
    })

    return NextResponse.json({
      success: true,
      data: slotStatuses
    })

  } catch (error) {
    console.error('Slots fetch error:', error)
    return NextResponse.json({
      success: false,
      error: 'Internal server error'
    }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { date, time, action } = body

    if (!date || !time || !action) {
      return NextResponse.json({
        success: false,
        error: 'Missing required fields: date, time, action'
      }, { status: 400 })
    }

    if (action === 'lock') {
      // Add to locked slots
      const existingLock = lockedSlots.find(
        slot => slot.date === date && slot.time === time
      )
      
      if (!existingLock) {
        lockedSlots.push({ date, time })
      }
    } else if (action === 'unlock') {
      // Remove from locked slots
      lockedSlots = lockedSlots.filter(
        slot => !(slot.date === date && slot.time === time)
      )
    } else {
      return NextResponse.json({
        success: false,
        error: 'Invalid action. Use "lock" or "unlock"'
      }, { status: 400 })
    }

    return NextResponse.json({
      success: true,
      message: `Slot ${action}ed successfully`
    })

  } catch (error) {
    console.error('Slot management error:', error)
    return NextResponse.json({
      success: false,
      error: 'Internal server error'
    }, { status: 500 })
  }
}
