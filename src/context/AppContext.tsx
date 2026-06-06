/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Resident, Flat, Complaint, Bill, Visitor, Notice, Event, Poll, 
  FacilityBooking, Document, EmergencyContact, FamilyMember, UserRole, PollOption 
} from '../types';

interface AppContextType {
  // Authentication & Session
  currentUser: { email: string; name: string; role: UserRole; unitId: string; phone: string; intercom: string } | null;
  login: (email: string, role: UserRole, unitId?: string) => boolean;
  logout: () => void;
  updateProfile: (name: string, phone: string, intercom: string) => void;
  
  // Data States
  residents: Resident[];
  flats: Flat[];
  complaints: Complaint[];
  bills: Bill[];
  visitors: Visitor[];
  notices: Notice[];
  events: Event[];
  polls: Poll[];
  bookings: FacilityBooking[];
  documents: Document[];
  emergencyContacts: EmergencyContact[];

  // Data Action Handlers
  // Residents
  addResident: (resident: Omit<Resident, 'id'>) => void;
  updateResident: (id: string, updates: Partial<Resident>) => void;
  deleteResident: (id: string) => void;
  addFamilyMember: (member: Omit<FamilyMember, 'id'>) => void;
  deleteFamilyMember: (id: string) => void;

  // Flats
  updateFlat: (id: string, updates: Partial<Flat>) => void;
  generateMaintenanceBills: (period: string, amount: number) => void;

  // Complaints
  raiseComplaint: (title: string, description: string, category: Complaint['category'], priority: Complaint['priority']) => void;
  updateComplaintStatus: (id: string, status: Complaint['status'], assignedTo?: string, resolution?: string) => void;
  deleteComplaint: (id: string) => void;

  // Bills & Payments
  payBill: (id: string, paymentMethod: string) => void;
  createCustomBill: (bill: Omit<Bill, 'id' | 'status'>) => void;

  // Visitors
  preApproveVisitor: (name: string, phone: string, purpose: string, expectedDate: string, vehicleNo?: string) => void;
  checkInVisitor: (id: string) => void;
  checkOutVisitor: (id: string) => void;
  deleteVisitor: (id: string) => void;

  // Notices
  createNotice: (title: string, content: string, category: Notice['category'], isUrgent: boolean) => void;
  deleteNotice: (id: string) => void;

  // Events
  createEvent: (title: string, description: string, date: string, time: string, venue: string) => void;
  toggleEventRSVP: (eventId: string) => void;

  // Polls
  createPoll: (question: string, options: string[], expiryDate: string, category: string) => void;
  voteInPoll: (pollId: string, optionId: string) => void;

  // Bookings
  bookFacility: (facilityName: string, date: string, timeSlot: string, fee: number) => { success: boolean; message: string };
  cancelBooking: (id: string) => void;
  updateBookingStatus: (id: string, status: FacilityBooking['status']) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};

