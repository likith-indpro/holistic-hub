'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface Booking {
  id: string
  date: string
  time: string
  name: string
  mobile: string
  email: string
  remarks: string
  status: 'confirmed' | 'cancelled'
}

interface SlotStatus {
  date: string
  time: string
  status: 'available' | 'booked' | 'locked'
  booking?: Booking
}

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [activeTab, setActiveTab] = useState('bookings')
  const [bookings, setBookings] = useState<Booking[]>([])
  const [slotStatuses, setSlotStatuses] = useState<SlotStatus[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [dateFilter, setDateFilter] = useState('')

  // Sample data
  useEffect(() => {
    // Check authentication
    const isAuth = localStorage.getItem('admin_authenticated') === 'true'
    if (!isAuth) {
      window.location.href = '/admin'
      return
    }
    setIsAuthenticated(true)

    // Sample bookings data
    const sampleBookings: Booking[] = [
      {
        id: '1',
        date: '2025-09-01',
        time: '09:00',
        name: 'John Doe',
        mobile: '+1234567890',
        email: 'john@example.com',
        remarks: 'Yoga session for team building',
        status: 'confirmed'
      },
      {
        id: '2',
        date: '2025-09-01',
        time: '20:00',
        name: 'Jane Smith',
        mobile: '+1234567891',
        email: 'jane@example.com',
        remarks: 'Meditation workshop',
        status: 'confirmed'
      },
      {
        id: '3',
        date: '2025-09-02',
        time: '07:00',
        name: 'Bob Johnson',
        mobile: '+1234567892',
        email: 'bob@example.com',
        remarks: 'Personal wellness consultation',
        status: 'confirmed'
      }
    ]
    setBookings(sampleBookings)

    // Generate slot statuses for the next 7 days
    const slots: SlotStatus[] = []
    for (let i = 0; i < 7; i++) {
      const date = new Date()
      date.setDate(date.getDate() + i)
      const dateStr = date.toISOString().split('T')[0]
      const dayOfWeek = date.getDay()
      const isWeekend = dayOfWeek === 0 || dayOfWeek === 6

      if (isWeekend) {
        // Weekend slots: 5:00 AM - 10:00 PM
        for (let hour = 5; hour <= 21; hour++) {
          const timeStr = `${hour.toString().padStart(2, '0')}:00`
          const booking = sampleBookings.find(b => b.date === dateStr && b.time === timeStr)
          slots.push({
            date: dateStr,
            time: timeStr,
            status: booking ? 'booked' : 'available',
            booking
          })
        }
      } else {
        // Weekday slots: Morning (5:00-10:00) and Evening (20:00-22:00)
        for (let hour = 5; hour <= 9; hour++) {
          const timeStr = `${hour.toString().padStart(2, '0')}:00`
          const booking = sampleBookings.find(b => b.date === dateStr && b.time === timeStr)
          slots.push({
            date: dateStr,
            time: timeStr,
            status: booking ? 'booked' : 'available',
            booking
          })
        }
        for (let hour = 20; hour <= 21; hour++) {
          const timeStr = `${hour.toString().padStart(2, '0')}:00`
          const booking = sampleBookings.find(b => b.date === dateStr && b.time === timeStr)
          slots.push({
            date: dateStr,
            time: timeStr,
            status: booking ? 'booked' : 'available',
            booking
          })
        }
      }
    }
    setSlotStatuses(slots)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('admin_authenticated')
    window.location.href = '/admin'
  }

  const toggleSlotLock = (date: string, time: string) => {
    setSlotStatuses(prev => prev.map(slot => {
      if (slot.date === date && slot.time === time) {
        return {
          ...slot,
          status: slot.status === 'locked' ? 'available' : 'locked'
        }
      }
      return slot
    }))
  }

  const cancelBooking = (bookingId: string) => {
    if (confirm('Are you sure you want to cancel this booking?')) {
      setBookings(prev => prev.map(booking => 
        booking.id === bookingId 
          ? { ...booking, status: 'cancelled' }
          : booking
      ))
      
      // Update slot status
      const booking = bookings.find(b => b.id === bookingId)
      if (booking) {
        setSlotStatuses(prev => prev.map(slot => {
          if (slot.date === booking.date && slot.time === booking.time) {
            return { ...slot, status: 'available', booking: undefined }
          }
          return slot
        }))
      }
    }
  }

  const filteredBookings = bookings.filter(booking => {
    const matchesSearch = 
      booking.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.mobile.includes(searchTerm)
    
    const matchesDate = !dateFilter || booking.date === dateFilter
    
    return matchesSearch && matchesDate
  })

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="loading-spinner"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm relative z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="text-2xl font-bold text-gray-800">INDPRO Holistic Hub</span>
            </Link>
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-2 bg-gradient-to-r from-indigo-50 to-purple-50 px-4 py-2 rounded-xl border border-indigo-100">
                <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-indigo-800 font-medium">Admin Dashboard</span>
              </div>
              <button
                onClick={handleLogout}
                className="text-gray-600 hover:text-red-600 transition-colors flex items-center"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        {/* Dashboard Header */}
        <div className="mb-8">
          <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                  Welcome to <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Admin Dashboard</span>
                </h1>
                <p className="text-gray-600">Manage bookings and slot availability for INDPRO Holistic Hub</p>
              </div>
              <div className="hidden lg:block">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl flex items-center justify-center">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-2 border border-gray-100">
            <nav className="flex space-x-2">
              <button
                onClick={() => setActiveTab('bookings')}
                className={`flex-1 py-3 px-6 rounded-xl font-semibold text-sm transition-all duration-300 flex items-center justify-center ${
                  activeTab === 'bookings'
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                }`}
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                All Bookings
              </button>
              <button
                onClick={() => setActiveTab('slots')}
                className={`flex-1 py-3 px-6 rounded-xl font-semibold text-sm transition-all duration-300 flex items-center justify-center ${
                  activeTab === 'slots'
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                }`}
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Slot Management
              </button>
            </nav>
          </div>
        </div>

        {/* Bookings Tab */}
        {activeTab === 'bookings' && (
          <div className="space-y-6">
            {/* Search and Filter */}
            <div className="card-hover">
              <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Search Bookings</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      </div>
                      <input
                        type="text"
                        placeholder="Search by name, email, or mobile..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Filter by Date</label>
                    <input
                      type="date"
                      value={dateFilter}
                      onChange={(e) => setDateFilter(e.target.value)}
                      className="px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Bookings Table */}
            <div className="card-hover">
              <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-800">Recent Bookings</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                          Date & Time
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                          User Details
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                          Remarks
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {filteredBookings.map((booking) => (
                        <tr key={booking.id} className="hover:bg-blue-50 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center mr-3">
                                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                              </div>
                              <div>
                                <div className="text-sm font-semibold text-gray-900">{booking.date}</div>
                                <div className="text-sm text-gray-600">{booking.time}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm font-semibold text-gray-900">{booking.name}</div>
                            <div className="text-sm text-gray-600">{booking.email}</div>
                            <div className="text-sm text-gray-600">{booking.mobile}</div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm text-gray-900 max-w-xs">
                              {booking.remarks || 'No remarks'}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                              booking.status === 'confirmed'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-red-100 text-red-800'
                            }`}>
                              <div className={`w-2 h-2 rounded-full mr-2 ${
                                booking.status === 'confirmed' ? 'bg-green-500' : 'bg-red-500'
                              }`}></div>
                              {booking.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            {booking.status === 'confirmed' && (
                              <button
                                onClick={() => cancelBooking(booking.id)}
                                className="text-red-600 hover:text-red-800 hover:bg-red-50 px-3 py-1 rounded-lg transition-all duration-200"
                              >
                                Cancel
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Slot Management Tab */}
        {activeTab === 'slots' && (
          <div className="space-y-6">
            {/* Instructions */}
            <div className="card-hover">
              <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Slot Management (Next 7 Days)</h3>
                    <p className="text-gray-600">
                      Click on available slots to lock/unlock them. Locked slots won't be available for booking.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Slot Calendar */}
            <div className="grid gap-6">
              {Array.from(new Set(slotStatuses.map(s => s.date))).map(date => {
                const dateSlots = slotStatuses.filter(s => s.date === date)
                const dateObj = new Date(date)
                const dayName = dateObj.toLocaleDateString('en-US', { weekday: 'long' })
                
                return (
                  <div key={date} className="card-hover">
                    <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100">
                      <div className="flex items-center mb-6">
                        <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center mr-4">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold text-gray-800">{dayName}</h3>
                          <p className="text-gray-600">{dateObj.toLocaleDateString()}</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 mb-6">
                        {dateSlots.map(slot => (
                          <button
                            key={`${slot.date}-${slot.time}`}
                            onClick={() => slot.status === 'available' || slot.status === 'locked' 
                              ? toggleSlotLock(slot.date, slot.time) 
                              : null}
                            disabled={slot.status === 'booked'}
                            className={`p-4 rounded-xl text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                              slot.status === 'booked'
                                ? 'bg-blue-100 text-blue-800 cursor-not-allowed opacity-75'
                                : slot.status === 'locked'
                                ? 'bg-red-100 text-red-800 cursor-pointer hover:bg-red-200 hover:shadow-md'
                                : 'bg-green-100 text-green-800 cursor-pointer hover:bg-green-200 hover:shadow-md'
                            }`}
                          >
                            <div className="font-bold text-base">{slot.time}</div>
                            <div className="text-xs mt-1 capitalize">
                              {slot.status === 'booked' && slot.booking ? slot.booking.name : slot.status}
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
                          <div className="w-4 h-4 bg-blue-100 rounded-lg mr-2"></div>
                          <span className="text-gray-600">Booked</span>
                        </div>
                        <div className="flex items-center">
                          <div className="w-4 h-4 bg-red-100 rounded-lg mr-2"></div>
                          <span className="text-gray-600">Locked</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
