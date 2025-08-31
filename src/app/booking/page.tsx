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
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-white shadow-sm relative z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <span className="text-2xl font-bold text-gray-800">INDPRO Holistic Hub</span>
            </Link>
            <div className="hidden md:flex items-center space-x-6">
              <Link href="/rules" className="text-gray-600 hover:text-blue-600 transition-colors">Guidelines</Link>
              <Link href="/admin" className="text-gray-600 hover:text-blue-600 transition-colors">Admin</Link>
              <Link href="/" className="text-gray-600 hover:text-blue-600 transition-colors flex items-center">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                </svg>
                Back to Home
              </Link>
            </div>
            <Link href="/" className="md:hidden text-gray-600 hover:text-blue-600 transition-colors flex items-center">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
              </svg>
              Back to Home
            </Link>
          </div>
        </div>
      </nav>

      {!showConfirmation ? (
        <>
          {/* Hero Section */}
          <section className="relative bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-16">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-purple-600/5"></div>
            <div className="relative container mx-auto px-4">
              <div className="text-center max-w-4xl mx-auto">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
                  Book Your
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Wellness Slot</span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Choose your perfect time slot and begin your journey to wellness and tranquility
                </p>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute top-16 left-10 w-16 h-16 bg-blue-200 rounded-full opacity-20 animate-pulse"></div>
            <div className="absolute bottom-16 right-10 w-24 h-24 bg-purple-200 rounded-full opacity-20 animate-pulse delay-1000"></div>
          </section>

          <div className="container mx-auto px-4 py-12">
            <div className="max-w-4xl mx-auto space-y-8">
              
              {/* Step 1: Date Selection */}
              <section className="card-hover">
                <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mr-4">
                      <span className="text-white font-bold text-lg">1</span>
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-800">Select Date</h2>
                      <p className="text-gray-600">Choose your preferred date for the wellness session</p>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <input
                      type="date"
                      value={selectedDate}
                      min={today}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg font-medium"
                    />
                    {selectedDate && (
                      <div className="bg-blue-50 px-4 py-2 rounded-xl">
                        <span className="text-blue-800 font-medium">
                          {new Date(selectedDate).toLocaleDateString('en-US', { 
                            weekday: 'long', 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                          })}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </section>

              {/* Step 2: Time Slot Selection */}
              {selectedDate && (
                <section className="card-hover animate-fadeInUp">
                  <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
                    <div className="flex items-center mb-6">
                      <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-green-700 rounded-2xl flex items-center justify-center mr-4">
                        <span className="text-white font-bold text-lg">2</span>
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-gray-800">Select Time Slot</h2>
                        <p className="text-gray-600">Pick an available 1-hour time slot for your session</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 mb-6">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot.time}
                          onClick={() => !slot.booked && handleSlotSelect(slot.time)}
                          disabled={slot.booked}
                          className={`p-4 rounded-xl text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                            slot.booked
                              ? 'bg-red-100 text-red-800 cursor-not-allowed opacity-60'
                              : selectedSlot === slot.time
                              ? 'bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-lg'
                              : 'bg-green-100 text-green-800 hover:bg-green-200 hover:shadow-md'
                          }`}
                        >
                          <div className="text-base font-bold">{slot.time}</div>
                          <div className="text-xs mt-1">
                            {slot.booked ? 'Booked' : 'Available'}
                          </div>
                        </button>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-center space-x-6 text-sm">
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-green-100 rounded-lg mr-2"></div>
                        <span className="text-gray-600">Available</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-red-100 rounded-lg mr-2"></div>
                        <span className="text-gray-600">Booked</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg mr-2"></div>
                        <span className="text-gray-600">Selected</span>
                      </div>
                    </div>
                  </div>
                </section>
              )}

              {/* Step 3: Booking Form */}
              {showForm && (
                <section className="card-hover animate-fadeInUp">
                  <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
                    <div className="flex items-center mb-6">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-purple-700 rounded-2xl flex items-center justify-center mr-4">
                        <span className="text-white font-bold text-lg">3</span>
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-gray-800">Your Details</h2>
                        <p className="text-gray-600">Please provide your information to complete the booking</p>
                      </div>
                    </div>
                    
                    <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl border border-blue-100">
                      <div className="flex items-center">
                        <svg className="w-5 h-5 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span className="text-blue-800 font-semibold">
                          Selected: {selectedDate} at {selectedSlot}
                        </span>
                      </div>
                    </div>
                    
                    <form onSubmit={handleFormSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={bookingForm.name}
                            onChange={(e) => setBookingForm({...bookingForm, name: e.target.value})}
                            className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                            placeholder="Enter your full name"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Mobile Number *
                          </label>
                          <input
                            type="tel"
                            required
                            value={bookingForm.mobile}
                            onChange={(e) => setBookingForm({...bookingForm, mobile: e.target.value})}
                            className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                            placeholder="+1 (555) 123-4567"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={bookingForm.email}
                          onChange={(e) => setBookingForm({...bookingForm, email: e.target.value})}
                          className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                          placeholder="your.email@example.com"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Event Details & Remarks
                        </label>
                        <textarea
                          rows={4}
                          value={bookingForm.remarks}
                          onChange={(e) => setBookingForm({...bookingForm, remarks: e.target.value})}
                          className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-none"
                          placeholder="Please describe your event type, special requirements, or any additional information..."
                        />
                      </div>
                      
                      <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <button
                          type="button"
                          onClick={() => setShowForm(false)}
                          className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:border-gray-400 hover:bg-gray-50 transition-all font-semibold"
                        >
                          Back to Slots
                        </button>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 font-semibold disabled:opacity-50 disabled:transform-none"
                        >
                          {isSubmitting ? (
                            <div className="flex items-center justify-center">
                              <div className="loading-spinner mr-2"></div>
                              Processing...
                            </div>
                          ) : (
                            'Confirm Booking'
                          )}
                        </button>
                      </div>
                    </form>
                  </div>
                </section>
              )}
            </div>
          </div>
        </>
      ) : (
        /* Confirmation Page */
        <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 flex items-center justify-center py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <div className="bg-white rounded-3xl shadow-2xl p-8 lg:p-12 text-center border border-gray-100">
                <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                
                <h1 className="text-4xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                    Booking Confirmed!
                  </span>
                </h1>
                
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  Your wellness event slot has been successfully reserved. Get ready for your transformative experience!
                </p>
                
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-2xl text-left mb-8">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Booking Details</h3>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <svg className="w-5 h-5 text-blue-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span><strong>Date:</strong> {new Date(selectedDate).toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}</span>
                    </div>
                    <div className="flex items-center">
                      <svg className="w-5 h-5 text-purple-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span><strong>Time:</strong> {selectedSlot}</span>
                    </div>
                    <div className="flex items-center">
                      <svg className="w-5 h-5 text-green-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      <span><strong>Name:</strong> {bookingForm.name}</span>
                    </div>
                    <div className="flex items-center">
                      <svg className="w-5 h-5 text-indigo-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <span><strong>Email:</strong> {bookingForm.email}</span>
                    </div>
                    {bookingForm.remarks && (
                      <div className="flex items-start">
                        <svg className="w-5 h-5 text-orange-600 mr-3 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <span><strong>Details:</strong> {bookingForm.remarks}</span>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="bg-blue-50 p-4 rounded-2xl mb-8">
                  <div className="flex items-center justify-center text-blue-800">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span className="font-medium">Confirmation email sent to {bookingForm.email}</span>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={resetBooking}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 font-semibold"
                  >
                    Book Another Slot
                  </button>
                  <Link
                    href="/"
                    className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:border-blue-600 hover:text-blue-600 transition-colors font-semibold text-center"
                  >
                    Back to Home
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