// Initial Mock Data Sets
const INITIAL_FLATS: Flat[] = [
  { id: 'A-101', block: 'A', floor: 1, number: '101', type: '2BHK', status: 'OCCUPIED', ownerName: 'Snehas S.', ownerPhone: '+91 98765 43210', sizeSqFt: 1200, residentId: 'res-snehas' },
  { id: 'A-102', block: 'A', floor: 1, number: '102', type: '3BHK', status: 'OCCUPIED', ownerName: 'Deepak Kumar', ownerPhone: '+91 94432 09876', sizeSqFt: 1600, residentId: 'res-deepak' },
  { id: 'A-201', block: 'A', floor: 2, number: '201', type: '2BHK', status: 'VACANT', ownerName: 'Nisha Mehta', ownerPhone: '+91 91234 56789', sizeSqFt: 1200 },
  { id: 'A-202', block: 'A', floor: 2, number: '202', type: '4BHK', status: 'RENTED', ownerName: 'Amit Shah', ownerPhone: '+91 99887 76655', sizeSqFt: 2200, residentId: 'res-amit' },
  { id: 'B-101', block: 'B', floor: 1, number: '101', type: '3BHK', status: 'OCCUPIED', ownerName: 'John Doe', ownerPhone: '+91 90011 22334', sizeSqFt: 1600, residentId: 'res-john' },
  { id: 'B-102', block: 'B', floor: 1, number: '102', type: '2BHK', status: 'OCCUPIED', ownerName: 'Pooja Roy', ownerPhone: '+91 93344 55667', sizeSqFt: 1200, residentId: 'res-pooja' },
  { id: 'B-201', block: 'B', floor: 2, number: '201', type: '3BHK', status: 'MAINTENANCE', ownerName: 'Society Management', ownerPhone: '+91 98989 89898', sizeSqFt: 1600 },
  { id: 'B-202', block: 'B', floor: 2, number: '202', type: 'PENTHOUSE', status: 'OCCUPIED', ownerName: 'Rohan Sharma', ownerPhone: '+91 95555 44444', sizeSqFt: 3500, residentId: 'res-rohan' },
  { id: 'C-101', block: 'C', floor: 1, number: '101', type: '2BHK', status: 'OCCUPIED', ownerName: 'Sanjay Dutt', ownerPhone: '+91 92222 33333', sizeSqFt: 1200, residentId: 'res-sanjay' },
  { id: 'C-102', block: 'C', floor: 1, number: '102', type: '3BHK', status: 'VACANT', ownerName: 'Kirti Sen', ownerPhone: '+91 94444 55555', sizeSqFt: 1650 },
];

const INITIAL_RESIDENTS: Resident[] = [
  {
    id: 'res-snehas',
    name: 'Snehas S.',
    email: 'snehas.202ss@gmail.com',
    phone: '+91 98765 43210',
    intercom: '1101',
    unitId: 'A-101',
    role: 'OWNER',
    status: 'ACTIVE',
    familyMembers: [
      { id: 'fam-1', name: 'Rashmi S.', relation: 'Spouse', phone: '+91 98765 43211' },
      { id: 'fam-2', name: 'Aarav S.', relation: 'Son', phone: '+91 98765 43212' }
    ]
  },
  {
    id: 'res-john',
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+91 90011 22334',
    intercom: '2101',
    unitId: 'B-101',
    role: 'OWNER',
    status: 'ACTIVE',
    familyMembers: []
  },
  {
    id: 'res-amit',
    name: 'Vikram Goyal',
    email: 'vikram@example.com',
    phone: '+91 99887 76655',
    intercom: '1202',
    unitId: 'A-202',
    role: 'TENANT',
    status: 'ACTIVE',
    familyMembers: []
  }
];

const INITIAL_COMPLAINTS: Complaint[] = [
  {
    id: 'comp-101',
    title: 'Balcony Ceiling Water Seepage',
    description: 'During heavy rain water seeps through the balcony ceiling of Flat A-101 from Flat A-201 above.',
    category: 'PLUMBING',
    raisedBy: 'snehas.202ss@gmail.com',
    raisedByName: 'Snehas S.',
    unitId: 'A-101',
    date: '2026-06-01',
    status: 'PENDING',
    priority: 'HIGH'
  },
  {
    id: 'comp-102',
    title: 'Intercom Line Stuttering',
    description: 'The intercom buzzer cuts occasionally and voices are scratchy.',
    category: 'ELECTRICAL',
    raisedBy: 'john.doe@example.com',
    raisedByName: 'John Doe',
    unitId: 'B-101',
    date: '2026-05-28',
    status: 'IN_PROGRESS',
    assignedTo: 'Ramesh (Electrician)',
    priority: 'MEDIUM'
  },
  {
    id: 'comp-103',
    title: 'Corridor Post-construction debris',
    description: 'Construction debris left in front of Block B elev corridor since block repaint.',
    category: 'CLEANING',
    raisedBy: 'vikram@example.com',
    raisedByName: 'Vikram Goyal',
    unitId: 'A-202',
    date: '2026-05-15',
    status: 'RESOLVED',
    assignedTo: 'Sita Bai (Housekeeping Supervisor)',
    resolution: 'Debris completely carted away, hallway sanitized.',
    priority: 'LOW'
  }
];

