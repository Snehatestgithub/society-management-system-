# 🏢 Green Woods Residencies - Smart Society Management System

## Quick Start Guide

### Installation

1. **Install Dependencies**:
```bash
npm install
```

2. **Start Development Server**:
```bash
npm run dev
```

The application will start on `http://localhost:3000`

### Default Test Credentials

#### 👨‍💼 Admin Login
```
Email: snehas.202ss@gmail.com
Password: admin123
Role: Council Admin
```

#### 👤 Resident Login
```
Email: snehas.202ss@gmail.com
Password: resident123
Role: Active Resident
Flat: A-101 (default)
```

### Quick Login Tips

- Click **"Admin Presets"** button to auto-fill admin credentials
- Click **"Resident Presets"** button to auto-fill resident credentials
- Both use the same email but different passwords for demo purposes

---

## 🎯 Key Features

### For Council Admins
- ✅ **Dashboard Analytics**: View KPIs for residents, occupancy, complaints, collections
- ✅ **Resident Management**: Add/edit/view all residents and their profiles
- ✅ **Flat Inventory**: Manage flat allocations and occupancy status
- ✅ **Complaint Desk**: Track and resolve resident grievances
- ✅ **Collections**: Generate maintenance bills and track payments
- ✅ **Broadcasts**: Send notices and announcements to all residents
- ✅ **Events Calendar**: Create and manage community events
- ✅ **Polls & Voting**: Conduct resident polls and surveys
- ✅ **Settings**: Configure society parameters

### For Residents
- ✅ **Personal Dashboard**: Personalized welcome and quick stats
- ✅ **Profile Management**: Update personal info and family members
- ✅ **Bill Payments**: View and pay maintenance bills
- ✅ **Complaints**: Raise issues and track resolution
- ✅ **Visitor Management**: Pre-approve visitors to your flat
- ✅ **Facility Booking**: Reserve clubhouse, courts, and other amenities
- ✅ **Community**: View notices, events, and participate in polls
- ✅ **Emergency Contacts**: Quick access to security and support

---

## 📊 Dashboard Sections

### Admin Dashboard Sections
1. **Home/Dashboard**: KPI cards and analytics overview
2. **Residents Info**: Complete resident directory and profiles
3. **Flats / Units Grid**: Property inventory management
4. **Sec. Visitors Log**: Visitor check-in/out tracking
5. **Grievances Helpdesk**: Complaint management system
6. **Collections Ledger**: Bill generation and payment tracking
7. **Broadcasting Bulletins**: Announcement management
8. **Coordinated Calendar**: Event scheduling
9. **Ballot Polls**: Voting and surveys
10. **Finance Analytics**: Advanced financial reporting
11. **Council Settings**: Society configuration

### Resident Dashboard Sections
1. **My Dashboard**: Personalized home with quick stats
2. **Personal Profile & Family**: Profile management and family members
3. **Ledger Dues**: Bill viewing and payment processing
4. **Grievances Log**: Complaint tracking and status updates
5. **Pre-approve Visitors**: Visitor management
6. **Slot Facility Bookings**: Amenity reservations
7. **Announcements**: Notice board feed
8. **Attending Events**: Event calendar and RSVP
9. **Bylaws & Forms**: Document repository
10. **Emergency Hotline**: Quick contact access

---

## 🎨 UI/UX Features

