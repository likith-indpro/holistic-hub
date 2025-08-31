# INDPRO Holistic Hub - Wellness Event Booking System

A comprehensive booking website built with Next.js for managing wellness event time slots at the INDPRO Holistic Hub. The application features both user-facing booking functionality and an admin panel for managing reservations.

## 🌟 Features

### User Site
- **Slot Booking System**: Reserve 1-hour time slots for wellness events
- **Flexible Scheduling**: 
  - Weekdays: Morning (5:00-10:00 AM) and Evening (8:00-10:00 PM) slots
  - Weekends: All-day slots (5:00 AM - 10:00 PM)
- **Real-time Availability**: Check slot availability in real-time
- **User Information Collection**: Name, mobile, email (required) + optional remarks
- **Confirmation System**: On-screen and email confirmations
- **Rules & Guidelines**: Static page with hub rules and event guidelines

### Admin Site
- **Dashboard**: View all bookings with filtering and search capabilities
- **Slot Management**: Lock/unlock slots for maintenance or internal use
- **Booking Management**: Override or cancel user bookings
- **Authentication**: Secure admin login system

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd holistic-hub
```

2. **Install dependencies**
```bash
npm install
```

3. **Run the development server**
```bash
npm run dev
```

4. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
src/
├── app/
│   ├── admin/
│   │   ├── dashboard/
│   │   │   └── page.tsx          # Admin dashboard
│   │   └── page.tsx              # Admin login
│   ├── api/
│   │   ├── bookings/
│   │   │   └── route.ts          # Booking API endpoints
│   │   └── slots/
│   │       └── route.ts          # Slot management API
│   ├── booking/
│   │   └── page.tsx              # User booking interface
│   ├── rules/
│   │   └── page.tsx              # Rules and guidelines
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Homepage
├── components/
│   ├── Header.tsx                # Reusable header component
│   └── TimeSlotGrid.tsx          # Time slot display component
└── README.md
```

## 🎯 Usage

### For Users
1. Visit the homepage
2. Click "Start Booking"
3. Select a date
4. Choose an available time slot
5. Fill in your details and any remarks
6. Confirm your booking

### For Administrators
1. Navigate to `/admin`
2. Login with credentials:
   - Username: `admin`
   - Password: `admin123`
3. Access the dashboard to:
   - View all bookings
   - Search and filter reservations
   - Lock/unlock time slots
   - Cancel bookings if needed

## 🔧 API Endpoints

### Bookings
- `GET /api/bookings` - Retrieve bookings (with optional date/email filters)
- `POST /api/bookings` - Create a new booking
- `PUT /api/bookings` - Update booking status

### Slots
- `GET /api/slots?date=YYYY-MM-DD` - Get slot availability for a date
- `POST /api/slots` - Lock/unlock a specific slot

## 🎨 Technology Stack

- **Frontend**: Next.js 14, React, TypeScript
- **Styling**: Tailwind CSS
- **API**: Next.js API Routes
- **State Management**: React Hooks
- **Authentication**: Simple session-based (localStorage for demo)

## 📅 Time Slot Rules

### Weekdays (Monday - Friday)
- **Morning**: 5:00 AM - 10:00 AM (5 slots)
- **Evening**: 8:00 PM - 10:00 PM (2 slots)

### Weekends (Saturday - Sunday)
- **All Day**: 5:00 AM - 10:00 PM (17 slots)

Each slot is exactly 1 hour long.

## 🔒 Security Considerations

⚠️ **Important**: This is a demo application. For production use:

- Implement proper authentication (NextAuth.js, Auth0, etc.)
- Use a real database (PostgreSQL, MongoDB, etc.)
- Add input validation and sanitization
- Implement rate limiting
- Add CSRF protection
- Use environment variables for sensitive data
- Add proper error handling and logging

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with one click

### Other Platforms
- **Netlify**: Build command: `npm run build`, Publish directory: `out`
- **Railway**: Supports Next.js out of the box
- **DigitalOcean App Platform**: Auto-detects Next.js

## 📧 Email Configuration (Production)

To enable email confirmations in production, configure:

1. **SendGrid**
```bash
npm install @sendgrid/mail
```

2. **Nodemailer with Gmail**
```bash
npm install nodemailer
```

3. Add environment variables:
```env
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
SENDGRID_API_KEY=your-sendgrid-key
```

## 🗄️ Database Integration (Production)

Replace the in-memory storage with a real database:

### PostgreSQL with Prisma
```bash
npm install prisma @prisma/client
npx prisma init
```

### MongoDB with Mongoose
```bash
npm install mongoose
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 📞 Support

For support and questions:
- Email: support@indproholistichub.com
- Phone: +1 (555) 123-4567

---

Built with ❤️ for wellness and community health.