const INITIAL_BILLS: Bill[] = [
  { id: 'bill-1', unitId: 'A-101', title: 'Monthly Maintenance Charge', amount: 3200, dueDate: '2026-06-15', status: 'UNPAID', billingPeriod: 'June 2026' },
  { id: 'bill-2', unitId: 'A-101', title: 'Clubhouse Renewal Annual Subscription', amount: 5000, dueDate: '2026-06-30', status: 'UNPAID', billingPeriod: 'Yearly 2026' },
  { id: 'bill-3', unitId: 'A-101', title: 'Monthly Maintenance Charge', amount: 3200, dueDate: '2026-05-15', status: 'PAID', paidDate: '2026-05-08', paymentMethod: 'UPI', transactionId: 'TXN891238910', billingPeriod: 'May 2026' },
  { id: 'bill-4', unitId: 'B-101', title: 'Monthly Maintenance Charge', amount: 4800, dueDate: '2026-06-15', status: 'UNPAID', billingPeriod: 'June 2026' },
  { id: 'bill-5', unitId: 'A-202', title: 'Monthly Maintenance Charge', amount: 5500, dueDate: '2026-06-15', status: 'PAID', paidDate: '2026-06-03', paymentMethod: 'NetBanking', transactionId: 'TXN112003889', billingPeriod: 'June 2026' },
  { id: 'bill-6', unitId: 'B-102', title: 'Monthly Maintenance Charge', amount: 3200, dueDate: '2026-06-15', status: 'OVERDUE', billingPeriod: 'May 2026' },
];

const INITIAL_VISITORS: Visitor[] = [
  { id: 'vis-1', name: 'Ranjit Singh', phone: '+91 98888 77777', purpose: 'Zomato Delivery', hostUnitId: 'A-101', hostName: 'Snehas S.', expectedDate: '2026-06-05', status: 'CHECKED_IN', checkInTime: '2026-06-05 10:15 AM' },
  { id: 'vis-2', name: 'Mahesh Chawla', phone: '+91 97777 66666', purpose: 'Friend / Guest visiting', hostUnitId: 'A-101', hostName: 'Snehas S.', expectedDate: '2026-06-06', status: 'PRE_APPROVED' },
  { id: 'vis-3', name: 'Sharma Electricals', phone: '+91 96666 55555', purpose: 'AC Repair Work - Urban Company', hostUnitId: 'B-101', hostName: 'John Doe', expectedDate: '2026-06-04', status: 'CHECKED_OUT', checkInTime: '2026-06-04 02:00 PM', checkOutTime: '2026-06-04 03:45 PM' },
];

const INITIAL_NOTICES: Notice[] = [
  { id: 'not-1', title: 'Emergency Water Facility Interruption', content: 'Due to scheduled underground sumps sanitation, the water supply will be suspended in all Blocks on Saturday, June 7th, 2026 from 10:00 AM to 02:00 PM. Please make necessary provisions.', date: '2026-06-04', category: 'EMERGENCY', authorName: 'Society Secretary', isUrgent: true },
  { id: 'not-2', title: 'Notice of Annual General Meeting (AGM) 2026', content: 'The Executive Council cordially invites all members/owners to the AGM to be held on Sunday, June 28th, 2026 at the Amphitheater from 05:00 PM onwards. Topics: Financial audit approval, security service renewal, electrical vehicle charging grid setup proposal.', date: '2026-06-01', category: 'GENERAL', authorName: 'Executive Council', isUrgent: false },
  { id: 'not-3', title: 'Quarterly Electric Audit Compliances', content: 'Grid checking will start block-by-block. Safety technicians require door permissions to inspect individual meters. The schedule is: Block A: June 12, Block B: June 13, Block C: June 14.', date: '2026-05-25', category: 'MAINTENANCE', authorName: 'Facilities Lead', isUrgent: false }
];

