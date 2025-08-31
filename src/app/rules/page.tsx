import Link from 'next/link'

export default function RulesPage() {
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
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Hub Rules & Event Guidelines
          </h1>

          <div className="space-y-8">
            {/* General Rules */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
                <svg className="w-6 h-6 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                General Hub Rules
              </h2>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  All visitors must register at the reception upon arrival
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  Maintain silence in designated quiet zones
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  Mobile phones must be on silent mode during sessions
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  Smoking and alcohol consumption are strictly prohibited
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  Proper attire is required - comfortable, modest clothing recommended
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  Food and beverages are allowed only in designated areas
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  Please respect other guests and maintain peaceful environment
                </li>
              </ul>
            </div>

            {/* Booking Guidelines */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
                <svg className="w-6 h-6 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Booking Guidelines
              </h2>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">•</span>
                  Bookings must be made at least 24 hours in advance
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">•</span>
                  Each time slot is exactly 1 hour - please arrive 10 minutes early for setup
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">•</span>
                  Maximum occupancy: 20 people per session (varies by room)
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">•</span>
                  Cancellations must be made at least 12 hours before the scheduled time
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">•</span>
                  No-shows will be charged a penalty fee for future bookings
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">•</span>
                  Equipment and materials setup/cleanup time is included in your slot
                </li>
              </ul>
            </div>

            {/* Available Time Slots */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
                <svg className="w-6 h-6 text-purple-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Available Time Slots
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-700 mb-3">
                    Weekdays (Monday - Friday)
                  </h3>
                  <div className="bg-gray-50 p-4 rounded-md">
                    <p className="font-medium text-gray-700">Morning Sessions:</p>
                    <p className="text-gray-600">5:00 AM - 10:00 AM (5 slots available)</p>
                    <p className="font-medium text-gray-700 mt-2">Evening Sessions:</p>
                    <p className="text-gray-600">8:00 PM - 10:00 PM (2 slots available)</p>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-700 mb-3">
                    Weekends (Saturday - Sunday)
                  </h3>
                  <div className="bg-gray-50 p-4 rounded-md">
                    <p className="font-medium text-gray-700">All Day:</p>
                    <p className="text-gray-600">5:00 AM - 10:00 PM (17 slots available)</p>
                    <p className="text-sm text-gray-500 mt-2">
                      Perfect for workshops, retreats, and extended sessions
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Event Types */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
                <svg className="w-6 h-6 text-orange-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                Supported Event Types
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="bg-blue-50 p-4 rounded-md">
                  <h4 className="font-medium text-blue-800">Yoga & Meditation</h4>
                  <p className="text-sm text-blue-600">Group sessions, personal practice</p>
                </div>
                <div className="bg-green-50 p-4 rounded-md">
                  <h4 className="font-medium text-green-800">Wellness Workshops</h4>
                  <p className="text-sm text-green-600">Educational sessions, seminars</p>
                </div>
                <div className="bg-purple-50 p-4 rounded-md">
                  <h4 className="font-medium text-purple-800">Therapy Sessions</h4>
                  <p className="text-sm text-purple-600">Individual or group therapy</p>
                </div>
                <div className="bg-yellow-50 p-4 rounded-md">
                  <h4 className="font-medium text-yellow-800">Fitness Classes</h4>
                  <p className="text-sm text-yellow-600">Pilates, aerobics, strength training</p>
                </div>
                <div className="bg-pink-50 p-4 rounded-md">
                  <h4 className="font-medium text-pink-800">Art Therapy</h4>
                  <p className="text-sm text-pink-600">Creative expression sessions</p>
                </div>
                <div className="bg-indigo-50 p-4 rounded-md">
                  <h4 className="font-medium text-indigo-800">Support Groups</h4>
                  <p className="text-sm text-indigo-600">Community gatherings, discussions</p>
                </div>
              </div>
            </div>

            {/* Equipment & Facilities */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
                <svg className="w-6 h-6 text-red-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 8.172V5L8 4z" />
                </svg>
                Available Equipment & Facilities
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-700 mb-2">Included Equipment:</h4>
                  <ul className="space-y-1 text-gray-600">
                    <li>• Yoga mats and props</li>
                    <li>• Sound system with microphone</li>
                    <li>• Projector and screen</li>
                    <li>• Basic lighting controls</li>
                    <li>• Chairs and cushions</li>
                    <li>• Water dispenser</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium text-gray-700 mb-2">Room Features:</h4>
                  <ul className="space-y-1 text-gray-600">
                    <li>• Climate-controlled environment</li>
                    <li>• Natural lighting with blackout options</li>
                    <li>• Wooden flooring with area rugs</li>
                    <li>• Storage for personal belongings</li>
                    <li>• Adjacent restroom facilities</li>
                    <li>• Parking available</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="bg-blue-50 rounded-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
                <svg className="w-6 h-6 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Contact & Support
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="text-gray-700 mb-2">
                    <strong>For booking assistance:</strong>
                  </p>
                  <p className="text-gray-600">Email: bookings@indproholistichub.com</p>
                  <p className="text-gray-600">Phone: +1 (555) 123-4567</p>
                </div>
                <div>
                  <p className="text-gray-700 mb-2">
                    <strong>Emergency contact during events:</strong>
                  </p>
                  <p className="text-gray-600">Emergency: +1 (555) 999-8888</p>
                  <p className="text-gray-600">Reception: +1 (555) 123-4568</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="text-center space-x-4">
              <Link
                href="/booking"
                className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Book a Slot Now
              </Link>
              <Link
                href="/"
                className="inline-block border border-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
