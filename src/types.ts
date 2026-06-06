/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'ADMIN' | 'RESIDENT';

export interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  phone: string;
}

export interface Resident {
  id: string;
  name: string;
  email: string;
  phone: string;
  intercom: string;
  unitId: string; // e.g. "A-101"
  role: 'OWNER' | 'TENANT';
  status: 'ACTIVE' | 'PENDING' | 'INACTIVE';
  familyMembers: FamilyMember[];
}

export interface Flat {
  id: string; // e.g. "A-101"
  block: string; // e.g. "A"
  floor: number;
  number: string; // e.g. "101"
  type: '2BHK' | '3BHK' | '4BHK' | 'PENTHOUSE';
  status: 'OCCUPIED' | 'RENTED' | 'VACANT' | 'MAINTENANCE';
  ownerName: string;
  ownerPhone: string;
  residentId?: string;
  sizeSqFt: number;
}

export interface Complaint {
  id: string;
  title: string;
  description: string;
  category: 'PLUMBING' | 'ELECTRICAL' | 'SECURITY' | 'CLEANING' | 'FACILITY' | 'PARKING' | 'OTHERS';
  raisedBy: string; // resident email
  raisedByName: string;
  unitId: string;
  date: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'RESOLVED';
  assignedTo?: string;
  resolution?: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
}

export interface Bill {
  id: string;
  unitId: string;
  title: string;
  amount: number;
  dueDate: string;
  status: 'PAID' | 'UNPAID' | 'OVERDUE';
  paidDate?: string;
  paymentMethod?: string;
  transactionId?: string;
  billingPeriod: string; // e.g. "June 2026"
}

export interface Visitor {
  id: string;
  name: string;
  phone: string;
  purpose: string;
  hostUnitId: string;
  hostName: string;
  expectedDate: string;
  status: 'PRE_APPROVED' | 'CHECKED_IN' | 'CHECKED_OUT';
  checkInTime?: string;
  checkOutTime?: string;
  vehicleNo?: string;
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  date: string;
  category: 'GENERAL' | 'BILLING' | 'EVENT' | 'EMERGENCY' | 'MAINTENANCE';
  authorName: string;
  isUrgent: boolean;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  venue: string;
  createdBy: string;
  rsvps: string[]; // List of resident emails
}

export interface PollOption {
  id: string;
  text: string;
  votes: number;
}

export interface Poll {
  id: string;
  question: string;
  options: PollOption[];
  votedUsers: string[]; // List of resident emails
  expiryDate: string;
  category: string;
}

export interface FacilityBooking {
  id: string;
  facilityName: string;
  bookedByEmail: string;
  bookedByName: string;
  unitId: string;
  date: string;
  timeSlot: string;
  status: 'APPROVED' | 'PENDING' | 'CANCELLED';
  bookingFee: number;
}

export interface Document {
  id: string;
  name: string;
  category: 'RULEBOOK' | 'CERTIFICATE' | 'FORM' | 'MEMBERSHIP' | 'FINANCIAL';
  size: string;
  uploadDate: string;
  url: string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  designation: string;
  phone: string;
  intercom?: string;
}