const INITIAL_EVENTS: Event[] = [
  { id: 'ev-1', title: 'Monsoon Plantation Drive', description: 'Join us at the society Central Park as we plant 200 high-oxygen and shady saplings. Let us make Green Woods complex greener! Free refreshments for all volunteers.', date: '2026-06-14', time: '08:30 AM', venue: 'Central Park Lawn', createdBy: 'Green Committee', rsvps: ['snehas.202ss@gmail.com'] },
  { id: 'ev-2', title: 'Table Tennis Tournament 2026', description: 'Annual indoor championships for categories: Juniors (under 16), Adults Single, and Couples Mixed Doubles. Registrations close next week.', date: '2026-06-20', time: '10:00 AM', venue: 'Indoors Club Hall', createdBy: 'Sports Committee', rsvps: [] }
];

const INITIAL_POLLS: Poll[] = [
  {
    id: 'poll-1',
    question: 'Should we introduce full solar grids for corridor lighting to reduce utility energy costs?',
    options: [
      { id: 'o-1', text: 'Yes, fully support. (Estimated payback in 3 years)', votes: 14 },
      { id: 'o-2', text: 'No, initial capital expense is too high.', votes: 3 },
      { id: 'o-3', text: 'Need more technical feasibility stats.', votes: 5 }
    ],
    votedUsers: ['john.doe@example.com'],
    expiryDate: '2026-06-20',
    category: 'Environmental'
  },
  {
    id: 'poll-2',
    question: 'What timing do you prefer for Clubhouse Pool access during standard peak seasons?',
    options: [
      { id: 'p-1', text: '06:00 AM - 10:00 PM (No breaks)', votes: 8 },
      { id: 'p-2', text: '06:00 AM - 11:00 AM & 04:00 PM - 09:30 PM (Mid-day maintenance gap)', votes: 19 }
    ],
    votedUsers: [],
    expiryDate: '2026-06-12',
    category: 'Amenities'
  }
];

const INITIAL_BOOKINGS: FacilityBooking[] = [
  { id: 'bk-1', facilityName: 'Community Lawn Hall', bookedByEmail: 'snehas.202ss@gmail.com', bookedByName: 'Snehas S.', unitId: 'A-101', date: '2026-06-18', timeSlot: '04:00 PM - 10:00 PM', status: 'APPROVED', bookingFee: 4000 },
  { id: 'bk-2', facilityName: 'Tennis Court A', bookedByEmail: 'john.doe@example.com', bookedByName: 'John Doe', unitId: 'B-101', date: '2026-06-06', timeSlot: '07:00 AM - 09:00 AM', status: 'PENDING', bookingFee: 200 }
];

const INITIAL_DOCUMENTS: Document[] = [
  { id: 'doc-1', name: 'Society Bye Laws & Guidelines Code.pdf', category: 'RULEBOOK', size: '2.4 MB', uploadDate: '2026-01-10', url: '#' },
  { id: 'doc-2', name: 'Annual Audited Balance Sheet FY 25-26.pdf', category: 'FINANCIAL', size: '4.8 MB', uploadDate: '2026-04-15', url: '#' },
  { id: 'doc-3', name: 'NOC Format for Tenants & Lease agreements.docx', category: 'FORM', size: '120 KB', uploadDate: '2025-11-20', url: '#' },
  { id: 'doc-4', name: 'Clubhouse Sports Membership Form.pdf', category: 'FORM', size: '340 KB', uploadDate: '2026-02-14', url: '#' }
];

