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
    return <div>Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-blue-600">
              INDPRO Holistic Hub - Admin
            </Link>
            <button
              onClick={handleLogout}
              className="text-gray-600 hover:text-gray-800"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('bookings')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'bookings'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                All Bookings
              </button>
              <button
                onClick={() => setActiveTab('slots')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'slots'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Slot Management
              </button>
            </nav>
          </div>
        </div>

        {/* Bookings Tab */}
        {activeTab === 'bookings' && (
          <div>
            <div className="mb-6 flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Search by name, email, or mobile..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <input
                  type="date"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date & Time
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        User Details
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Remarks
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredBookings.map((booking) => (
                      <tr key={booking.id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">
                            {booking.date}
                          </div>
                          <div className="text-sm text-gray-500">
                            {booking.time}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm font-medium text-gray-900">
                            {booking.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {booking.email}
                          </div>
                          <div className="text-sm text-gray-500">
                            {booking.mobile}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900 max-w-xs truncate">
                            {booking.remarks || 'No remarks'}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            booking.status === 'confirmed'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {booking.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          {booking.status === 'confirmed' && (
                            <button
                              onClick={() => cancelBooking(booking.id)}
                              className="text-red-600 hover:text-red-900"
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
        )}

        {/* Slot Management Tab */}
        {activeTab === 'slots' && (
          <div>
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                Slot Management (Next 7 Days)
              </h2>
              <p className="text-gray-600">
                Click on available slots to lock/unlock them. Locked slots won't be available for booking.
              </p>
            </div>

            <div className="grid gap-6">
              {Array.from(new Set(slotStatuses.map(s => s.date))).map(date => {
                const dateSlots = slotStatuses.filter(s => s.date === date)
                const dateObj = new Date(date)
                const dayName = dateObj.toLocaleDateString('en-US', { weekday: 'long' })
                
                return (
                  <div key={date} className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">
                      {dayName}, {dateObj.toLocaleDateString()}
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                      {dateSlots.map(slot => (
                        <button
                          key={`${slot.date}-${slot.time}`}
                          onClick={() => slot.status === 'available' || slot.status === 'locked' 
                            ? toggleSlotLock(slot.date, slot.time) 
                            : null}
                          disabled={slot.status === 'booked'}
                          className={`p-3 rounded-md text-sm font-medium transition-colors ${
                            slot.status === 'booked'
                              ? 'bg-blue-100 text-blue-800 cursor-not-allowed'
                              : slot.status === 'locked'
                              ? 'bg-red-100 text-red-800 cursor-pointer hover:bg-red-200'
                              : 'bg-green-100 text-green-800 cursor-pointer hover:bg-green-200'
                          }`}
                        >
                          {slot.time}
                          <div className="text-xs mt-1">
                            {slot.status === 'booked' && slot.booking ? slot.booking.name : slot.status}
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
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-red-100 rounded mr-2"></div>
                        <span>Locked</span>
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