### Role-Based Visual Indicators
- **Admin Mode**: 
  - Emerald green accent color (#10B981)
  - Green gradient sidebar
  - Green header accent
  - "Council Admin Portal" badge

- **Resident Mode**: 
  - Indigo blue accent color (#4F46E5)
  - Slate sidebar
  - Blue header accent
  - "Active Member Services" badge

### Status Color Coding
- 🟢 **Emerald**: PAID, RESOLVED, COMPLETED
- 🟡 **Amber**: UNPAID, PENDING, PROCESSING
- 🔴 **Rose**: OVERDUE, URGENT, CRITICAL
- 🔵 **Blue**: IN_PROGRESS, WORKING

### Responsive Design
- **Desktop** (1920px+): Full sidebar, 4-column grids
- **Tablet** (768px): Hamburger menu, 2-column grids
- **Mobile** (375px): Hidden sidebar, 1-column grids

---

## 🔄 Session Management

### Role Switcher
- Located in top-right of the header
- Click "**Resident View**" or "**Council Admin View**" to switch roles instantly
- All data and navigation updates in real-time
- Session persists across page reloads via localStorage

### Logout
- Click **"Terminate session"** in sidebar footer
- Session completely cleared
- Redirected to login screen
- localStorage user data deleted

---

## 💾 Data Persistence

All application data is persisted using browser localStorage:
- **User Session**: `society_user`
- **Residents**: `society_residents`
- **Flats**: `society_flats`
- **Bills**: `society_bills`
- **Complaints**: `society_complaints`
- **Visitors**: `society_visitors`
- **Notices**: `society_notices`
- **Events**: `society_events`
- **Polls**: `society_polls`
- **Bookings**: `society_bookings`

Data persists across:
- ✅ Page reloads
- ✅ Browser tab closures
- ✅ Session switches (role swaps)

---

## 🔐 Security & Validation

### Password Requirements
- ✅ Valid email format required
- ✅ Minimum 6 characters
- ✅ Client-side validation with helpful error messages

### Session Security
- ✅ Session stored in localStorage (demo environment)
- ✅ Logout clears all sensitive data
- ✅ Role-based access control
- ✅ User profile validation

### Notes
*This is a demo environment. Production systems should use:*
- httpOnly cookies for tokens
- Server-side session validation
- Password hashing with bcrypt
- JWT token management
- HTTPS encryption

---

## 📱 Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## 📦 Tech Stack

- **Frontend**: React 19 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS 4
- **UI Components**: Lucide React icons
- **State Management**: React Context API
- **Persistence**: Browser localStorage
- **Animations**: CSS transitions and Tailwind utilities

---

## 🚀 Available Scripts

### Development
```bash
npm run dev
```
Starts Vite dev server on http://localhost:3000

### Production Build
```bash
npm run build
```
Creates optimized production build in `dist/`

### Preview Production Build
```bash
npm run preview
```
Locally preview production build

### Type Checking
```bash
npm run lint
```
Run TypeScript type checking without emitting

### Clean Build Artifacts
```bash
npm run clean
```
Remove `dist/` and `server.js`

---

## 📋 Sample Data

The system comes pre-loaded with sample data:

### Residents (3)
- Snehas S. (Admin/Owner) - Flat A-101
- John Doe (Owner) - Flat B-101
- Vikram Goyal (Tenant) - Flat A-202

### Flats (10 units)
- Block A: 4 units (1-2 occupied, 1 vacant, 1 maintenance)
- Block B: 4 units (2-3 occupied, others rented/vacant)
- Block C: 2 units (1 occupied, 1 vacant)

### Bills (6 records)
- Monthly maintenance charges (₹3,200-₹5,500)
- Mix of PAID, UNPAID, and OVERDUE
- Annual subscriptions for facilities

### Complaints (3 tickets)
- Water Seepage (High Priority, Pending)
- Intercom Issue (Medium Priority, In Progress)
- Construction Debris (Low Priority, Resolved)

### Sample Actions
Try these actions to test the system:
- ✅ Add a new resident
- ✅ Generate monthly bills for all units
- ✅ Create a new event
- ✅ Broadcast an urgent notice
- ✅ Create a new poll
- ✅ Raise a complaint
- ✅ Pre-approve a visitor
- ✅ Book a facility
- ✅ Pay a bill (simulated)

---

## 🆘 Troubleshooting

### Login Not Working?
- Verify email is: `snehas.202ss@gmail.com`
- Verify password is correct (admin123 or resident123)
- Check browser console for errors (F12)
- Try clearing browser cache and reloading

### Data Not Persisting?
- Check if localStorage is enabled
- Open DevTools → Application → localStorage
- Look for keys starting with `society_`
- Try clearing and reloading page

### Sidebar Not Showing?
- On mobile: Click hamburger ☰ icon in top-left
- On desktop: Sidebar should always be visible
- Try refreshing the page (F5)

### Charts Not Rendering?
- Ensure screen is wide enough (min 768px for charts)
- Check browser console for errors
- Try zooming out (Ctrl/Cmd + -)

---

## 📞 Support & Feedback

This is a demo application for testing the Green Woods society management system.

For issues or feature requests, please refer to the ENHANCEMENTS.md file for detailed testing procedures.

---

## 📄 License

SPDX-License-Identifier: Apache-2.0

---

## 🎉 Enjoy!

Welcome to Green Woods Residencies! The system is ready to manage your community effectively.

Start by logging in with the provided credentials above.