const INITIAL_EMERGENCY: EmergencyContact[] = [
  { id: 'ec-1', name: 'Main Security Gate (24/7)', designation: 'Security Head Office', phone: '+91 91111 22222', intercom: '9' },
  { id: 'ec-2', name: 'Plumber - Society Handyman', designation: 'Main Plumbing', phone: '+91 97766 55443', intercom: '10' },
  { id: 'ec-3', name: 'Electrician - Society Handyman', designation: 'Electrical Grid', phone: '+91 97766 55442', intercom: '11' },
  { id: 'ec-4', name: 'Local fire station command', designation: 'City Emergencies', phone: '+91 11200 44332' },
  { id: 'ec-5', name: 'Ambulance & Society Medical Desk', designation: 'On-Call Nurse Office', phone: '+91 98111 98111', intercom: '100' }
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Session State - starts in ADMIN status so the user can see the full dashboard on load, can switch seamlessly.
  const [currentUser, setCurrentUser] = useState<AppContextType['currentUser']>(() => {
    const saved = localStorage.getItem('society_user');
    if (saved) return JSON.parse(saved);
    // Standard initial user is ADMIN by default with secondary capabilities
    return {
      email: 'snehas.202ss@gmail.com',
      name: 'Snehas S. (Admin UI)',
      role: 'ADMIN',
      unitId: 'A-101',
      phone: '+91 98765 43210',
      intercom: '1101'
    };
  });

  // State Engines
  const [residents, setResidents] = useState<Resident[]>(() => 
    JSON.parse(localStorage.getItem('society_residents') || JSON.stringify(INITIAL_RESIDENTS))
  );
  const [flats, setFlats] = useState<Flat[]>(() => 
    JSON.parse(localStorage.getItem('society_flats') || JSON.stringify(INITIAL_FLATS))
  );
  const [complaints, setComplaints] = useState<Complaint[]>(() => 
    JSON.parse(localStorage.getItem('society_complaints') || JSON.stringify(INITIAL_COMPLAINTS))
  );
  const [bills, setBills] = useState<Bill[]>(() => 
    JSON.parse(localStorage.getItem('society_bills') || JSON.stringify(INITIAL_BILLS))
  );
  const [visitors, setVisitors] = useState<Visitor[]>(() => 
    JSON.parse(localStorage.getItem('society_visitors') || JSON.stringify(INITIAL_VISITORS))
  );
  const [notices, setNotices] = useState<Notice[]>(() => 
    JSON.parse(localStorage.getItem('society_notices') || JSON.stringify(INITIAL_NOTICES))
  );
  const [events, setEvents] = useState<Event[]>(() => 
    JSON.parse(localStorage.getItem('society_events') || JSON.stringify(INITIAL_EVENTS))
  );
  const [polls, setPolls] = useState<Poll[]>(() => 
    JSON.parse(localStorage.getItem('society_polls') || JSON.stringify(INITIAL_POLLS))
  );
  const [bookings, setBookings] = useState<FacilityBooking[]>(() => 
    JSON.parse(localStorage.getItem('society_bookings') || JSON.stringify(INITIAL_BOOKINGS))
  );
  const [documents] = useState<Document[]>(INITIAL_DOCUMENTS);
  const [emergencyContacts] = useState<EmergencyContact[]>(INITIAL_EMERGENCY);

  // Sync state with localstorage on change
  useEffect(() => {
    localStorage.setItem('society_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('society_residents', JSON.stringify(residents));
  }, [residents]);

  useEffect(() => {
    localStorage.setItem('society_flats', JSON.stringify(flats));
  }, [flats]);

  useEffect(() => {
    localStorage.setItem('society_complaints', JSON.stringify(complaints));
  }, [complaints]);

  useEffect(() => {
    localStorage.setItem('society_bills', JSON.stringify(bills));
  }, [bills]);

  useEffect(() => {
    localStorage.setItem('society_visitors', JSON.stringify(visitors));
  }, [visitors]);

  useEffect(() => {
    localStorage.setItem('society_notices', JSON.stringify(notices));
  }, [notices]);

  useEffect(() => {
    localStorage.setItem('society_events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('society_polls', JSON.stringify(polls));
  }, [polls]);

  useEffect(() => {
    localStorage.setItem('society_bookings', JSON.stringify(bookings));
  }, [bookings]);


  // Auth procedures
  const login = (email: string, role: UserRole, unitId?: string): boolean => {
    if (role === 'ADMIN') {
      setCurrentUser({
        email,
        name: 'Snehas S. (Admin)',
        role: 'ADMIN',
        unitId: 'A-101',
        phone: '+91 98765 43210',
        intercom: '1101'
      });
      return true;
    } else {
      // Find Resident record if exists or seed new one
      const match = residents.find(r => r.email.toLowerCase() === email.toLowerCase());
      if (match) {
        setCurrentUser({
          email: match.email,
          name: match.name,
          role: 'RESIDENT',
          unitId: match.unitId,
          phone: match.phone,
          intercom: match.intercom
        });
        return true;
      } else {
        // Fallback simulate auto register active resident
        const targetUnit = unitId || 'A-101';
        setCurrentUser({
          email,
          name: email.split('@')[0].toUpperCase(),
          role: 'RESIDENT',
          unitId: targetUnit,
          phone: '+91 90000 11111',
          intercom: '1' + targetUnit.replace('-', '')
        });
        // Append to resident records
        const newborn: Resident = {
          id: 'res-' + Date.now(),
          name: email.split('@')[0].toUpperCase(),
          email,
          phone: '+91 90000 11111',
          intercom: '1' + targetUnit.replace('-', ''),
          unitId: targetUnit,
          role: 'OWNER',
          status: 'ACTIVE',
          familyMembers: []
        };
        setResidents(prev => [...prev, newborn]);
        return true;
      }
    }
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('society_user');
    localStorage.removeItem('society_auth_token');
  };

  const updateProfile = (name: string, phone: string, intercom: string) => {
    if (!currentUser) return;
    setCurrentUser(prev => prev ? { ...prev, name, phone, intercom } : null);
    
    // update resident list as well
    setResidents(prev => prev.map(res => {
      if (res.email.toLowerCase() === currentUser.email.toLowerCase()) {
        return { ...res, name, phone, intercom };
      }
      return res;
    }));
  };

  // Family Members Management
  const addFamilyMember = (member: Omit<FamilyMember, 'id'>) => {
    if (!currentUser) return;
    setResidents(prev => prev.map(res => {
      if (res.email.toLowerCase() === currentUser.email.toLowerCase()) {
        const newFam: FamilyMember = {
          ...member,
          id: 'fam-' + Date.now()
        };
        return {
          ...res,
          familyMembers: [...res.familyMembers, newFam]
        };
      }
      return res;
    }));
  };

  const deleteFamilyMember = (id: string) => {
    if (!currentUser) return;
    setResidents(prev => prev.map(res => {
      if (res.email.toLowerCase() === currentUser.email.toLowerCase()) {
        return {
          ...res,
          familyMembers: res.familyMembers.filter(f => f.id !== id)
        };
      }
      return res;
    }));
  };


  // Residents Management
  const addResident = (res: Omit<Resident, 'id'>) => {
    const newRes: Resident = {
      ...res,
      id: 'res-' + Date.now()
    };
    setResidents(prev => [...prev, newRes]);
    // Bind back to flat occupancy if status ACTIVE
    setFlats(prev => prev.map(fl => {
      if (fl.id === res.unitId) {
        return {
          ...fl,
          status: res.role === 'OWNER' ? 'OCCUPIED' : 'RENTED',
          ownerName: res.name,
          ownerPhone: res.phone,
          residentId: newRes.id
        };
      }
      return fl;
    }));
  };

  const updateResident = (id: string, updates: Partial<Resident>) => {
    setResidents(prev => prev.map(r => r.id === id ? { ...r, ...updates } as Resident : r));
  };

  const deleteResident = (id: string) => {
    const rMatch = residents.find(r => r.id === id);
    setResidents(prev => prev.filter(r => r.id !== id));
    // Reset flat status if resident deleted
    if (rMatch) {
      setFlats(prev => prev.map(fl => {
        if (fl.id === rMatch.unitId) {
          return {
            ...fl,
            status: 'VACANT',
            ownerName: 'Society Management',
            ownerPhone: ''
          };
        }
        return fl;
      }));
    }
  };


  // Flats Management
  const updateFlat = (id: string, updates: Partial<Flat>) => {
    setFlats(prev => prev.map(f => f.id === id ? { ...f, ...updates } as Flat : f));
  };


  // Generate batch maintenance bills
  const generateMaintenanceBills = (period: string, amount: number) => {
    const generated: Bill[] = flats
      .filter(f => f.status === 'OCCUPIED' || f.status === 'RENTED')
      .map(f => ({
        id: 'bill-' + Date.now() + '-' + f.id,
        unitId: f.id,
        title: 'Monthly Maintenance Charge',
        amount: amount,
        dueDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 15 days from now
        status: 'UNPAID',
        billingPeriod: period
      }));
    setBills(prev => [...generated, ...prev]);
  };


  // Complaints
  const raiseComplaint = (title: string, description: string, category: Complaint['category'], priority: Complaint['priority']) => {
    if (!currentUser) return;
    const newComp: Complaint = {
      id: 'comp-' + Date.now(),
      title,
      description,
      category,
      raisedBy: currentUser.email,
      raisedByName: currentUser.name,
      unitId: currentUser.unitId,
      date: new Date().toISOString().split('T')[0],
      status: 'PENDING',
      priority
    };
    setComplaints(prev => [newComp, ...prev]);
  };

  const updateComplaintStatus = (id: string, status: Complaint['status'], assignedTo?: string, resolution?: string) => {
    setComplaints(prev => prev.map(c => {
      if (c.id === id) {
        return {
          ...c,
          status,
          ...(assignedTo !== undefined && { assignedTo }),
          ...(resolution !== undefined && { resolution })
        };
      }
      return c;
    }));
  };

  const deleteComplaint = (id: string) => {
    setComplaints(prev => prev.filter(c => c.id !== id));
  };


  // Bills Payments
  const payBill = (id: string, paymentMethod: string) => {
    setBills(prev => prev.map(b => {
      if (b.id === id) {
        return {
          ...b,
          status: 'PAID',
          paidDate: new Date().toISOString().split('T')[0],
          paymentMethod,
          transactionId: 'TXN' + Math.floor(Math.random() * 900000000 + 100000000).toString()
        };
      }
      return b;
    }));
  };

  const createCustomBill = (bill: Omit<Bill, 'id' | 'status'>) => {
    const nBill: Bill = {
      ...bill,
      id: 'bill-' + Date.now(),
      status: 'UNPAID'
    };
    setBills(prev => [nBill, ...prev]);
  };


  // Visitor logs
  const preApproveVisitor = (name: string, phone: string, purpose: string, expectedDate: string, vehicleNo?: string) => {
    if (!currentUser) return;
    const newVis: Visitor = {
      id: 'vis-' + Date.now(),
      name,
      phone,
      purpose,
      hostUnitId: currentUser.unitId,
      hostName: currentUser.name,
      expectedDate,
      status: 'PRE_APPROVED',
      vehicleNo
    };
    setVisitors(prev => [newVis, ...prev]);
  };

  const checkInVisitor = (id: string) => {
    setVisitors(prev => prev.map(v => {
      if (v.id === id) {
        return {
          ...v,
          status: 'CHECKED_IN',
          checkInTime: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
      }
      return v;
    }));
  };

  const checkOutVisitor = (id: string) => {
    setVisitors(prev => prev.map(v => {
      if (v.id === id) {
        return {
          ...v,
          status: 'CHECKED_OUT',
          checkOutTime: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
      }
      return v;
    }));
  };

  const deleteVisitor = (id: string) => {
    setVisitors(prev => prev.filter(v => v.id !== id));
  };


  // Notices
  const createNotice = (title: string, content: string, category: Notice['category'], isUrgent: boolean) => {
    const newNotice: Notice = {
      id: 'not-' + Date.now(),
      title,
      content,
      category,
      date: new Date().toISOString().split('T')[0],
      authorName: currentUser?.name || 'Society Admin',
      isUrgent
    };
    setNotices(prev => [newNotice, ...prev]);
  };

  const deleteNotice = (id: string) => {
    setNotices(prev => prev.filter(n => n.id !== id));
  };


  // Events
  const createEvent = (title: string, description: string, date: string, time: string, venue: string) => {
    const newEv: Event = {
      id: 'ev-' + Date.now(),
      title,
      description,
      date,
      time,
      venue,
      createdBy: currentUser?.name || 'Management',
      rsvps: []
    };
    setEvents(prev => [newEv, ...prev]);
  };

  const toggleEventRSVP = (eventId: string) => {
    if (!currentUser) return;
    setEvents(prev => prev.map(ev => {
      if (ev.id === eventId) {
        const emails = [...ev.rsvps];
        const index = emails.indexOf(currentUser.email);
        if (index > -1) {
          emails.splice(index, 1);
        } else {
          emails.push(currentUser.email);
        }
        return {
          ...ev,
          rsvps: emails
        };
      }
      return ev;
    }));
  };


  // Polls
  const createPoll = (question: string, options: string[], expiryDate: string, category: string) => {
    const optionItems: PollOption[] = options.map((opt, index) => ({
      id: 'o-' + Date.now() + '-' + index,
      text: opt,
      votes: 0
    }));
    const newPoll: Poll = {
      id: 'poll-' + Date.now(),
      question,
      options: optionItems,
      votedUsers: [],
      expiryDate,
      category
    };
    setPolls(prev => [newPoll, ...prev]);
  };

  const voteInPoll = (pollId: string, optionId: string) => {
    if (!currentUser) return;
    setPolls(prev => prev.map(p => {
      if (p.id === pollId) {
        if (p.votedUsers.includes(currentUser.email)) return p; // already voted
        const updatedOptions = p.options.map(opt => {
          if (opt.id === optionId) {
            return { ...opt, votes: opt.votes + 1 };
          }
          return opt;
        });
        return {
          ...p,
          options: updatedOptions,
          votedUsers: [...p.votedUsers, currentUser.email]
        };
      }
      return p;
    }));
  };


  // Facility bookings
  const bookFacility = (facilityName: string, date: string, timeSlot: string, fee: number) => {
    if (!currentUser) return { success: false, message: 'Must be logged in.' };
    
    // Check overlapping bookings
    const overlap = bookings.find(b => 
      b.facilityName.toLowerCase() === facilityName.toLowerCase() &&
      b.date === date && 
      b.timeSlot === timeSlot &&
      b.status === 'APPROVED'
    );

    if (overlap) {
      return { 
        success: false, 
        message: `This facility is already booked for this slot (${timeSlot}) on ${date}!`
      };
    }

    const newBooking: FacilityBooking = {
      id: 'bk-' + Date.now(),
      facilityName,
      bookedByEmail: currentUser.email,
      bookedByName: currentUser.name,
      unitId: currentUser.unitId,
      date,
      timeSlot,
      status: 'APPROVED', // Simulator auto-approves
      bookingFee: fee
    };

    setBookings(prev => [newBooking, ...prev]);
    return { success: true, message: 'Facility booked successfully!' };
  };

  const cancelBooking = (id: string) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status: 'CANCELLED' } as FacilityBooking : b));
  };

  const updateBookingStatus = (id: string, status: FacilityBooking['status']) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status } as FacilityBooking : b));
  };


  return (
    <AppContext.Provider value={{
      currentUser,
      login,
      logout,
      updateProfile,
      
      residents,
      flats,
      complaints,
      bills,
      visitors,
      notices,
      events,
      polls,
      bookings,
      documents,
      emergencyContacts,

      addResident,
      updateResident,
      deleteResident,
      addFamilyMember,
      deleteFamilyMember,

      updateFlat,
      generateMaintenanceBills,

      raiseComplaint,
      updateComplaintStatus,
      deleteComplaint,

      payBill,
      createCustomBill,

      preApproveVisitor,
      checkInVisitor,
      checkOutVisitor,
      deleteVisitor,

      createNotice,
      deleteNotice,

      createEvent,
      toggleEventRSVP,

      createPoll,
      voteInPoll,

      bookFacility,
      cancelBooking,
      updateBookingStatus
    }}>
      {children}
    </AppContext.Provider>
  );
};
