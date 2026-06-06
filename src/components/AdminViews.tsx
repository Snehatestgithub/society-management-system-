/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  CollectionAreaChart, DonutProgress, ComplaintCategoryChart 
} from './CommonCharts';
import { 
  Users, Home, UserCheck, MessageSquare, IndianRupee, Megaphone, 
  Calendar, BarChart3, Settings, ClipboardList, Plus, Search, 
  Trash2, CheckCircle, Clock, AlertTriangle, Filter, Eye, Download, 
  ExternalLink, Mail, Phone, Smile, ArrowUpRight, CheckSquare, Sparkles
} from 'lucide-react';
import { Complaint, Flat, Resident, Notice, Event, Poll, Visitor, Bill } from '../types';

interface AdminViewsProps {
  activeTab: string;
}

export const AdminViews: React.FC<AdminViewsProps> = ({ activeTab }) => {
  const app = useApp();

  // Unified Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');

  // Modal forms states
  const [showAddResModal, setShowAddResModal] = useState(false);
  const [showAddBillModal, setShowAddBillModal] = useState(false);
  const [showAddNoticeModal, setShowAddNoticeModal] = useState(false);
  const [showAddEventModal, setShowAddEventModal] = useState(false);
  const [showAddPollModal, setShowAddPollModal] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);

  // Form Inputs
  // Resident Form
  const [resName, setResName] = useState('');
  const [resEmail, setResEmail] = useState('');
  const [resPhone, setResPhone] = useState('');
  const [resIntercom, setResIntercom] = useState('');
  const [resUnitId, setResUnitId] = useState('A-101');
  const [resRole, setResRole] = useState<'OWNER' | 'TENANT'>('OWNER');

  // Custom Bill Form
  const [billUnitId, setBillUnitId] = useState('A-101');
  const [billTitle, setBillTitle] = useState('Utility Surcharge');
  const [billAmount, setBillAmount] = useState('1500');
  const [billPeriod, setBillPeriod] = useState('June 2026');

  // Broadcast Notice Form
  const [noticeTitle, setNoticeTitle] = useState('');
  const [noticeContent, setNoticeContent] = useState('');
  const [noticeCategory, setNoticeCategory] = useState<Notice['category']>('GENERAL');
  const [noticeUrgent, setNoticeUrgent] = useState(false);

  // Event creation Form
  const [eventTitle, setEventTitle] = useState('');
  const [eventDesc, setEventDesc] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventTime, setEventTime] = useState('');
  const [eventVenue, setEventVenue] = useState('');

  // Poll creation Form
  const [pollQues, setPollQues] = useState('');
  const [pollOpt1, setPollOpt1] = useState('');
  const [pollOpt2, setPollOpt2] = useState('');
  const [pollOpt3, setPollOpt3] = useState('');
  const [pollExpiry, setPollExpiry] = useState('');
  const [pollCat, setPollCat] = useState('General');

  // Complaint action updates
  const [compWorker, setCompWorker] = useState('');
  const [compResolution, setCompResolution] = useState('');

  // Society settings inputs
  const [socName, setSocName] = useState('Green Woods Residencies');
  const [socAddress, setSocAddress] = useState('Survey No. 44/2, Central Avenue Phase 2, Near IT Park');
  const [socIncr, setSocIncr] = useState('3200');

  // State calculations
  const totalOccupiedFlats = app.flats.filter(f => f.status === 'OCCUPIED' || f.status === 'RENTED').length;
  const occupancyRate = Math.round((totalOccupiedFlats / app.flats.length) * 100);
  
  const pendingComplaintsCount = app.complaints.filter(c => c.status !== 'RESOLVED').length;
  const solvedComplaintsCount = app.complaints.filter(c => c.status === 'RESOLVED').length;
  const complaintSolvedRate = app.complaints.length > 0 
    ? Math.round((solvedComplaintsCount / app.complaints.length) * 100) 
    : 100;

  const totalCollectedAmount = app.bills.filter(b => b.status === 'PAID').reduce((sum, b) => sum + b.amount, 0);
  const totalUnpaidAmount = app.bills.filter(b => b.status !== 'PAID').reduce((sum, b) => sum + b.amount, 0);
  const totalGeneratedAmount = totalCollectedAmount + totalUnpaidAmount;
  const collectionRate = totalGeneratedAmount > 0 
    ? Math.round((totalCollectedAmount / totalGeneratedAmount) * 100) 
    : 100;

  const activeVisitors = app.visitors.filter(v => v.status === 'CHECKED_IN');

  const filteredResidents = app.residents.filter(res => 
    searchQuery === '' || 
    res.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    res.unitId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    res.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredFlats = app.flats.filter(f => {
    const queryMatch = searchQuery === '' || f.id.toLowerCase().includes(searchQuery.toLowerCase()) || f.ownerName.toLowerCase().includes(searchQuery.toLowerCase());
    const statusMatch = filterStatus === 'ALL' || f.status === filterStatus;
    return queryMatch && statusMatch;
  });

  const filteredComplaints = app.complaints.filter(c => {
    const queryMatch = searchQuery === '' || c.title.toLowerCase().includes(searchQuery.toLowerCase()) || c.unitId.toLowerCase().includes(searchQuery.toLowerCase());
    const statusMatch = filterStatus === 'ALL' || c.status === filterStatus;
    return queryMatch && statusMatch;
  });

  const filteredBills = app.bills.filter(b => {
    const queryMatch = searchQuery === '' || b.unitId.toLowerCase().includes(searchQuery.toLowerCase()) || b.title.toLowerCase().includes(searchQuery.toLowerCase());
    const statusMatch = filterStatus === 'ALL' || b.status === filterStatus;
    return queryMatch && statusMatch;
  });

  const filteredVisitors = app.visitors.filter(v => {
    const queryMatch = searchQuery === '' || v.name.toLowerCase().includes(searchQuery.toLowerCase()) || v.hostUnitId.toLowerCase().includes(searchQuery.toLowerCase());
    const statusMatch = filterStatus === 'ALL' || v.status === filterStatus;
    return queryMatch && statusMatch;
  });


  // Form Submission Resolvers
  const handleResidentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resName || !resEmail) return;
    app.addResident({
      name: resName,
      email: resEmail,
      phone: resPhone || '+91 90000 00000',
      intercom: resIntercom || '101',
      unitId: resUnitId,
      role: resRole,
      status: 'ACTIVE',
      familyMembers: []
    });
    // Reset Form
    setResName('');
    setResEmail('');
    setResPhone('');
    setResIntercom('');
    setShowAddResModal(false);
  };

  const handleBillSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    app.createCustomBill({
      unitId: billUnitId,
      title: billTitle,
      amount: Number(billAmount) || 1200,
      billingPeriod: billPeriod
    });
    setShowAddBillModal(false);
  };

  const handleNoticeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noticeTitle || !noticeContent) return;
    app.createNotice(noticeTitle, noticeContent, noticeCategory, noticeUrgent);
    setNoticeTitle('');
    setNoticeContent('');
    setNoticeUrgent(false);
    setShowAddNoticeModal(false);
  };

  const handleEventSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventTitle || !eventDate) return;
    app.createEvent(eventTitle, eventDesc, eventDate, eventTime || '06:00 PM', eventVenue || 'Club Room');
    setEventTitle('');
    setEventDesc('');
    setEventDate('');
    setEventTime('');
    setEventVenue('');
    setShowAddEventModal(false);
  };

  const handlePollSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pollQues || !pollOpt1 || !pollOpt2) return;
    const opts = [pollOpt1, pollOpt2];
    if (pollOpt3) opts.push(pollOpt3);
    app.createPoll(pollQues, opts, pollExpiry || '2026-06-30', pollCat);
    setPollQues('');
    setPollOpt1('');
    setPollOpt2('');
    setPollOpt3('');
    setPollExpiry('');
    setShowAddPollModal(false);
  };

  const handleUpdateComplaint = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedComplaint) return;
    app.updateComplaintStatus(
      selectedComplaint.id,
      selectedComplaint.status,
      compWorker || undefined,
      compResolution || undefined
    );
    setCompWorker('');
    setCompResolution('');
    setSelectedComplaint(null);
  };

  const handleGlobalBillBatch = () => {
    if (confirm(`Are you sure you want to generate June 2026 Monthly maintenance bills of ₹${socIncr} for all occupied residential flats?`)) {
      app.generateMaintenanceBills('June 2026', Number(socIncr) || 3200);
      alert('Monthly maintenance demands compiled successfully for all occupied flats!');
    }
  };


  return (
    <div className="space-y-6">

      {/* RENDER ACTIVE TAB */}

      {/* ================= ADMIN HOME / DASHBOARD ================= */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          
          {/* Dashboard Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white p-5 rounded-xl border border-slate-100 flex items-center gap-4 shadow-xs">
              <div className="w-12 h-12 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Residents</p>
                <h3 className="text-2xl font-bold text-slate-800 font-mono">{app.residents.length}</h3>
                <p className="text-[10px] text-emerald-600 mt-0.5 font-medium">+2 registered this week</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-100 flex items-center gap-4 shadow-xs">
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600">
                <Home className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Occupancy</p>
                <h3 className="text-2xl font-bold text-slate-800 font-mono">{occupancyRate}%</h3>
                <p className="text-[10px] text-slate-500 mt-0.5 font-medium">{totalOccupiedFlats} / {app.flats.length} units leased</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-100 flex items-center gap-4 shadow-xs">
              <div className="w-12 h-12 bg-amber-50 rounded-lg flex items-center justify-center text-amber-500">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Active Complaints</p>
                <h3 className="text-2xl font-bold text-slate-800 font-mono">{pendingComplaintsCount}</h3>
                <p className="text-[10px] text-slate-500 mt-0.5 font-medium">{complaintSolvedRate}% resolve efficiency</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-100 flex items-center gap-4 shadow-xs">
              <div className="w-12 h-12 bg-rose-50 rounded-lg flex items-center justify-center text-rose-600">
                <IndianRupee className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Collections</p>
                <h3 className="text-2xl font-bold text-slate-800 font-mono">₹{totalCollectedAmount / 1000}k</h3>
                <p className="text-[10px] text-emerald-600 mt-0.5 font-medium">{collectionRate}% payment index</p>
              </div>
            </div>
          </div>

          {/* Quick Actions Panel */}
          <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-xs">
            <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-widest mb-4 flex items-center gap-1.5 border-b border-slate-50 pb-2">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              Operations Launcher
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              <button 
                onClick={() => setShowAddResModal(true)}
                className="p-3.5 bg-slate-50 hover:bg-emerald-50 rounded-lg border border-slate-100 hover:border-emerald-200 transition text-center cursor-pointer group"
              >
                <Plus className="w-5 h-5 mx-auto text-slate-500 group-hover:text-emerald-600 mb-1.5" />
                <span className="block text-xs font-semibold text-slate-700 group-hover:text-emerald-800">Add Resident</span>
              </button>

              <button 
                onClick={handleGlobalBillBatch}
                className="p-3.5 bg-slate-50 hover:bg-emerald-50 rounded-lg border border-slate-100 hover:border-emerald-200 transition text-center cursor-pointer group"
              >
                <IndianRupee className="w-5 h-5 mx-auto text-slate-500 group-hover:text-emerald-600 mb-1.5" />
                <span className="block text-xs font-semibold text-slate-700 group-hover:text-emerald-800">Generate Bills</span>
              </button>

              <button 
                onClick={() => setShowAddNoticeModal(true)}
                className="p-3.5 bg-slate-50 hover:bg-emerald-50 rounded-lg border border-slate-100 hover:border-emerald-200 transition text-center cursor-pointer group"
              >
                <Megaphone className="w-5 h-5 mx-auto text-slate-500 group-hover:text-emerald-600 mb-1.5" />
                <span className="block text-xs font-semibold text-slate-700 group-hover:text-emerald-800">Issue Notice</span>
              </button>

              <button 
                onClick={() => setShowAddEventModal(true)}
                className="p-3.5 bg-slate-50 hover:bg-emerald-50 rounded-lg border border-slate-100 hover:border-emerald-200 transition text-center cursor-pointer group"
              >
                <Calendar className="w-5 h-5 mx-auto text-slate-500 group-hover:text-emerald-600 mb-1.5" />
                <span className="block text-xs font-semibold text-slate-700 group-hover:text-emerald-800">Create Event</span>
              </button>

              <button 
                onClick={() => setShowAddPollModal(true)}
                className="p-3.5 bg-slate-50 hover:bg-emerald-50 rounded-lg border border-slate-100 hover:border-emerald-200 transition text-center cursor-pointer group"
              >
                <ClipboardList className="w-5 h-5 mx-auto text-slate-500 group-hover:text-emerald-600 mb-1.5" />
                <span className="block text-xs font-semibold text-slate-700 group-hover:text-emerald-800">Launch Poll</span>
              </button>

              <button 
                onClick={() => setShowAddBillModal(true)}
                className="p-3.5 bg-slate-50 hover:bg-emerald-50 rounded-lg border border-slate-100 hover:border-emerald-200 transition text-center cursor-pointer group"
              >
                <IndianRupee className="w-5 h-5 mx-auto text-slate-500 group-hover:text-emerald-600 mb-1.5" />
                <span className="block text-xs font-semibold text-slate-700 group-hover:text-emerald-800">Custom Charge</span>
              </button>
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-xs lg:col-span-2">
              <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-widest mb-4">Financial Demand & Cashflow Audit</h3>
              <div className="h-48">
                <CollectionAreaChart />
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-xs flex flex-col justify-between">
              <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-widest mb-4">Core Efficiencies</h3>
              <div className="space-y-4">
                <DonutProgress percentage={collectionRate} label="Collection Index" sublabel="Maintenance receipts received" colorHex="#10B981" />
                <DonutProgress percentage={complaintSolvedRate} label="Complaint Resolution" sublabel="Resolved tickets out of total raised" colorHex="#F59E0B" />
              </div>
            </div>
          </div>

          {/* Activity grids */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Notices Board */}
            <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-xs">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-widest">Active Society Notice Board</h3>
                <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded font-bold uppercase">Public bulletins</span>
              </div>
              <div className="space-y-4">
                {app.notices.slice(0, 3).map(not => (
                  <div key={not.id} className="p-3 bg-slate-50 rounded-lg border-l-4 border-slate-300 relative">
                    {not.isUrgent && (
                      <span className="absolute top-3 right-3 text-[9px] bg-red-100 text-red-700 px-2 py-0.5 font-bold uppercase rounded">Emergency</span>
                    )}
                    <h4 className="font-semibold text-slate-800 text-xs leading-snug">{not.title}</h4>
                    <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">{not.content}</p>
                    <div className="flex justify-between items-center mt-2.5 text-[10px] text-slate-400 font-mono">
                      <span>By {not.authorName}</span>
                      <span>{not.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Events */}
            <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-xs">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-widest">Upcoming Club Events</h3>
                <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded font-bold uppercase">Activity board</span>
              </div>
              <div className="space-y-4.5">
                {app.events.map(ev => (
                  <div key={ev.id} className="flex gap-4.5 border-b border-slate-50 pb-3 last:border-0 last:pb-0">
                    <div className="w-12 h-12 shrink-0 bg-slate-100 border border-slate-200 rounded flex flex-col items-center justify-center font-mono">
                      <span className="text-xs font-bold text-slate-800 leading-none">{ev.date.split('-')[2]}</span>
                      <span className="text-[9px] text-slate-400 uppercase mt-1">June</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-slate-900 text-xs leading-none truncate">{ev.title}</h4>
                      <p className="text-[11px] text-slate-500 mt-1 leading-snug">{ev.venue} at {ev.time}</p>
                      <p className="text-[10px] text-emerald-600 font-mono mt-1.5">{ev.rsvps.length} members attending</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      )}


      {/* ================= RESIDENTS MANAGEMENT ================= */}
      {activeTab === 'residents' && (
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 leading-none">Registered Residents directory</h2>
              <p className="text-xs text-slate-500 mt-1 font-medium">Verify resident profiles, flat allocations, and family dependencies.</p>
            </div>
            <button 
              onClick={() => setShowAddResModal(true)}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-lg flex items-center gap-1.5 cursor-pointer shadow-xs transition"
            >
              <Plus className="w-4 h-4" /> Add Resident Profile
            </button>
          </div>

          {/* Search bar */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition"
              placeholder="Search active listings by resident name, flat number, or email..."
            />
          </div>

          <div className="overflow-x-auto min-h-[300px]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                  <th className="py-3 px-4">Resident details</th>
                  <th className="py-3 px-4">Unit Alloc.</th>
                  <th className="py-3 px-4">Ownership</th>
                  <th className="py-3 px-4">Communication</th>
                  <th className="py-3 px-4">Dependents</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 text-xs">
                {filteredResidents.map(res => (
                  <tr key={res.id} className="hover:bg-slate-50/50 transition">
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-slate-900">{res.name}</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{res.email}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-mono bg-slate-100 text-slate-700 font-bold px-2 py-0.5 rounded text-[11px] border border-slate-200/40">
                        {res.unitId}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        res.role === 'OWNER' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100/50' : 'bg-blue-50 text-blue-700 border border-blue-100/50'
                      }`}>
                        {res.role}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-mono font-medium text-slate-600">
                      <div><Phone className="w-3 h-3 inline mr-1 text-slate-400" />{res.phone}</div>
                      <div className="text-[10px] mt-0.5"><Smile className="w-3 h-3 inline mr-1 text-slate-400" />Intercom: {res.intercom}</div>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-500 font-semibold">{res.familyMembers?.length || 0} registered</td>
                    <td className="py-3.5 px-4 text-right select-none">
                      <button 
                        onClick={() => app.deleteResident(res.id)}
                        className="p-1.5 hover:bg-red-50 text-slate-400 hover:text-red-600 rounded cursor-pointer transition border border-transparent hover:border-red-100"
                        title="Deregister Profile"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredResidents.length === 0 && (
                  <tr>
                    <td colSpan={6} className="text-center py-10 text-slate-400 font-medium font-mono text-xs">
                      No resident records found matches search query.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}


      {/* ================= FLATS / UNITS MANAGEMENT ================= */}
      {activeTab === 'flats' && (
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 leading-none">Units & Occupancy Grid</h2>
              <p className="text-xs text-slate-500 mt-1 font-medium">Coordinate residential layout details, size allocations, and current status codes.</p>
            </div>
            
            {/* Filters */}
            <div className="flex gap-2">
              {['ALL', 'OCCUPIED', 'RENTED', 'VACANT', 'MAINTENANCE'].map(st => (
                <button
                  key={st}
                  onClick={() => setFilterStatus(st)}
                  className={`px-3 py-1 text-[10px] font-bold rounded cursor-pointer transition uppercase ${
                    filterStatus === st 
                      ? 'bg-slate-800 text-white' 
                      : 'bg-slate-50 text-slate-500 hover:bg-slate-100 border border-slate-200/50'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {filteredFlats.map(fl => {
              const statusColors = {
                OCCUPIED: 'border-emerald-600 bg-emerald-50/10',
                RENTED: 'border-blue-500 bg-blue-50/10',
                VACANT: 'border-slate-300 bg-slate-50/10',
                MAINTENANCE: 'border-amber-500 bg-amber-50/10',
              }[fl.status];

              const statusLabels = {
                OCCUPIED: 'text-emerald-700 bg-emerald-50',
                RENTED: 'text-blue-700 bg-blue-50',
                VACANT: 'text-slate-500 bg-slate-100',
                MAINTENANCE: 'text-amber-700 bg-amber-50',
              }[fl.status];

              return (
                <div key={fl.id} className={`p-4 border-2 rounded-xl flex flex-col justify-between h-42 shadow-xs transition hover:shadow ${statusColors}`}>
                  <div className="flex justify-between items-start">
                    <span className="text-sm font-bold font-mono text-slate-800">Unit {fl.id}</span>
                    <span className={`px-2 py-0.5 text-[9px] font-bold rounded uppercase ${statusLabels}`}>{fl.status}</span>
                  </div>

                  <div className="mt-3 text-xs">
                    <div className="text-slate-400 font-mono text-[10px]">Host Owner:</div>
                    <div className="font-semibold text-slate-800 truncate">{fl.ownerName || 'Society Handyman'}</div>
                    {fl.ownerPhone && (
                      <div className="text-[10px] text-slate-500 mt-0.5 font-mono">{fl.ownerPhone}</div>
                    )}
                  </div>

                  <div className="border-t border-slate-100 pt-2 mt-2 flex justify-between items-center text-[10px] text-slate-400 font-mono">
                    <span>{fl.type} Layout</span>
                    <span>{fl.sizeSqFt} sq ft</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}


      {/* ================= VISITOR MANAGEMENT ================= */}
      {activeTab === 'visitors' && (
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-xs space-y-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900 leading-none">Security Gate Access Registry</h2>
            <p className="text-xs text-slate-500 mt-1 font-medium">Verify visitor codes, entry/exit timestamps, and validate hosts.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-between">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition"
                placeholder="Search logs by visitor name or unit number..."
              />
            </div>
            
            <div className="flex gap-2">
              {['ALL', 'PRE_APPROVED', 'CHECKED_IN', 'CHECKED_OUT'].map(st => (
                <button
                  key={st}
                  onClick={() => setFilterStatus(st)}
                  className={`px-3 py-1 text-[10px] font-bold rounded cursor-pointer transition uppercase ${
                    filterStatus === st 
                      ? 'bg-slate-800 text-white' 
                      : 'bg-slate-50 text-slate-400 hover:bg-slate-100 border border-slate-200/50'
                  }`}
                >
                  {st.replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto min-h-[300px]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                  <th className="py-3 px-4">Visitor particulars</th>
                  <th className="py-3 px-4">Host Particulars</th>
                  <th className="py-3 px-4">Declared Purpose</th>
                  <th className="py-3 px-4">Check-In Status</th>
                  <th className="py-3 px-4">Vehicle info</th>
                  <th className="py-3 px-4 text-right">Access Controls</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 text-xs">
                {filteredVisitors.map(vis => {
                  const labelColors = {
                    PRE_APPROVED: 'bg-amber-50 text-amber-700 border-amber-100',
                    CHECKED_IN: 'bg-emerald-50 text-emerald-700 border-emerald-100',
                    CHECKED_OUT: 'bg-slate-100 text-slate-500 border-slate-200/60',
                  }[vis.status];

                  return (
                    <tr key={vis.id} className="hover:bg-slate-50/50 transition">
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-slate-900">{vis.name}</div>
                        <div className="text-[10px] text-slate-400 mt-0.5 font-mono">{vis.phone}</div>
                      </td>
                      <td className="py-3.5 px-4 font-mono font-semibold">
                        <div>Flat {vis.hostUnitId}</div>
                        <div className="text-[10px] text-slate-400 font-normal">{vis.hostName}</div>
                      </td>
                      <td className="py-3.5 px-4 text-slate-700 font-medium">
                        {vis.purpose}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className={`px-2.5 py-0.5 rounded text-[9px] font-bold border uppercase inline-block ${labelColors}`}>
                          {vis.status.replace('_', ' ')}
                        </span>
                        {vis.checkInTime && (
                          <div className="text-[10px] text-slate-400 mt-1 font-mono">
                            In: {vis.checkInTime}
                          </div>
                        )}
                        {vis.checkOutTime && (
                          <div className="text-[10px] text-slate-400 font-mono">
                            Out: {vis.checkOutTime}
                          </div>
                        )}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-slate-500 font-semibold uppercase">
                        {vis.vehicleNo || 'NA'}
                      </td>
                      <td className="py-3.5 px-4 text-right select-none">
                        <div className="flex gap-2.5 justify-end">
                          {vis.status === 'PRE_APPROVED' && (
                            <button
                              onClick={() => app.checkInVisitor(vis.id)}
                              className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] rounded cursor-pointer transition uppercase"
                            >
                              Check In
                            </button>
                          )}
                          {vis.status === 'CHECKED_IN' && (
                            <button
                              onClick={() => app.checkOutVisitor(vis.id)}
                              className="px-2.5 py-1 bg-rose-500 hover:bg-rose-600 text-white font-bold text-[10px] rounded cursor-pointer transition uppercase"
                            >
                              Check Out
                            </button>
                          )}
                          <button
                            onClick={() => app.deleteVisitor(vis.id)}
                            className="p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-red-500 transition cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {filteredVisitors.length === 0 && (
                  <tr>
                    <td colSpan={6} className="text-center py-10 text-slate-400 font-medium font-mono text-xs">
                      No security clearance logs matching active standards.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}


      {/* ================= COMPLAINTS MANAGEMENT ================= */}
      {activeTab === 'complaints' && (
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-xs space-y-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900 leading-none">Maintenance Helpdesk tickets</h2>
            <p className="text-xs text-slate-500 mt-1 font-medium">Assign technicians, diagnose grievances, and archive resolved cases.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-between">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition"
                placeholder="Search grievances by keyword or flat identifier..."
              />
            </div>
            
            <div className="flex gap-2">
              {['ALL', 'PENDING', 'IN_PROGRESS', 'RESOLVED'].map(st => (
                <button
                  key={st}
                  onClick={() => setFilterStatus(st)}
                  className={`px-3 py-1 text-[10px] font-bold rounded cursor-pointer transition uppercase ${
                    filterStatus === st 
                      ? 'bg-slate-800 text-white' 
                      : 'bg-slate-50 text-slate-400 hover:bg-slate-100 border border-slate-200/50'
                  }`}
                >
                  {st.replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto min-h-[300px]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                  <th className="py-3 px-4">Grievance particulars</th>
                  <th className="py-3 px-4">Sender</th>
                  <th className="py-3 px-4">Priority level</th>
                  <th className="py-3 px-4">Submission Date</th>
                  <th className="py-3 px-4">Staff Assigned</th>
                  <th className="py-3 px-4 text-right">Action controls</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 text-xs">
                {filteredComplaints.map(comp => {
                  const badgeColors = {
                    PENDING: 'bg-amber-50 text-amber-700 border-amber-100',
                    IN_PROGRESS: 'bg-blue-50 text-blue-700 border-blue-100',
                    RESOLVED: 'bg-emerald-50 text-emerald-700 border-emerald-100',
                  }[comp.status];

                  const prioColors = {
                    HIGH: 'text-red-600 bg-red-50 border-red-100',
                    MEDIUM: 'text-amber-600 bg-amber-50 border-amber-100',
                    LOW: 'text-slate-500 bg-slate-50 border-slate-200/50',
                  }[comp.priority];

                  return (
                    <tr key={comp.id} className="hover:bg-slate-50/50 transition">
                      <td className="py-3.5 px-4 max-w-[280px]">
                        <div className="font-semibold text-slate-900 leading-snug">{comp.title}</div>
                        <div className="text-[10px] text-slate-400 mt-1 line-clamp-1">{comp.description}</div>
                        <span className="inline-block mt-2 font-mono text-[9px] font-semibold text-indigo-700 uppercase leading-none">
                          Category: {comp.category}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono">
                        <div className="font-bold text-slate-800">Flat {comp.unitId}</div>
                        <div className="text-[10px] text-slate-400 font-normal">{comp.raisedByName}</div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold border uppercase inline-block ${prioColors}`}>
                          {comp.priority}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-500 font-mono font-medium">
                        {comp.date}
                      </td>
                      <td className="py-3.5 px-4 text-slate-700">
                        {comp.assignedTo ? (
                          <span className="font-medium inline-flex items-center gap-1">
                            <Users className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            {comp.assignedTo}
                          </span>
                        ) : (
                          <span className="text-slate-400 italic">Unassigned</span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex gap-2 justify-end select-none">
                          <button
                            onClick={() => {
                              setSelectedComplaint(comp);
                              setCompWorker(comp.assignedTo || '');
                              setCompResolution(comp.resolution || '');
                            }}
                            className="px-2.5 py-1 bg-slate-800 hover:bg-slate-950 text-white font-bold text-[10px] rounded cursor-pointer transition uppercase flex items-center gap-1"
                          >
                            <Settings className="w-3 h-3" /> Diagnose
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {filteredComplaints.length === 0 && (
                  <tr>
                    <td colSpan={6} className="text-center py-10 text-slate-400 font-medium font-mono text-xs">
                      No matching maintenance logs present in system.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}


      {/* ================= BILLS & MAINTENANCE MANAGEMENT ================= */}
      {activeTab === 'maintenance' && (
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 leading-none">Receipt Ledger</h2>
              <p className="text-xs text-slate-500 mt-1 font-medium">Track resident payments, generate recurring utility collections, or define ad-hoc levies.</p>
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={handleGlobalBillBatch}
                className="px-3 py-2 bg-slate-800 hover:bg-slate-950 text-white font-semibold text-xs rounded-lg transition cursor-pointer inline-flex items-center gap-1"
              >
                <Plus className="w-4 h-4" /> Run Mass Invoice Demands
              </button>
              <button
                onClick={() => setShowAddBillModal(true)}
                className="px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-lg transition cursor-pointer inline-flex items-center gap-1"
              >
                <Plus className="w-4 h-4" /> Issue Custom Bill
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100/60 text-xs">
            <div>
              <span className="text-slate-400 font-mono font-medium block">Total Demand:</span>
              <span className="text-lg font-extrabold text-slate-800 font-mono">₹{totalGeneratedAmount.toLocaleString()}</span>
            </div>
            <div>
              <span className="text-slate-400 font-mono font-medium block">Total Receipts Realized:</span>
              <span className="text-lg font-extrabold text-emerald-600 font-mono">₹{totalCollectedAmount.toLocaleString()}</span>
            </div>
            <div>
              <span className="text-slate-400 font-mono font-medium block">Unpaid / Defaulters backlog:</span>
              <span className="text-lg font-extrabold text-rose-500 font-mono font-mono">₹{totalUnpaidAmount.toLocaleString()}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-between">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition"
                placeholder="Search ledger by flat identifier or bill title..."
              />
            </div>
            
            <div className="flex gap-2">
              {['ALL', 'PAID', 'UNPAID', 'OVERDUE'].map(st => (
                <button
                  key={st}
                  onClick={() => setFilterStatus(st)}
                  className={`px-3 py-1 text-[10px] font-bold rounded cursor-pointer transition uppercase ${
                    filterStatus === st 
                      ? 'bg-slate-800 text-white' 
                      : 'bg-slate-50 text-slate-400 hover:bg-slate-100 border border-slate-200/50'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto min-h-[300px]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                  <th className="py-3 px-4">Flat unit</th>
                  <th className="py-3 px-4">Description</th>
                  <th className="py-3 px-4 text-right">Sum Demanded</th>
                  <th className="py-3 px-4">Due Date</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Settlement particulars</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 text-xs">
                {filteredBills.map(b => {
                  const billColors = {
                    PAID: 'bg-emerald-50 text-emerald-700 border-emerald-100/50',
                    UNPAID: 'bg-amber-50 text-amber-700 border-amber-100/50',
                    OVERDUE: 'bg-rose-50 text-rose-700 border-rose-100/50',
                  }[b.status];

                  return (
                    <tr key={b.id} className="hover:bg-slate-50/50 transition">
                      <td className="py-3.5 px-4">
                        <span className="font-mono bg-slate-100 text-slate-800 font-bold px-2.5 py-0.5 rounded border border-slate-200/40">
                          {b.unitId}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-slate-900">{b.title}</div>
                        <div className="text-[10px] text-slate-400 font-mono mt-0.5">Period: {b.billingPeriod}</div>
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-bold text-slate-800">
                        ₹{b.amount.toLocaleString()}
                      </td>
                      <td className="py-3.5 px-4 font-mono font-semibold text-slate-500">
                        {b.dueDate}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold border uppercase inline-block ${billColors}`}>
                          {b.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 max-w-[200px]">
                        {b.status === 'PAID' ? (
                          <div className="leading-snug">
                            <span className="text-[10px] text-slate-400 font-mono">Date: {b.paidDate}</span>
                            <div className="text-[10px] text-[10px] text-slate-500 font-mono truncate">ID: {b.transactionId}</div>
                          </div>
                        ) : (
                          <span className="text-slate-400 italic">Pre-auth pending</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
                {filteredBills.length === 0 && (
                  <tr>
                    <td colSpan={6} className="text-center py-10 text-slate-400 font-medium font-mono text-xs">
                      No active invoices match the current filter query parameters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}


      {/* ================= NOTICES MANAGEMENT ================= */}
      {activeTab === 'notices' && (
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 leading-none">Bulletins & Announcements log</h2>
              <p className="text-xs text-slate-500 mt-1 font-medium">Broadcast safety precautions, scheduled downtime notices, and committee bylaws.</p>
            </div>
            <button 
              onClick={() => setShowAddNoticeModal(true)}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-lg flex items-center gap-1.5 cursor-pointer shadow-xs transition"
            >
              <Plus className="w-4 h-4" /> Broadcast Bulletin
            </button>
          </div>

          <div className="space-y-4">
            {app.notices.map(not => (
              <div key={not.id} className="p-5 bg-slate-50 rounded-xl relative border border-slate-100 hover:shadow-xs transition duration-200">
                <div className="flex justify-between items-start gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 text-[9px] font-bold rounded uppercase ${
                        not.isUrgent 
                          ? 'bg-rose-100 text-rose-700 border border-rose-200' 
                          : 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                      }`}>
                        {not.category}
                      </span>
                      {not.isUrgent && <span className="text-[10px] font-bold text-red-600 uppercase flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5" /> High priority</span>}
                    </div>
                    <h3 className="text-sm font-bold text-slate-950 mt-1.5 leading-snug">{not.title}</h3>
                  </div>
                  <button 
                    onClick={() => app.deleteNotice(not.id)}
                    className="p-1 hover:bg-slate-200 text-slate-400 hover:text-red-500 rounded cursor-pointer transition shrink-0"
                    title="Remove bulletin"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                
                <p className="text-xs text-slate-600 leading-relaxed max-w-4xl mt-3">{not.content}</p>

                <div className="border-t border-slate-200/50 pt-3 mt-4 flex justify-between items-center text-[10px] text-slate-400 font-mono">
                  <span>Authorized by: <strong className="text-slate-500 font-medium">{not.authorName}</strong></span>
                  <span>Published on: {not.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}


      {/* ================= EVENTS MANAGEMENT ================= */}
      {activeTab === 'events' && (
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 leading-none">Coordinated Society calendar</h2>
              <p className="text-xs text-slate-500 mt-1 font-medium">Create cultural celebrations, sports matches, and park cleanup drills.</p>
            </div>
            <button 
              onClick={() => setShowAddEventModal(true)}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-lg flex items-center gap-1.5 cursor-pointer shadow-xs transition"
            >
              <Plus className="w-4 h-4" /> Create Calendar Event
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {app.events.map(ev => (
              <div key={ev.id} className="p-5 bg-slate-50 rounded-xl border border-slate-100 flex flex-col justify-between hover:shadow-xs transition">
                <div>
                  <div className="flex justify-between items-start gap-4">
                    <span className="font-mono text-[10px] bg-slate-200 text-slate-700 font-bold px-2.5 py-0.5 rounded">
                      {ev.date}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">Slot: {ev.time}</span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 mt-3 leading-snug">{ev.title}</h3>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{ev.description}</p>
                </div>

                <div className="border-t border-slate-200/50 pt-3.5 mt-4 flex justify-between items-center text-[10px] text-slate-400 font-mono">
                  <span>Venue: <strong className="text-slate-600 font-medium">{ev.venue}</strong></span>
                  <span className="bg-emerald-50 text-emerald-800 font-bold px-2 py-0.5 rounded text-[9px] uppercase">
                    {ev.rsvps.length} RSVP replies
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}


      {/* ================= POLLS MANAGEMENT ================= */}
      {activeTab === 'polls' && (
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 leading-none">Consensus & Poll metrics</h2>
              <p className="text-xs text-slate-500 mt-1 font-medium">Verify resident inputs on structural and facility changes in real-time.</p>
            </div>
            <button 
              onClick={() => setShowAddPollModal(true)}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-lg flex items-center gap-1.5 cursor-pointer shadow-xs transition"
            >
              <Plus className="w-4 h-4" /> Initiate Voting Poll
            </button>
          </div>

          <div className="space-y-6">
            {app.polls.map(poll => {
              const totalVotes = poll.options.reduce((sum, o) => sum + o.votes, 0);

              return (
                <div key={poll.id} className="p-5 bg-slate-50 rounded-xl border border-slate-100 space-y-4 max-w-3xl">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <span className="text-[9px] font-bold text-indigo-700 uppercase bg-indigo-50 px-2 py-0.5 rounded">
                        {poll.category} category
                      </span>
                      <h3 className="text-sm font-bold text-slate-900 mt-2 leading-snug">{poll.question}</h3>
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono whitespace-nowrap">Expires: {poll.expiryDate}</span>
                  </div>

                  <div className="space-y-3">
                    {poll.options.map(opt => {
                      const votePerc = totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
                      return (
                        <div key={opt.id} className="space-y-1">
                          <div className="flex justify-between items-center text-xs">
                            <span className="font-medium text-slate-700">{opt.text}</span>
                            <span className="font-mono text-slate-500 font-semibold">{opt.votes} votes ({votePerc}%)</span>
                          </div>
                          <div className="w-full h-2 rounded bg-slate-200/50 overflow-hidden">
                            <div style={{ width: `${votePerc}%` }} className="h-full rounded bg-indigo-600 transition-all duration-500" />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="border-t border-slate-200/60 pt-3 flex justify-between items-center text-[10px] text-slate-400 font-mono">
                    <span>Total Participants: <strong>{totalVotes} valid ballots</strong></span>
                    <span>Admin verification stamp active</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}


      {/* ================= REPORTS & ANALYTICS ================= */}
      {activeTab === 'analytics' && (
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-xs space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-lg font-bold text-slate-900 leading-none">Financial Compliance & Grievance Auditing</h2>
              <p className="text-xs text-slate-500 mt-1 font-medium">Verify cashflow streams, billing deficits, and resolve times.</p>
            </div>
            
            {/* Download Spreadsheet Simulation */}
            <button
              onClick={() => {
                alert('Downloading generated FY26 Society Fiscal Audit Excel Spreedsheet simulated. Saving to local workspace...');
              }}
              className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-950 text-white font-semibold text-xs rounded-lg flex items-center gap-1.5 cursor-pointer shadow-xs transition"
            >
              <Download className="w-4 h-4" /> Export Report (CSV)
            </button>
          </div>

          {/* Key Indicators row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-slate-50 p-5 rounded-xl border border-slate-100 text-center space-y-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Collection Rate Deficit</span>
              <div className="text-2xl font-extrabold text-slate-800 font-mono">₹{totalUnpaidAmount.toLocaleString()}</div>
              <p className="text-[10px] text-slate-400 mt-1">Outstanding collections due since June 15th</p>
            </div>
            <div className="bg-slate-50 p-5 rounded-xl border border-slate-100 text-center space-y-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Average Resolve Duration</span>
              <div className="text-2xl font-extrabold text-emerald-600 font-mono">1.8 Working Days</div>
              <p className="text-[10px] text-slate-400 mt-1">From initial ticket submission to staff resolve</p>
            </div>
            <div className="bg-slate-50 p-5 rounded-xl border border-slate-100 text-center space-y-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Operational Sinking Reserve</span>
              <div className="text-2xl font-extrabold text-blue-600 font-mono">₹4,20,000</div>
              <p className="text-[10px] text-slate-400 mt-1">Safely reserved in Bank of India FD ledger</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Financial chart */}
            <div className="p-5 border border-slate-100 rounded-xl space-y-4">
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide border-b border-slate-50 pb-2">Collections vs. Outflows (H1 Breakdown)</h3>
              <div className="h-56">
                <CollectionAreaChart />
              </div>
            </div>

            {/* Complaints diagnostics */}
            <div className="p-5 border border-slate-100 rounded-xl space-y-4 flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide border-b border-slate-50 pb-2">Grievances categories density</h3>
                <p className="text-xs text-slate-500 mt-1">Acknowledge department load metrics and streamline personnel rosters.</p>
              </div>

              <div className="mt-4">
                <ComplaintCategoryChart data={[
                  { category: 'Plumbing Seepage', count: 4, colorClass: 'bg-blue-500' },
                  { category: 'Intercom / Elevator Electricals', count: 6, colorClass: 'bg-amber-500' },
                  { category: 'Common Cleaning Logistics', count: 3, colorClass: 'bg-emerald-500' },
                  { category: 'Parking Infringements', count: 2, colorClass: 'bg-rose-500' },
                ]} />
              </div>
            </div>

          </div>
        </div>
      )}


      {/* ================= SETTINGS PAGE ================= */}
      {activeTab === 'settings' && (
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-xs max-w-3xl space-y-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900 leading-none">Council Administration Settings</h2>
            <p className="text-xs text-slate-500 mt-1 font-medium">Coordinate default rates, security locks, and credential records.</p>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); alert('Society council parameters saved successfully!'); }} className="space-y-4.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Residential Appellation / Name</label>
                <input
                  type="text"
                  required
                  value={socName}
                  onChange={(e) => setSocName(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Monthly Base Maintenance Levy (₹)</label>
                <input
                  type="number"
                  required
                  value={socIncr}
                  onChange={(e) => setSocIncr(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Mailing / Postal Address</label>
              <textarea
                rows={2}
                value={socAddress}
                onChange={(e) => setSocAddress(e.target.value)}
                className="w-full px-3.5 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition resize-none"
              />
            </div>

            <div className="p-4 bg-slate-50 rounded-xl space-y-2 border border-slate-100">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1">
                <CheckSquare className="w-3.5 h-3.5 text-emerald-600" /> Council Security Mandates
              </h4>
              <div className="text-xs text-slate-600 space-y-1.5 mt-2">
                <label className="flex items-center gap-2 cursor-pointer font-medium">
                  <input type="checkbox" defaultChecked className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500" />
                  Mandate expected Pre-approvals on delivery vehicles during late hours.
                </label>
                <label className="flex items-center gap-2 cursor-pointer font-medium">
                  <input type="checkbox" defaultChecked className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500" />
                  Transmit auto-notification SMS alert to Host upon gate check-in.
                </label>
                <label className="flex items-center gap-2 cursor-pointer font-medium">
                  <input type="checkbox" defaultChecked className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500" />
                  Apply ₹500 structural penalty if maintenance unpaid over 45 days.
                </label>
              </div>
            </div>

            <button
              type="submit"
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-lg shadow-xs cursor-pointer transition uppercase"
            >
              Commit Council Configuration
            </button>
          </form>
        </div>
      )}


      {/* ================= MODALS & FORMS OVERLAYS ================= */}

      {/* 1. Add Resident Modal */}
      {showAddResModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-xl shadow-xl border border-slate-100 max-w-md w-full p-6 relative">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest border-b border-slate-100 pb-2">
              Deregister Profile & Onboard Resident
            </h3>
            
            <form onSubmit={handleResidentSubmit} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider">Resident Full Name</label>
                <input
                  type="text" required value={resName} onChange={(e) => setResName(e.target.value)}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-emerald-500 focus:border-emerald-600"
                  placeholder="e.g. Ramesh Patel"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider">Email Address</label>
                  <input
                    type="email" required value={resEmail} onChange={(e) => setResEmail(e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-emerald-500 focus:border-emerald-600"
                    placeholder="name@gmail.com"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider">Phone Number</label>
                  <input
                    type="text" value={resPhone} onChange={(e) => setResPhone(e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-emerald-500 focus:border-emerald-600"
                    placeholder="+91 94000 12000"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider">Unit Allocation</label>
                  <select
                    value={resUnitId} onChange={(e) => setResUnitId(e.target.value)}
                    className="w-full px-2 py-1.5 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-emerald-500 bg-white"
                  >
                    {app.flats.map(f => (
                      <option key={f.id} value={f.id}>Flat {f.id} ({f.type})</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider">Intercom Buzzer</label>
                  <input
                    type="text" value={resIntercom} onChange={(e) => setResIntercom(e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-emerald-500 focus:border-emerald-600"
                    placeholder="1201"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider">Ownership Status</label>
                <div className="flex gap-4 text-xs font-semibold mt-1">
                  <label className="flex items-center gap-1 text-slate-700 cursor-pointer">
                    <input type="radio" name="resAddRole" checked={resRole === 'OWNER'} onChange={() => setResRole('OWNER')} className="text-emerald-600 focus:ring-emerald-500" />
                    Property Owner (Resident)
                  </label>
                  <label className="flex items-center gap-1 text-slate-700 cursor-pointer">
                    <input type="radio" name="resAddRole" checked={resRole === 'TENANT'} onChange={() => setResRole('TENANT')} className="text-emerald-600 focus:ring-emerald-500" />
                    Tenant (Lease holder)
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button" onClick={() => setShowAddResModal(false)}
                  className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold text-xs rounded transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded transition cursor-pointer"
                >
                  Confirm Registration
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2. Custom Bill Modal */}
      {showAddBillModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-xl shadow-xl border border-slate-100 max-w-sm w-full p-6">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest border-b border-slate-100 pb-2">Issue Custom Levy</h3>
            <form onSubmit={handleBillSubmit} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider">Unit ID</label>
                <select
                  value={billUnitId} onChange={(e) => setBillUnitId(e.target.value)}
                  className="w-full px-2 py-1.5 border border-slate-200 rounded text-xs bg-white focus:ring-1 focus:ring-emerald-500"
                >
                  {app.flats.map(f => (
                    <option key={f.id} value={f.id}>Flat {f.id} (Owner: {f.ownerName})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider">Bill Title</label>
                <input
                  type="text" required value={billTitle} onChange={(e) => setBillTitle(e.target.value)}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-emerald-500"
                  placeholder="Water Utility overconsumption"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider">Amount (₹)</label>
                  <input
                    type="number" required value={billAmount} onChange={(e) => setBillAmount(e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider">Period</label>
                  <input
                    type="text" required value={billPeriod} onChange={(e) => setBillPeriod(e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-emerald-500"
                    placeholder="June 2026"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button" onClick={() => setShowAddBillModal(false)}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold text-xs rounded cursor-pointer transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded cursor-pointer transition"
                >
                  Issue Levy Invoice
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 3. Add Notice Modal */}
      {showAddNoticeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-xl shadow-xl border border-slate-100 max-w-md w-full p-6">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest border-b border-slate-100 pb-2">Broadcast Board Bulletin</h3>
            <form onSubmit={handleNoticeSubmit} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider">Bulletin Title</label>
                <input
                  type="text" required value={noticeTitle} onChange={(e) => setNoticeTitle(e.target.value)}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-emerald-500"
                  placeholder="e.g. Mandatory AC cleaning directive"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider font-mono">Detailed Content of Broadcast</label>
                <textarea
                  rows={3} required value={noticeContent} onChange={(e) => setNoticeContent(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-emerald-500 resize-none"
                  placeholder="Brief context detailing timings, criteria, and outcomes..."
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider">Tag Category</label>
                  <select
                    value={noticeCategory} onChange={(e) => setNoticeCategory(e.target.value as Notice['category'])}
                    className="w-full px-2 py-1.5 border border-slate-200 rounded text-xs bg-white focus:ring-1 focus:ring-emerald-500"
                  >
                    <option value="GENERAL">General Bulletin</option>
                    <option value="EMERGENCY">Emergency Issue</option>
                    <option value="BILLING">Billing Reminder</option>
                    <option value="MAINTENANCE">Scheduled Maintenance</option>
                    <option value="EVENT">Sports or Festival</option>
                  </select>
                </div>
                
                <div className="flex items-center gap-2 font-semibold text-xs text-slate-700 pt-5">
                  <input
                    type="checkbox" checked={noticeUrgent} onChange={(e) => setNoticeUrgent(e.target.checked)}
                    className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                  />
                  Mark as Emergency!
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button" onClick={() => setShowAddNoticeModal(false)}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold text-xs rounded cursor-pointer transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded cursor-pointer transition"
                >
                  Publish Bulletin Now
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 4. Add Event Modal */}
      {showAddEventModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-xl shadow-xl border border-slate-100 max-w-md w-full p-6">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest border-b border-slate-100 pb-2">Plan Club Sport/Celebration</h3>
            <form onSubmit={handleEventSubmit} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider">Event Name</label>
                <input
                  type="text" required value={eventTitle} onChange={(e) => setEventTitle(e.target.value)}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-emerald-500"
                  placeholder="Independence Day cultural gala"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider font-mono">Brief Description</label>
                <textarea
                  rows={2} value={eventDesc} onChange={(e) => setEventDesc(e.target.value)}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-emerald-500 resize-none"
                  placeholder="Invite residents to RSVP, outline programs..."
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider">Proposed Date</label>
                  <input
                    type="date" required value={eventDate} onChange={(e) => setEventDate(e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider font-mono">Timings</label>
                  <input
                    type="text" value={eventTime} onChange={(e) => setEventTime(e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-emerald-500"
                    placeholder="06:30 PM"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider">Venue</label>
                <input
                  type="text" value={eventVenue} onChange={(e) => setEventVenue(e.target.value)}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-emerald-500"
                  placeholder="Central Amphitheater"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button" onClick={() => setShowAddEventModal(false)}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold text-xs rounded cursor-pointer transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded cursor-pointer transition"
                >
                  Confirm Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 5. Add Poll Modal */}
      {showAddPollModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-xl shadow-xl border border-slate-100 max-w-sm w-full p-6">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest border-b border-slate-100 pb-2">Launch Consensus Poll</h3>
            <form onSubmit={handlePollSubmit} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider">Poll Query / Question</label>
                <input
                  type="text" required value={pollQues} onChange={(e) => setPollQues(e.target.value)}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-emerald-500"
                  placeholder="Should we restrict late swimming pool hours?"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider">Option A</label>
                <input
                  type="text" required value={pollOpt1} onChange={(e) => setPollOpt1(e.target.value)}
                  className="w-full px-3 py-1 bg-slate-50 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-emerald-500"
                  placeholder="Yes, enforce strictly"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider">Option B</label>
                <input
                  type="text" required value={pollOpt2} onChange={(e) => setPollOpt2(e.target.value)}
                  className="w-full px-3 py-1 bg-slate-50 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-emerald-500"
                  placeholder="No, keep open 24x7"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider">Option C (Optional)</label>
                <input
                  type="text" value={pollOpt3} onChange={(e) => setPollOpt3(e.target.value)}
                  className="w-full px-3 py-1 bg-slate-55 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-emerald-500"
                  placeholder="Only on festival weekends"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider">Expiry date</label>
                  <input
                    type="date" value={pollExpiry} onChange={(e) => setPollExpiry(e.target.value)}
                    className="w-full px-3 py-1 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider">Theme category</label>
                  <input
                    type="text" value={pollCat} onChange={(e) => setPollCat(e.target.value)}
                    className="w-full px-3 py-1 border border-slate-200 rounded text-xs"
                    placeholder="Amenities"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button" onClick={() => setShowAddPollModal(false)}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold text-xs rounded cursor-pointer transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded cursor-pointer transition"
                >
                  Boot Ballot Poll
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 6. Complaint Diagnose Modal */}
      {selectedComplaint && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-xl shadow-xl border border-slate-100 max-w-md w-full p-6">
            <div className="flex justify-between items-start border-b border-slate-150 pb-2">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest font-mono">
                Diagnose Grievance Complaint #{selectedComplaint.id.slice(-5)}
              </h3>
              <button 
                onClick={() => setSelectedComplaint(null)} 
                className="text-slate-400 hover:text-slate-700 text-xs font-bold font-mono"
              >
                ✕ Close
              </button>
            </div>

            <div className="mt-4 space-y-3 bg-slate-50 p-3 rounded text-xs">
              <div>
                <strong className="text-slate-800">Problem Title:</strong> {selectedComplaint.title}
              </div>
              <div>
                <strong className="text-slate-800 font-medium">Issue Detail:</strong>
                <p className="text-slate-600 mt-1">{selectedComplaint.description}</p>
              </div>
              <div className="flex justify-between text-[11px] text-slate-500 font-mono pt-1">
                <span>Sender: Flat {selectedComplaint.unitId}</span>
                <span>Type: {selectedComplaint.category}</span>
              </div>
            </div>

            <form onSubmit={handleUpdateComplaint} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Assign Service Personnel / Staff</label>
                <input
                  type="text" value={compWorker} onChange={(e) => setCompWorker(e.target.value)}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-emerald-500"
                  placeholder="e.g. Ramesh Babu (Plumbing Lead)"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Resolution details (Required if MARK RESOLVED)</label>
                <textarea
                  rows={2} value={compResolution} onChange={(e) => setCompResolution(e.target.value)}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-emerald-500 resize-none"
                  placeholder="e.g. Cleared main drain pipe block, tested seepage flow..."
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Set Ticket Status</label>
                <div className="flex gap-4.5 font-bold text-xs">
                  <label className="flex items-center gap-1 cursor-pointer text-amber-700">
                    <input type="radio" checked={selectedComplaint.status === 'PENDING'} onChange={() => setSelectedComplaint({...selectedComplaint, status: 'PENDING'})} />
                    Pending
                  </label>
                  <label className="flex items-center gap-1 cursor-pointer text-blue-700">
                    <input type="radio" checked={selectedComplaint.status === 'IN_PROGRESS'} onChange={() => setSelectedComplaint({...selectedComplaint, status: 'IN_PROGRESS'})} />
                    In Progress
                  </label>
                  <label className="flex items-center gap-1 cursor-pointer text-emerald-700">
                    <input type="radio" checked={selectedComplaint.status === 'RESOLVED'} onChange={() => setSelectedComplaint({...selectedComplaint, status: 'RESOLVED'})} />
                    Resolved Code Completed
                  </label>
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    if (confirm('Are you sure you want to permanently delete this complaint log?')) {
                      app.deleteComplaint(selectedComplaint.id);
                      setSelectedComplaint(null);
                    }
                  }}
                  className="p-1.5 bg-red-50 hover:bg-red-100 hover:text-red-700 text-slate-400 rounded transition cursor-pointer text-xs font-bold"
                >
                  <Trash2 className="w-4 h-4 inline mr-1" /> Delete Ticket
                </button>
                
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="px-4 py-1.5 bg-slate-800 hover:bg-slate-950 text-white font-bold text-xs rounded cursor-pointer transition uppercase"
                  >
                    Commit Diagnostics
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
