/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Building2, User, Users, IndianRupee, MessageSquare, Megaphone, 
  Calendar, CheckSquare, Clock, Plus, Trash2, ArrowRight, Shield, 
  CheckCircle2, AlertTriangle, FileText, Download, Phone, MapPin, 
  ShieldCheck, ArrowUpRight, Check, HelpCircle, Loader2 
} from 'lucide-react';
import { Bill, Complaint, FacilityBooking, Visitor, Poll } from '../types';

interface ResidentViewsProps {
  activeTab: string;
}

export const ResidentViews: React.FC<{ activeTab: string }> = ({ activeTab }) => {
  const app = useApp();
  const currentUser = app.currentUser;

  // Active user data
  const userEmail = currentUser?.email || 'snehas.202ss@gmail.com';
  const myFlatUnit = currentUser?.unitId || 'A-101';

  // Sub-actions states
  const [showPayModal, setShowPayModal] = useState<Bill | null>(null);
  
  // Pay form fields
  const [payMethod, setPayMethod] = useState('UPI');
  const [cardNo, setCardNo] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [upiId, setUpiId] = useState('');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  // Profile update form
  const [profileName, setProfileName] = useState(currentUser?.name || 'Snehas S.');
  const [profilePhone, setProfilePhone] = useState(currentUser?.phone || '+91 98765 43210');
  const [profileIntercom, setProfileIntercom] = useState(currentUser?.intercom || '1101');
  const [isProfileEditing, setIsProfileEditing] = useState(false);

  // Add Family Form
  const [famName, setFamName] = useState('');
  const [famRelation, setFamRelation] = useState('Spouse');
  const [famPhone, setFamPhone] = useState('');
  const [showAddFam, setShowAddFam] = useState(false);

  // Raise Complaint Form
  const [compTitle, setCompTitle] = useState('');
  const [compDesc, setCompDesc] = useState('');
  const [compCategory, setCompCategory] = useState<Complaint['category']>('PLUMBING');
  const [compPriority, setCompPriority] = useState<Complaint['priority']>('MEDIUM');
  const [complaintSuccess, setComplaintSuccess] = useState('');

  // Pre-approve Visitor Form
  const [visName, setVisName] = useState('');
  const [visPhone, setVisPhone] = useState('');
  const [visPurpose, setVisPurpose] = useState('Guest visiting');
  const [visDate, setVisDate] = useState('');
  const [visVehicle, setVisVehicle] = useState('');
  const [visitorSuccess, setVisitorSuccess] = useState('');

  // Facility bookers
  const [facilityName, setFacilityName] = useState('Clubhouse Lounge Hall');
  const [bookDate, setBookDate] = useState('');
  const [bookSlot, setBookSlot] = useState('06:00 PM - 09:00 PM');
  const [bookingSuccess, setBookingSuccess] = useState('');
  const [bookingError, setBookingError] = useState('');

  // Filter lists derived to ACTIVE USER
  const myBills = app.bills.filter(b => b.unitId === myFlatUnit);
  const myUnpaidBills = myBills.filter(b => b.status !== 'PAID');
  const myPaidBills = myBills.filter(b => b.status === 'PAID');

  const myComplaints = app.complaints.filter(c => c.raisedBy.toLowerCase() === userEmail.toLowerCase());
  const myVisitors = app.visitors.filter(v => v.hostUnitId === myFlatUnit);
  const myBookings = app.bookings.filter(b => b.bookedByEmail.toLowerCase() === userEmail.toLowerCase());

  // Current user's full resident record for family list
  const activeResidentRecord = app.residents.find(r => r.email.toLowerCase() === userEmail.toLowerCase());

  // Form Submissions resolvers
  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    app.updateProfile(profileName, profilePhone, profileIntercom);
    setIsProfileEditing(false);
    alert('User Profile updated successfully!');
  };

  const handleAddFamilySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!famName) return;
    app.addFamilyMember({
      name: famName,
      relation: famRelation,
      phone: famPhone || '+91 90000 00000'
    });
    setFamName('');
    setFamPhone('');
    setShowAddFam(false);
  };

  const handleRaiseComplaintSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!compTitle || !compDesc) return;
    app.raiseComplaint(compTitle, compDesc, compCategory, compPriority);
    
    // reset form
    setCompTitle('');
    setCompDesc('');
    setComplaintSuccess('Your maintenance ticket has been registered in council log. Assigned supervisor will contact intercom shortly.');
    setTimeout(() => setComplaintSuccess(''), 5000);
  };

  const handleVisitorSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!visName || !visDate) return;
    app.preApproveVisitor(visName, visPhone, visPurpose, visDate, visVehicle);
    
    setVisName('');
    setVisPhone('');
    setVisVehicle('');
    setVisitorSuccess(`Visitor clearance ID issued successfully for ${visName}! Standard safety passcode sent.`);
    setTimeout(() => setVisitorSuccess(''), 5000);
  };

  const handleFacilityBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookDate) {
      setBookingError('Please select a valid booking date.');
      return;
    }
    setBookingError('');
    setBookingSuccess('');

    // Estimate booking price
    const rateCard: Record<string, number> = {
      'Clubhouse Lounge Hall': 1200,
      'Amphitheater Party Lawn': 3500,
      'Tennis Court Block A': 150,
      'Badminton Indoor Box': 100,
      'Swimming Pool Private Slot': 250,
    };

    const fee = rateCard[facilityName] || 500;
    
    const result = app.bookFacility(facilityName, bookDate, bookSlot, fee);
    if (result.success) {
      setBookingSuccess(`Clearance Approved: ${facilityName} booked for ${bookDate} (${bookSlot}). Custom fee ₹${fee} debited.`);
      setTimeout(() => setBookingSuccess(''), 6000);
    } else {
      setBookingError(result.message);
    }
  };

  const handleExecutePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!showPayModal) return;
    setIsProcessingPayment(true);

    setTimeout(() => {
      setIsProcessingPayment(false);
      app.payBill(showPayModal.id, payMethod);
      setShowPayModal(null);
      // clean form
      setCardNo('');
      setUpiId('');
      alert('Secure Sandbox Payment Transaction Completed Successfully!');
    }, 1200);
  };


  return (
    <div className="space-y-6">

      {/* RENDER DYNAMIC SUBPAGES */}

      {/* ================= RESIDENT DASHBOARD ================= */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          
          {/* Welcome Card */}
          <div className="bg-slate-900 text-white rounded-2xl p-6 relative overflow-hidden shadow-sm">
            <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-10 flex items-center justify-center">
              <Building2 className="w-48 h-48" />
            </div>
            
            <div className="relative space-y-1.5 md:w-2/3">
              <span className="text-[10px] bg-emerald-500 font-bold uppercase tracking-widest px-2.5 py-1 rounded-sm text-emerald-950 inline-block">
                Secure Resident Portal
              </span>
              <h1 className="text-xl md:text-2xl font-extrabold tracking-tight">
                Welcome home, {currentUser?.name || 'Snehas S.'}
              </h1>
              <p className="text-xs text-slate-300 leading-relaxed font-medium">
                You are registered at <strong className="text-emerald-400 font-semibold">Flat {myFlatUnit}</strong> as a Property Owner. Intercom, visitor pre-approvals, and payment clearances are active.
              </p>
            </div>
          </div>

          {/* Quick Stats Banner */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="bg-white p-5 rounded-xl border border-slate-100 flex items-center gap-4 shadow-xs">
              <div className="w-11 h-11 bg-rose-50 text-rose-600 rounded-lg flex items-center justify-center font-bold">
                <IndianRupee className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Unpaid Dues</p>
                <h3 className="text-xl font-bold text-slate-800 font-mono">
                  {myUnpaidBills.length} Invoices
                </h3>
                <p className="text-[10px] text-slate-500 mt-0.5">Sum: ₹{myUnpaidBills.reduce((s, b) => s + b.amount, 0).toLocaleString()}</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-100 flex items-center gap-4 shadow-xs">
              <div className="w-11 h-11 bg-amber-50 text-amber-600 rounded-lg flex items-center justify-center">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Raised Complaints</p>
                <h3 className="text-xl font-bold text-slate-800 font-mono">
                  {myComplaints.length} tickets
                </h3>
                <p className="text-[10px] text-emerald-600 font-medium">
                  {myComplaints.filter(c => c.status === 'RESOLVED').length} resolved successfully
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-100 flex items-center gap-4 shadow-xs">
              <div className="w-11 h-11 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">My Facility Bookings</p>
                <h3 className="text-xl font-bold text-slate-800 font-mono">
                  {myBookings.length} approved
                </h3>
                <p className="text-[10px] text-slate-500 mt-0.5">Check current schedules</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Live Polls Cast Screen */}
            <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-xs space-y-4">
              <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest border-b border-slate-50 pb-2">
                Active Ballot Voting Polls
              </h3>
              
              <div className="space-y-4.5">
                {app.polls.map(poll => {
                  const hasVoted = poll.votedUsers.includes(userEmail);
                  const totalVotes = poll.options.reduce((sum, o) => sum + o.votes, 0);

                  return (
                    <div key={poll.id} className="p-4 bg-slate-50 rounded-lg border border-slate-100 space-y-3">
                      <div className="flex justify-between items-start gap-4">
                        <h4 className="font-semibold text-slate-900 text-xs leading-snug">{poll.question}</h4>
                        <span className="text-[9px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded uppercase font-bold shrink-0">{poll.category}</span>
                      </div>

                      {hasVoted ? (
                        <div className="space-y-2 pt-1">
                          <span className="text-[9px] text-emerald-700 font-bold uppercase flex items-center gap-1 mb-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Ballot Registered! Real-Time statistics:
                          </span>
                          {poll.options.map(opt => {
                            const pct = totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
                            return (
                              <div key={opt.id} className="text-xs space-y-1">
                                <div className="flex justify-between font-medium text-slate-600">
                                  <span>{opt.text}</span>
                                  <span className="font-mono text-slate-500">{pct}% ({opt.votes} votes)</span>
                                </div>
                                <div className="w-full h-1.5 bg-slate-200 rounded">
                                  <div style={{ width: `${pct}%` }} className="h-full bg-emerald-500 rounded" />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="space-y-2 pt-1 font-semibold">
                          <p className="text-[10px] text-slate-400 uppercase tracking-wider font-medium">Cast Your Ballot Option:</p>
                          {poll.options.map(opt => (
                            <button
                              key={opt.id}
                              onClick={() => app.voteInPoll(poll.id, opt.id)}
                              className="w-full text-left px-3 py-2 bg-white hover:bg-emerald-50 hover:text-emerald-900 border border-slate-200 hover:border-emerald-300 rounded text-xs text-slate-700 transition cursor-pointer"
                            >
                              {opt.text}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Actions & Handyman Hotline */}
            <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-xs space-y-4">
              <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest border-b border-slate-50 pb-2">
                Emergency Intercom Shortcut Contacts
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-3">
                <div className="p-3 bg-red-50 hover:bg-red-100 rounded-lg border border-red-100 transition flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-white font-mono text-xs font-bold shrink-0">9</span>
                  <div>
                    <h4 className="font-bold text-slate-900 text-xs">Security Desk</h4>
                    <p className="text-[10px] text-red-700 font-mono mt-0.5">Active General Gate</p>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 hover:bg-slate-100 rounded-lg border border-slate-100 transition flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-white font-mono text-xs font-bold shrink-0">10</span>
                  <div>
                    <h4 className="font-bold text-slate-900 text-xs">Society Handyman</h4>
                    <p className="text-[10px] text-slate-600 font-mono mt-0.5">Plumber & Leakage</p>
                  </div>
                </div>
              </div>

              {/* Notice guidelines preview */}
              <div className="space-y-3.5 pt-3 border-t border-slate-50">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">General Advisory Board</h4>
                {app.notices.slice(0, 1).map(not => (
                  <div key={not.id} className="p-3.5 bg-slate-50 rounded-lg border-l-4 border-emerald-600 relative">
                    <h5 className="font-bold text-slate-800 text-xs shrink-0">{not.title}</h5>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">{not.content}</p>
                    <div className="flex justify-between items-center text-[9px] text-slate-400 font-mono mt-3">
                      <span>Ref: Management Bulletin</span>
                      <span>Date: {not.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      )}


      {/* ================= RESIDENT PROFILE ================= */}
      {activeTab === 'profile' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-xs lg:col-span-2 space-y-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900 leading-none">Resident Profile Record</h2>
              <p className="text-xs text-slate-500 mt-1 font-medium">Verify registered credentials, address parameters, and linked occupancy.</p>
            </div>

            {isProfileEditing ? (
              <form onSubmit={handleUpdateProfile} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider">Full Legal Name</label>
                    <input
                      type="text" required value={profileName} onChange={(e) => setProfileName(e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider">Contact Phone</label>
                    <input
                      type="text" required value={profilePhone} onChange={(e) => setProfilePhone(e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider font-mono">Buzzer Intercom</label>
                    <input
                      type="text" required value={profileIntercom} onChange={(e) => setProfileIntercom(e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider font-mono">Registered Email</label>
                    <input
                      type="text" disabled value={userEmail}
                      className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs text-slate-400 cursor-not-allowed"
                    />
                  </div>
                </div>

                <div className="flex gap-2 pt-3">
                  <button
                    type="submit"
                    className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded cursor-pointer transition uppercase"
                  >
                    Save Changes
                  </button>
                  <button
                    type="button" onClick={() => setIsProfileEditing(false)}
                    className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold text-xs rounded cursor-pointer transition"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-2 border-y border-slate-50 text-xs">
                  <div>
                    <span className="text-slate-400 uppercase tracking-widest text-[9px] block">Resident Holder</span>
                    <strong className="text-slate-800 text-sm mt-0.5 inline-block">{currentUser?.name || 'Snehas S.'}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 uppercase tracking-widest text-[9px] block">Assigned Flat unit</span>
                    <span className="font-mono bg-slate-100 text-slate-700 font-bold px-2 py-0.5 rounded text-xs mt-0.5 inline-block">{myFlatUnit}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 uppercase tracking-widest text-[9px] block">Contact phone</span>
                    <strong className="text-slate-700 mt-0.5 inline-block">{currentUser?.phone || '+91 98765 43210'}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 uppercase tracking-widest text-[9px] block">Intercom buzzer</span>
                    <strong className="text-slate-700 font-mono mt-0.5 inline-block">{currentUser?.intercom || '1101'}</strong>
                  </div>
                </div>

                <button
                  type="button" onClick={() => setIsProfileEditing(true)}
                  className="px-4 py-1.5 bg-slate-800 hover:bg-slate-950 text-white font-bold text-xs rounded cursor-pointer transition uppercase"
                >
                  Edit profile credentials
                </button>
              </div>
            )}
          </div>

          {/* Family members block (My Family Members) */}
          <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-xs space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest">My Family Members</h3>
              <button 
                onClick={() => setShowAddFam(!showAddFam)}
                className="text-[10px] text-emerald-600 hover:text-emerald-800 font-bold uppercase cursor-pointer"
              >
                {showAddFam ? 'Close Form' : '+ Add member'}
              </button>
            </div>

            {showAddFam && (
              <form onSubmit={handleAddFamilySubmit} className="p-3 bg-slate-50 rounded border border-slate-100 space-y-3">
                <div>
                  <label className="block text-[10px] font-semibold text-slate-600 uppercase tracking-wider mb-0.5">Member Name</label>
                  <input
                    type="text" required value={famName} onChange={(e) => setFamName(e.target.value)}
                    className="w-full px-2 py-1 bg-white border border-slate-200 rounded text-xs focus:outline-none"
                    placeholder="e.g. Rashmi S."
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-600 uppercase tracking-wider mb-0.5">Relation</label>
                    <select
                      value={famRelation} onChange={(e) => setFamRelation(e.target.value)}
                      className="w-full px-1.5 py-1 bg-white border border-slate-200 rounded text-xs"
                    >
                      <option value="Spouse">Spouse</option>
                      <option value="Son">Son</option>
                      <option value="Daughter">Daughter</option>
                      <option value="Parent">Parent</option>
                      <option value="Sibling">Sibling</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-600 uppercase tracking-wider mb-0.5">Phone (Optional)</label>
                    <input
                      type="text" value={famPhone} onChange={(e) => setFamPhone(e.target.value)}
                      className="w-full px-2 py-1 bg-white border border-slate-200 rounded text-xs"
                      placeholder="+91 900..."
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] rounded transition cursor-pointer"
                >
                  Onboard family member
                </button>
              </form>
            )}

            <div className="space-y-2.5">
              {activeResidentRecord?.familyMembers?.map(mem => (
                <div key={mem.id} className="p-3 bg-slate-50 rounded border border-slate-100/60 flex justify-between items-center">
                  <div>
                    <span className="font-bold text-slate-900 text-xs block">{mem.name}</span>
                    <span className="text-[10px] text-slate-400 font-medium font-mono">{mem.relation}</span>
                  </div>
                  <button
                    onClick={() => app.deleteFamilyMember(mem.id)}
                    className="p-1 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded transition cursor-pointer border border-transparent hover:border-red-150"
                    title="Remove family dependent"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
              {(!activeResidentRecord?.familyMembers || activeResidentRecord.familyMembers.length === 0) && (
                <p className="text-center text-xs text-slate-400 italic py-6">
                  No family members registered on file yet.
                </p>
              )}
            </div>
          </div>
          
        </div>
      )}


      {/* ================= MY BILLS ================= */}
      {activeTab === 'bills' && (
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-xs space-y-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900 leading-none">Dues Ledger & Receipts</h2>
            <p className="text-xs text-slate-500 mt-1 font-medium">Verify outstanding maintenance invoices details, electricity grids, and audit transcripts.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Unpaid dues screen */}
            <div className="border border-slate-150 rounded-xl p-5 space-y-4">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-50 pb-2">Active Unpaid Dues</h3>
              
              <div className="space-y-3">
                {myUnpaidBills.map(b => (
                  <div key={b.id} className="p-4 bg-amber-50/20 border border-amber-200/60 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <h4 className="font-bold text-slate-900 text-xs">{b.title}</h4>
                      <p className="text-[10px] text-slate-400 font-mono mt-0.5">Billing Period: {b.billingPeriod}</p>
                      <span className="text-[10px] text-red-600 font-semibold font-mono mt-1 block">Due Date: {b.dueDate}</span>
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                      <span className="font-mono font-extrabold text-slate-800 text-sm">₹{b.amount}</span>
                      <button
                        onClick={() => setShowPayModal(b)}
                        className="px-3 py-1.5 bg-slate-800 hover:bg-slate-950 text-white font-bold text-[10px] rounded cursor-pointer uppercase transition"
                      >
                        Pay Maintenance
                      </button>
                    </div>
                  </div>
                ))}
                {myUnpaidBills.length === 0 && (
                  <div className="p-10 text-center bg-emerald-50/10 rounded border border-emerald-100 text-emerald-800">
                    <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                    <span className="text-xs font-bold">Absolute Clearance! All monthly invoices have been settled in bank.</span>
                  </div>
                )}
              </div>
            </div>

            {/* Paid dues timeline */}
            <div className="border border-slate-150 rounded-xl p-5 space-y-4">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-50 pb-2">Completed Receipts Archive</h3>
              
              <div className="space-y-3.5 max-h-[350px] overflow-y-auto">
                {myPaidBills.map(b => (
                  <div key={b.id} className="p-3 bg-slate-50 rounded-lg flex justify-between items-center text-xs">
                    <div>
                      <h4 className="font-semibold text-slate-800">{b.title}</h4>
                      <span className="text-[10px] text-emerald-700 font-semibold font-mono">Paid {b.paidDate} ({b.paymentMethod})</span>
                      <span className="text-[9px] text-slate-400 font-mono block mt-0.5">TXN: {b.transactionId}</span>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="font-mono font-bold text-slate-800">₹{b.amount}</span>
                      <button
                        onClick={() => alert(`Simulated downloading payment receipt for transaction ID ${b.transactionId}.`)}
                        className="block text-[9px] text-emerald-600 hover:text-emerald-800 font-bold uppercase mt-1 cursor-pointer"
                      >
                        Download PDF
                      </button>
                    </div>
                  </div>
                ))}
                {myPaidBills.length === 0 && (
                  <p className="text-center text-slate-400 italic py-10">
                    No historical settlements documented.
                  </p>
                )}
              </div>
            </div>

          </div>
        </div>
      )}


      {/* ================= MY COMPLAINTS (RAISE & LIST) ================= */}
      {activeTab === 'complaints' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Raise Complaint Form */}
          <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-xs space-y-4 lg:col-span-1">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-50 pb-2 flex items-center gap-1.5">
              <Plus className="w-4 h-4 text-emerald-500" />
              Raise Maintenance Ticket
            </h3>

            {complaintSuccess && (
              <div className="p-3 bg-emerald-50 text-emerald-800 text-xs rounded-lg font-medium border border-emerald-100">
                {complaintSuccess}
              </div>
            )}

            <form onSubmit={handleRaiseComplaintSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider">Complaint Header / Title</label>
                <input
                  type="text" required value={compTitle} onChange={(e) => setCompTitle(e.target.value)}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-emerald-500"
                  placeholder="Seepage in garage space A-4"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider font-mono">Detailed Issue Statement</label>
                <textarea
                  rows={2} required value={compDesc} onChange={(e) => setCompDesc(e.target.value)}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-emerald-500 resize-none"
                  placeholder="Explain location, severity, when it started..."
                />
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider">Category</label>
                  <select
                    value={compCategory} onChange={(e) => setCompCategory(e.target.value as Complaint['category'])}
                    className="w-full px-1.5 py-1.5 border border-slate-200 rounded text-xs bg-white text-slate-700 font-medium"
                  >
                    <option value="PLUMBING">Plumbing Seepage</option>
                    <option value="ELECTRICAL">Elec. / Intercom</option>
                    <option value="SECURITY">Society Security</option>
                    <option value="CLEANING">Cleaning / Trash</option>
                    <option value="FACILITY">Amenities failure</option>
                    <option value="PARKING">Parking conflict</option>
                    <option value="OTHERS">Others Specific</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider">Priority Level</label>
                  <select
                    value={compPriority} onChange={(e) => setCompPriority(e.target.value as Complaint['priority'])}
                    className="w-full px-1.5 py-1.5 border border-slate-200 rounded text-xs bg-white text-slate-700 font-medium"
                  >
                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium level</option>
                    <option value="HIGH">High Urgent</option>
                  </select>
                </div>
              </div>

              {/* simulated files upload */}
              <div className="border border-slate-200 border-dashed rounded p-3 text-center">
                <span className="text-[10px] text-slate-400 font-mono block">Simulate File Attachments (.png, .mp4)</span>
                <button type="button" onClick={() => alert('Attachment simulated successfully!')} className="px-3 py-1 bg-slate-100 hover:bg-slate-200 rounded text-[10px] font-bold mt-1.5 text-slate-700 cursor-pointer">
                  Browse Files
                </button>
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded transition uppercase cursor-pointer"
              >
                Transmit Ticket to Secretary
              </button>
            </form>
          </div>

          {/* Historical Tickets lists */}
          <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-xs space-y-4 lg:col-span-2">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-50 pb-2">
              My Historical Grievance Logs
            </h3>

            <div className="space-y-4">
              {myComplaints.map(comp => {
                const labelColors = {
                  PENDING: 'bg-amber-50 text-amber-700 border-amber-100',
                  IN_PROGRESS: 'bg-blue-50 text-blue-700 border-blue-100',
                  RESOLVED: 'bg-emerald-50 text-emerald-700 border-emerald-100',
                }[comp.status];

                const prioLabel = {
                  HIGH: 'text-red-600 font-extrabold',
                  MEDIUM: 'text-amber-600 font-bold',
                  LOW: 'text-slate-400 font-medium',
                }[comp.priority];

                return (
                  <div key={comp.id} className="p-4 bg-slate-50 rounded-xl border border-slate-100/60 text-xs space-y-3">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm leading-snug">{comp.title}</h4>
                        <span className="text-[9px] text-slate-400 uppercase font-mono block mt-1">Submitted on: {comp.date} via Flat {comp.unitId}</span>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase border ${labelColors}`}>
                        {comp.status.replace('_', ' ')}
                      </span>
                    </div>

                    <p className="text-slate-600 text-xs leading-relaxed font-normal">{comp.description}</p>

                    <div className="grid grid-cols-2 gap-3 pt-2.5 border-t border-slate-200/50 text-[10px] text-slate-400 font-mono">
                      <div>
                        Priority: <span className={prioLabel}>{comp.priority}</span>
                      </div>
                      <div>
                        Dept: <span className="text-indigo-700 font-bold uppercase">{comp.category}</span>
                      </div>
                    </div>

                    {comp.assignedTo && (
                      <div className="bg-white p-2.5 rounded border border-slate-100 text-[10px] space-y-1 mt-1 font-mono">
                        <strong className="text-slate-700 block">Personnel Diagnostics:</strong>
                        <div>Assigned Supervisor: {comp.assignedTo}</div>
                        {comp.resolution && (
                          <div className="mt-1 text-emerald-700">Root Cause Resolved: {comp.resolution}</div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
              {myComplaints.length === 0 && (
                <p className="text-center text-slate-400 italic py-12">
                  No grievances documented in history.
                </p>
              )}
            </div>
          </div>
          
        </div>
      )}


      {/* ================= VISITOR REQUESTS / PRE-APPROVAL ================= */}
      {activeTab === 'visitors' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Pre approve Visitor Form */}
          <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-xs space-y-4 lg:col-span-1">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-50 pb-2">
              Issue Pre-approval Key
            </h3>

            {visitorSuccess && (
              <div className="p-3 bg-emerald-50 text-emerald-805 text-xs rounded-lg font-medium border border-emerald-100">
                {visitorSuccess}
              </div>
            )}

            <form onSubmit={handleVisitorSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider">Visitor name</label>
                <input
                  type="text" required value={visName} onChange={(e) => setVisName(e.target.value)}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-emerald-500"
                  placeholder="Guest / Courier name"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider">Phone number</label>
                  <input
                    type="text" value={visPhone} onChange={(e) => setVisPhone(e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded text-xs"
                    placeholder="+91 9777.. "
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider">Scheduled Date</label>
                  <input
                    type="date" required value={visDate} onChange={(e) => setVisDate(e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider font-mono">Declared reason</label>
                <input
                  type="text" required value={visPurpose} onChange={(e) => setVisPurpose(e.target.value)}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-emerald-500"
                  placeholder="Zomato / Handyman Repair"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider">Vehicle number (If driving)</label>
                <input
                  type="text" value={visVehicle} onChange={(e) => setVisVehicle(e.target.value)}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded text-xs uppercase"
                  placeholder="e.g. MH 12 PQ 8890"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded transition uppercase cursor-pointer"
              >
                Transmit Gate Pass Key
              </button>
            </form>
          </div>

          {/* List historical visitors */}
          <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-xs space-y-4 lg:col-span-2">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-50 pb-2">
              My Visitor Clearance Logs
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                    <th className="py-2.5 px-3">Visitor info</th>
                    <th className="py-2.5 px-3">Purpose / Duty</th>
                    <th className="py-2.5 px-3">Entry Timings</th>
                    <th className="py-2.5 px-3">Status</th>
                    <th className="py-2.5 px-3 select-none text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono">
                  {myVisitors.map(vis => {
                    const statusColors = {
                      PRE_APPROVED: 'bg-amber-50 text-amber-700 border-amber-100',
                      CHECKED_IN: 'bg-emerald-50 text-emerald-700 border-emerald-100',
                      CHECKED_OUT: 'bg-slate-100 text-slate-500 border-slate-200/60',
                    }[vis.status];

                    return (
                      <tr key={vis.id} className="hover:bg-slate-50/50 transition">
                        <td className="py-3 px-3">
                          <div className="font-bold text-slate-800">{vis.name}</div>
                          <div className="text-[10px] text-slate-400 font-normal mt-0.5">{vis.phone}</div>
                        </td>
                        <td className="py-3 px-3 font-semibold text-slate-600">
                          {vis.purpose}
                          {vis.vehicleNo && <span className="block text-[9px] text-slate-400 mt-1 uppercase">Vehicle: {vis.vehicleNo}</span>}
                        </td>
                        <td className="py-3 px-3 text-[10px] text-slate-500 font-medium">
                          <div>Expected: {vis.expectedDate}</div>
                          {vis.checkInTime && <div className="text-emerald-600 mt-0.5 font-bold">Entered: {vis.checkInTime}</div>}
                          {vis.checkOutTime && <div className="text-slate-400 mt-0.5">Exited: {vis.checkOutTime}</div>}
                        </td>
                        <td className="py-3 px-3">
                          <span className={`px-2 py-0.5 rounded text-[9px] font-bold border uppercase inline-block ${statusColors}`}>
                            {vis.status.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right">
                          <button
                            onClick={() => app.deleteVisitor(vis.id)}
                            className="p-1 hover:bg-slate-150 text-slate-400 hover:text-red-500 rounded transition cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                  {myVisitors.length === 0 && (
                    <tr>
                      <td colSpan={5} className="text-center py-8 text-slate-400 font-medium text-xs">
                        No active gate clearance logs raised.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
          
        </div>
      )}


      {/* ================= FACILITY BOOKING ================= */}
      {activeTab === 'bookings' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-xs space-y-4 lg:col-span-1">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-50 pb-2">
              Book Clubhouse Amenities
            </h3>

            {bookingSuccess && (
              <div className="p-3 bg-emerald-50 text-emerald-800 text-xs rounded-lg font-medium border border-emerald-100">
                {bookingSuccess}
              </div>
            )}
            
            {bookingError && (
              <div className="p-3 bg-red-50 text-red-700 text-xs rounded-lg font-medium border border-red-100">
                {bookingError}
              </div>
            )}

            <form onSubmit={handleFacilityBookingSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider">Select Amenity / Hall</label>
                <select
                  value={facilityName} onChange={(e) => setFacilityName(e.target.value)}
                  className="w-full px-2 py-1.5 border border-slate-200 rounded text-xs bg-white text-slate-700 font-medium focus:ring-1"
                >
                  <option value="Clubhouse Lounge Hall">Clubhouse Lounge Hall (₹1,200/slot)</option>
                  <option value="Amphitheater Party Lawn">Amphitheater Party Lawn (₹3,500/slot)</option>
                  <option value="Tennis Court Block A">Tennis Court Block A (₹150/hr)</option>
                  <option value="Badminton Indoor Box">Badminton Indoor Box (₹100/hr)</option>
                  <option value="Swimming Pool Private Slot">Swimming Pool Private Slot (₹250/slot)</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider">Desired Date</label>
                  <input
                    type="date" required value={bookDate} onChange={(e) => setBookDate(e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider">Time Slot</label>
                  <select
                    value={bookSlot} onChange={(e) => setBookSlot(e.target.value)}
                    className="w-full px-2 py-1.5 border border-slate-200 rounded text-xs bg-white text-slate-700"
                  >
                    <option value="07:00 AM - 09:00 AM">07:00 AM - 09:00 AM (Early)</option>
                    <option value="10:00 AM - 01:00 PM">10:00 AM - 01:00 PM (Mid morning)</option>
                    <option value="04:00 PM - 06:00 PM">04:00 PM - 06:00 PM (Sunset)</option>
                    <option value="06:00 PM - 09:00 PM">06:00 PM - 09:00 PM (Evening)</option>
                  </select>
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded border border-slate-100 text-[10px] space-y-1 text-slate-500 font-mono">
                <strong className="text-slate-700 block uppercase">Booking policies:</strong>
                <div>• Refundable if cancelled 24 hours prior.</div>
                <div>• Cleans and sanitations will be done by staff post use.</div>
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded transition uppercase cursor-pointer"
              >
                Book Facility Slot
              </button>
            </form>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-xs space-y-4 lg:col-span-2">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-50 pb-2">
              My Active Booking Receipts
            </h3>

            <div className="space-y-3.5">
              {myBookings.map(bk => {
                const isCancelled = bk.status === 'CANCELLED';
                return (
                  <div key={bk.id} className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs font-mono">
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm font-sans">{bk.facilityName}</h4>
                      <p className="text-[10px] text-slate-400 mt-1">Booked Date: {bk.date} ({bk.timeSlot})</p>
                      <p className="text-[10px] text-indigo-700 font-bold mt-1 uppercase">Fee Demanded: ₹{bk.bookingFee}</p>
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                      <span className={`px-2.5 py-0.5 rounded text-[9px] font-bold border uppercase ${
                        isCancelled ? 'bg-red-50 text-red-700 border-red-100' : 'bg-emerald-50 text-emerald-700 border-emerald-100'
                      }`}>
                        {bk.status}
                      </span>
                      {!isCancelled && (
                        <button
                          onClick={() => app.cancelBooking(bk.id)}
                          className="px-2 py-1 bg-red-100 hover:bg-red-200 text-red-700 font-bold text-[10px] rounded cursor-pointer uppercase transition"
                        >
                          Revoke Slot
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
              {myBookings.length === 0 && (
                <p className="text-center text-slate-400 italic py-12">
                  No active facility bookings registered in ledger.
                </p>
              )}
            </div>
          </div>
          
        </div>
      )}


      {/* ================= REGISTERED BULLETINS ================= */}
      {activeTab === 'notices' && (
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-xs space-y-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900 leading-none">Council Guidelines & Notice Bulletins</h2>
            <p className="text-xs text-slate-500 mt-1 font-medium">Coordinate community directives, water scheduling shutdowns, and annual general meeting agendas.</p>
          </div>

          <div className="space-y-4">
            {app.notices.map(not => (
              <div key={not.id} className="p-5 bg-slate-50 rounded-xl relative border border-slate-105">
                {not.isUrgent && (
                  <span className="absolute top-4 right-4 text-[9px] bg-red-100 text-red-700 border border-red-200 px-2 py-0.5 font-bold uppercase rounded">Emergency Alert</span>
                )}
                
                <span className="text-[10px] text-emerald-700 bg-emerald-50 font-bold px-2 py-0.5 rounded uppercase">{not.category} type</span>
                <h3 className="text-sm font-bold text-slate-900 mt-2 leading-snug">{not.title}</h3>
                
                <p className="text-xs text-slate-600 leading-relaxed mt-2.5">{not.content}</p>

                <div className="border-t border-slate-200/50 pt-3 mt-4 flex justify-between items-center text-[10px] text-slate-400 font-mono">
                  <span>Author: {not.authorName}</span>
                  <span>Broadcast: {not.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}


      {/* ================= TIMELINE EVENTS ================= */}
      {activeTab === 'events' && (
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-xs space-y-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900 leading-none">Society Cultural & Coordinated Calendar</h2>
            <p className="text-xs text-slate-500 mt-1 font-medium">Verify social gatherings and plant drives, toggle RSVP to join.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {app.events.map(ev => {
              const isJoined = ev.rsvps.includes(userEmail);

              return (
                <div key={ev.id} className="p-5 bg-slate-50 rounded-xl border border-slate-100 flex flex-col justify-between space-y-4 hover:shadow-xs transition">
                  <div className="space-y-2.5">
                    <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                      <span>Date: {ev.date}</span>
                      <span>Timing: {ev.time}</span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 leading-snug">{ev.title}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed font-normal">{ev.description}</p>
                    <div className="text-[10px] text-slate-400 font-mono">Venue: <strong className="text-slate-600 font-medium">{ev.venue}</strong></div>
                  </div>

                  <div className="border-t border-slate-200/50 pt-3 flex justify-between items-center">
                    <span className="font-mono text-[10px] font-bold text-emerald-600">
                      {ev.rsvps.length} members attending
                    </span>

                    <button
                      onClick={() => app.toggleEventRSVP(ev.id)}
                      className={`px-3 py-1.5 font-bold text-[10px] rounded cursor-pointer uppercase transition leading-none ${
                        isJoined 
                          ? 'bg-emerald-600 text-white hover:bg-emerald-700' 
                          : 'bg-slate-800 text-white hover:bg-slate-950'
                      }`}
                    >
                      {isJoined ? '✓ Attending RSVP' : 'RSVP to Join'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}


      {/* ================= RULES & DOCUMENTS ================= */}
      {activeTab === 'documents' && (
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-xs space-y-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900 leading-none">Bylaws, Certificates & Forms Archive</h2>
            <p className="text-xs text-slate-500 mt-1 font-medium">Retrieve downloadable templates, NOC forms, layout blueprints and audit transcripts safely.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {app.documents.map(doc => (
              <div key={doc.id} className="p-4 bg-slate-50 rounded-xl border border-slate-100/60 flex items-center justify-between hover:shadow-xs transition">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <FileText className="w-5.5 h-5.5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 text-xs shrink-0 truncate max-w-[200px]" title={doc.name}>
                      {doc.name}
                    </h4>
                    <span className="text-[10px] text-slate-400 font-mono font-medium tracking-wide block mt-0.5">
                      Type: {doc.category} ({doc.size})
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => alert(`Simulating file download of: ${doc.name}. Saved to Local Workspace as raw bin.`)}
                  className="p-1 px-2.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 font-bold cursor-pointer hover:text-slate-900 transition flex items-center gap-1.5 text-[9px] uppercase font-mono"
                >
                  <Download className="w-3.5 h-3.5" /> Save
                </button>
              </div>
            ))}
          </div>
        </div>
      )}


      {/* ================= EMERGENCY DETAILS ================= */}
      {activeTab === 'emergency' && (
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-xs space-y-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900 leading-none">Society Helpdesk Emergency Contacts</h2>
            <p className="text-xs text-slate-500 mt-1 font-medium">Keep these primary numbers saved for immediate utility emergencies.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {app.emergencyContacts.map(ec => (
              <div key={ec.id} className="p-4 bg-slate-50 rounded-xl border border-slate-100/60 flex flex-col justify-between hover:shadow-xs transition">
                <div>
                  <span className="text-[9px] font-mono font-bold text-indigo-700 uppercase">{ec.designation}</span>
                  <h3 className="font-bold text-slate-900 text-sm mt-1.5 leading-none">{ec.name}</h3>
                </div>

                <div className="border-t border-slate-200/50 pt-3 mt-4 space-y-2 text-xs font-mono">
                  <div className="flex items-center gap-2 cursor-pointer font-bold text-slate-800" onClick={() => alert(`Dialing phone channel: ${ec.phone}`)}>
                    <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{ec.phone}</span>
                  </div>
                  {ec.intercom && (
                    <div className="text-[10px] text-slate-400">
                      Intercom Buzzer: <strong className="text-indigo-600 font-bold">{ec.intercom}</strong>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}


      {/* ================= SANDBOX PAYMENT GATEWAY MODAL OVERLAY ================= */}
      {showPayModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full overflow-hidden border border-slate-100 relative font-sans">
            
            <div className="p-5 bg-slate-900 text-white flex justify-between items-center">
              <div>
                <span className="text-[9px] uppercase tracking-widest text-emerald-400 font-bold block">SBI Secure Pay Gateway Simulator</span>
                <h3 className="text-sm font-bold mt-1">Clearing dues for Flat {myFlatUnit}</h3>
              </div>
              <button 
                onClick={() => setShowPayModal(null)}
                className="text-white bg-slate-800/80 hover:bg-slate-800 hover:text-red-400 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold leading-none cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleExecutePayment} className="p-6 space-y-4">
              
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex justify-between items-center text-xs">
                <div>
                  <span className="text-slate-400 font-semibold block uppercase text-[9px]">Bill description:</span>
                  <strong className="text-slate-800 font-bold tracking-tight text-[13px]">{showPayModal.title}</strong>
                </div>
                <div className="text-right">
                  <span className="text-slate-400 font-semibold block uppercase text-[9px]">Outstanding Sum:</span>
                  <strong className="text-rose-600 font-extrabold text-sm font-mono">₹{showPayModal.amount}</strong>
                </div>
              </div>

              {/* Payment Method Selector */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Select payment sandbox</label>
                <div className="grid grid-cols-2 gap-3 bg-slate-100 p-1 rounded-lg">
                  <button
                    type="button" onClick={() => setPayMethod('UPI')}
                    className={`py-1.5 text-xs font-semibold rounded cursor-pointer transition uppercase ${
                      payMethod === 'UPI' ? 'bg-white text-emerald-800 shadow-xs' : 'text-slate-500'
                    }`}
                  >
                    UPI Sandbox
                  </button>
                  <button
                    type="button" onClick={() => setPayMethod('Card')}
                    className={`py-1.5 text-xs font-semibold rounded cursor-pointer transition uppercase ${
                      payMethod === 'Card' ? 'bg-white text-emerald-800 shadow-xs' : 'text-slate-500'
                    }`}
                  >
                    Credit / Debit Card
                  </button>
                </div>
              </div>

              {payMethod === 'Card' && (
                <div className="space-y-3.5">
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-700 uppercase mb-1">Card number</label>
                    <input
                      type="text" required value={cardNo} onChange={(e) => setCardNo(e.target.value)}
                      placeholder="4111 8890 1200 4432"
                      className="w-full px-3 py-1.5 border border-slate-200 rounded text-xs focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-semibold text-slate-700 uppercase mb-1">Expiry Date</label>
                      <input
                        type="text" required placeholder="MM/YY" value={cardExpiry} onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full px-3 py-1.5 border border-slate-200 rounded text-xs focus:outline-none text-center font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold text-slate-700 uppercase mb-1">CVV Code</label>
                      <input
                        type="password" required placeholder="•••" value={cardCvv} onChange={(e) => setCardCvv(e.target.value)}
                        maxLength={3}
                        className="w-full px-3 py-1.5 border border-slate-200 rounded text-xs focus:outline-none text-center font-mono"
                      />
                    </div>
                  </div>
                </div>
              )}

              {payMethod === 'UPI' && (
                <div>
                  <label className="block text-[10px] font-semibold text-slate-700 uppercase mb-1">UPI Address (Virtual Payment ID)</label>
                  <input
                    type="text" required value={upiId} onChange={(e) => setUpiId(e.target.value)}
                    placeholder="snehas@oksbi"
                    className="w-full px-3 py-1.5 border border-slate-200 rounded text-xs font-mono"
                  />
                  <span className="text-[10px] text-slate-400 mt-1 block">Specify any dummy UPI handle to simulate safe settlement.</span>
                </div>
              )}

              <div className="pt-4 border-t border-slate-100 flex gap-2">
                <button
                  type="button" onClick={() => setShowPayModal(null)}
                  className="w-1/3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold text-xs rounded transition uppercase cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isProcessingPayment}
                  className="flex-1 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded transition uppercase flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {isProcessingPayment ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Contacting Bank...
                    </>
                  ) : (
                    <>
                      Simulate ₹{showPayModal.amount} Receipt settlement
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
