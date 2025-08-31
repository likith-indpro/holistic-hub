import { NextRequest, NextResponse } from 'next/server'

// In a real application, you would use a proper database
// For demo purposes, we'll simulate database operations

interface Booking {
  id: string
  date: string
  time: string
  name: string
  mobile: string
  email: string
  remarks: string
  status: 'confirmed' | 'cancelled'
  createdAt: string
}

// Simulated database (in production, use a real database)
let bookings: Booking[] = [
  {
    id: '1',
    date: '2025-09-01',
    time: '09:00',
    name: 'John Doe',
    mobile: '+1234567890',
    email: 'john@example.com',
    remarks: 'Yoga session for team building',
    status: 'confirmed',
    createdAt: new Date().toISOString()
  }
]

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const date = searchParams.get('date')
  const email = searchParams.get('email')

  let filteredBookings = bookings

  if (date) {
    filteredBookings = filteredBookings.filter(booking => booking.date === date)
  }

  if (email) {
    filteredBookings = filteredBookings.filter(booking => 
      booking.email.toLowerCase().includes(email.toLowerCase())
    )
  }

  return NextResponse.json({
    success: true,
    data: filteredBookings
  })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { date, time, name, mobile, email, remarks } = body

    // Validate required fields
    if (!date || !time || !name || !mobile || !email) {
      return NextResponse.json({
        success: false,
        error: 'Missing required fields'
      }, { status: 400 })
    }

    // Check if slot is already booked
    const existingBooking = bookings.find(
      booking => booking.date === date && booking.time === time && booking.status === 'confirmed'
    )

    if (existingBooking) {
      return NextResponse.json({
        success: false,
        error: 'This time slot is already booked'
      }, { status: 409 })
    }

    // Create new booking
    const newBooking: Booking = {
      id: Date.now().toString(),
      date,
      time,
      name,
      mobile,
      email,
      remarks: remarks || '',
      status: 'confirmed',
      createdAt: new Date().toISOString()
    }

    bookings.push(newBooking)

    // In a real application, you would send an email confirmation here
    // await sendConfirmationEmail(newBooking)

    return NextResponse.json({
      success: true,
      data: newBooking
    })

  } catch (error) {
    console.error('Booking creation error:', error)
    return NextResponse.json({
      success: false,
      error: 'Internal server error'
    }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, status } = body

    const bookingIndex = bookings.findIndex(booking => booking.id === id)
    
    if (bookingIndex === -1) {
      return NextResponse.json({
        success: false,
        error: 'Booking not found'
      }, { status: 404 })
    }

    bookings[bookingIndex].status = status

    return NextResponse.json({
      success: true,
      data: bookings[bookingIndex]
    })

  } catch (error) {
    console.error('Booking update error:', error)
    return NextResponse.json({
      success: false,
      error: 'Internal server error'
    }, { status: 500 })
  }
}
