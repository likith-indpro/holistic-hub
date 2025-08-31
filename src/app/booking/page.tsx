'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface TimeSlot {
  time: string
  available: boolean
  booked?: boolean
}

interface BookingForm {
  name: string
  mobile: string
  email: string
  remarks: string
}

export default function BookingPage() {
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedSlot, setSelectedSlot] = useState('')
  const [timeSlots, setTimeSlots] = useState<TimeSlot[]>([])
  const [showForm, setShowForm] = useState(false)
  const [bookingForm, setBookingForm] = useState<BookingForm>({
    name: '',
    mobile: '',
    email: '',
    remarks: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)

  // Generate time slots based on selected date
  useEffect(() => {
    if (selectedDate) {
      const date = new Date(selectedDate)
      const dayOfWeek = date.getDay()
      const isWeekend = dayOfWeek === 0 || dayOfWeek === 6

      let slots: TimeSlot[] = []

      if (isWeekend) {
        // Weekend: 5:00 AM - 10:00 PM (17 slots)
        for (let hour = 5; hour <= 21; hour++) {
          slots.push({
            time: `${hour.toString().padStart(2, '0')}:00`,
            available: true,
            booked: Math.random() > 0.8 // Random booking for demo
          })
        }
      } else {
        // Weekday: Morning (5:00-10:00) and Evening (20:00-22:00)
        // Morning slots
        for (let hour = 5; hour <= 9; hour++) {
          slots.push({
            time: `${hour.toString().padStart(2, '0')}:00`,
            available: true,
            booked: Math.random() > 0.8
          })
        }
        // Evening slots
        for (let hour = 20; hour <= 21; hour++) {
          slots.push({
            time: `${hour.toString().padStart(2, '0')}:00`,
            available: true,
            booked: Math.random() > 0.8
          })
        }
      }

      setTimeSlots(slots)
    }
  }, [selectedDate])

  const handleSlotSelect = (time: string) => {
    setSelectedSlot(time)
    setShowForm(true)
  }

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 2000))
      setShowConfirmation(true)
      setShowForm(false)
    } catch (error) {
      console.error('Booking failed:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const resetBooking = () => {
    setSelectedDate('')
    setSelectedSlot('')
    setShowForm(false)
    setShowConfirmation(false)
    setBookingForm({
      name: '',
      mobile: '',
      email: '',
      remarks: ''
    })
  }

  // Get minimum date (today)
  const today = new Date().toISOString().split('T')[0]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-blue-600">
              INDPRO Holistic Hub
            </Link>
            <Link href="/" className="text-gray-600 hover:text-gray-800">
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {!showConfirmation ? (
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
              Book Your Wellness Event Slot
            </h1>

            {/* Step 1: Date Selection */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Step 1: Select Date
              </h2>
              <input
                type="date"
                value={selectedDate}
                min={today}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full max-w-xs px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Step 2: Time Slot Selection */}
            {selectedDate && (
              <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">
                  Step 2: Select Time Slot
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot.time}
                      onClick={() => !slot.booked && handleSlotSelect(slot.time)}
                      disabled={slot.booked}
                      className={`p-3 rounded-md text-sm font-medium transition-colors ${
                        slot.booked
                          ? 'bg-red-100 text-red-800 cursor-not-allowed'
                          : selectedSlot === slot.time
                          ? 'bg-blue-600 text-white'
                          : 'bg-green-100 text-green-800 hover:bg-green-200'
                      }`}
                    >
                      {slot.time}
                      {slot.booked && (
                        <div className="text-xs mt-1">Booked</div>
                      )}
                    </button>
                  ))}
                </div>
                <div className="mt-4 flex items-center space-x-4 text-sm">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-green-100 rounded mr-2"></div>
                    <span>Available</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-red-100 rounded mr-2"></div>
                    <span>Booked</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-blue-600 rounded mr-2"></div>
                    <span>Selected</span>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Booking Form */}
            {showForm && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">
                  Step 3: Your Details
                </h2>
                <div className="mb-4 p-3 bg-blue-50 rounded-md">
                  <p className="text-sm text-blue-800">
                    <strong>Selected:</strong> {selectedDate} at {selectedSlot}
                  </p>
                </div>
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={bookingForm.name}
                      onChange={(e) => setBookingForm({...bookingForm, name: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={bookingForm.mobile}
                      onChange={(e) => setBookingForm({...bookingForm, mobile: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={bookingForm.email}
                      onChange={(e) => setBookingForm({...bookingForm, email: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Remarks (Event type, special requirements, etc.)
                    </label>
                    <textarea
                      rows={3}
                      value={bookingForm.remarks}
                      onChange={(e) => setBookingForm({...bookingForm, remarks: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Please describe your event type and any special requirements..."
                    />
                  </div>
                  <div className="flex space-x-3">
                    <button
                      type="button"
                      onClick={() => setShowForm(false)}
                      className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
                    >
                      {isSubmitting ? 'Booking...' : 'Confirm Booking'}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        ) : (
          /* Confirmation Page */
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h1 className="text-3xl font-bold text-green-600 mb-4">
                Booking Confirmed!
              </h1>
              <div className="text-gray-600 mb-6">
                <p className="mb-2">Your wellness event slot has been successfully booked.</p>
                <div className="bg-gray-50 p-4 rounded-md text-left">
                  <p><strong>Date:</strong> {selectedDate}</p>
                  <p><strong>Time:</strong> {selectedSlot}</p>
                  <p><strong>Name:</strong> {bookingForm.name}</p>
                  <p><strong>Email:</strong> {bookingForm.email}</p>
                  {bookingForm.remarks && (
                    <p><strong>Remarks:</strong> {bookingForm.remarks}</p>
                  )}
                </div>
              </div>
              <p className="text-sm text-gray-500 mb-6">
                A confirmation email has been sent to {bookingForm.email}
              </p>
              <div className="space-x-3">
                <button
                  onClick={resetBooking}
                  className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Book Another Slot
                </button>
                <Link
                  href="/"
                  className="inline-block px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
                >
                  Back to Home
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
