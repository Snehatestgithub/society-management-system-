/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { AuthScreens } from './components/AuthScreens';
import { AdminViews } from './components/AdminViews';
import { ResidentViews } from './components/ResidentViews';
import { 
  Building2, Users, Home, UserCheck, MessageSquare, IndianRupee, Megaphone, 
  Calendar, ClipboardList, BarChart3, Settings, LogOut, ShieldAlert, 
  ChevronRight, AlignJustify, X, Shield, User, FileText, Phone, UserCheck2, Compass
} from 'lucide-react';

function AppContent() {
  const { currentUser, logout, login } = useApp();
  
  // Sidebar visibility on tiny viewports
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // Navigation tabs state
  const [adminTab, setAdminTab] = useState('dashboard');
  const [residentTab, setResidentTab] = useState('dashboard');

  // Handle Auth guard
  if (!currentUser) {
    return <AuthScreens onSuccess={() => {}} />;
  }

  const isAdmin = currentUser.role === 'ADMIN';
  const currentTab = isAdmin ? adminTab : residentTab;
  const setCurrentTab = isAdmin ? setAdminTab : setResidentTab;

  // Navigation Items Arrays
  const adminNavs = [
    { id: 'dashboard', label: 'Admin Dashboard', icon: Compass },
    { id: 'residents', label: 'Residents Info', icon: Users },
    { id: 'flats', label: 'Flats / Units Grid', icon: Home },
    { id: 'visitors', label: 'Sec. Visitors Log', icon: UserCheck },
    { id: 'complaints', label: 'Grievances Helpdesk', icon: MessageSquare },
    { id: 'maintenance', label: 'Collections Ledger', icon: IndianRupee },
    { id: 'notices', label: 'Broadcasting Bulletins', icon: Megaphone },
    { id: 'events', label: 'Coordinated Calendar', icon: Calendar },
    { id: 'polls', label: 'Ballot Polls', icon: ClipboardList },
    { id: 'analytics', label: 'Finance Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Council Settings', icon: Settings },
  ];

  const residentNavs = [
    { id: 'dashboard', label: 'My Dashboard', icon: Compass },
    { id: 'profile', label: 'Personal profile & Family', icon: User },
    { id: 'bills', label: 'Ledger dues', icon: IndianRupee },
    { id: 'complaints', label: 'Grievances Log', icon: MessageSquare },
    { id: 'visitors', label: 'Pre-approve Visitors', icon: UserCheck },
    { id: 'bookings', label: 'Slot facility Bookings', icon: Calendar },
    { id: 'notices', label: 'Anouncements', icon: Megaphone },
    { id: 'events', label: 'Attending Events', icon: Calendar },
    { id: 'documents', label: 'Bylaws & Forms', icon: FileText },
    { id: 'emergency', label: 'Emergency Hotline', icon: Phone },
  ];

  const activeNavs = isAdmin ? adminNavs : residentNavs;

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      
      {/* SIDEBAR NAVIGATION - DESKTOP & MOBILE TRANSIT */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-gradient-to-b ${
        isAdmin 
          ? 'from-slate-950 via-slate-950 to-black' 
          : 'from-slate-900 via-slate-900 to-slate-950'
      } text-slate-350 flex flex-col justify-between border-r ${
        isAdmin ? 'border-emerald-900/30' : 'border-indigo-900/30'
      } transition-transform duration-200 ease-in-out lg:translate-x-0 ${
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        {/* Sidebar Header */}
        <div className="p-5 border-b border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shrink-0 shadow-sm border border-emerald-500/30">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-extrabold text-white text-sm tracking-tight">Green Woods</h2>
              <span className="text-[10px] text-emerald-400 font-mono tracking-widest font-semibold uppercase">Est. v2026</span>
            </div>
          </div>
          <button 
            onClick={() => setIsSidebarOpen(false)}
            className="p-1 text-slate-400 hover:text-white hover:bg-slate-800 rounded lg:hidden shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sidebar Actions Navigation */}
        <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-1 scrollbar-thin">
          {activeNavs.map(nav => {
            const IconComp = nav.icon;
            const isSelected = currentTab === nav.id;

            return (
              <button
                key={nav.id}
                onClick={() => {
                  setCurrentTab(nav.id);
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3.5 py-2.5 px-3.5 rounded-xl font-semibold text-xs transition duration-150 cursor-pointer text-left select-none ${
                  isSelected 
                    ? 'bg-emerald-600 text-white shadow-xs' 
                    : 'text-slate-450 hover:text-slate-100 hover:bg-slate-800/50'
                }`}
              >
                <IconComp className={`w-4 h-4 shrink-0 ${isSelected ? 'text-white' : 'text-slate-400'}`} />
                <span className="truncate">{nav.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-slate-800/80 bg-slate-950 flex flex-col gap-2.5">
          <div className="flex items-center gap-3 px-1.5 py-1">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white shrink-0 font-bold uppercase text-xs ${
              isAdmin ? 'bg-emerald-600 border-2 border-emerald-500' : 'bg-indigo-600 border-2 border-indigo-500'
            }`}>
              {currentUser.name.slice(0, 1)}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-white font-bold text-xs leading-none truncate">{currentUser.name}</p>
              <p className="text-[10px] text-slate-400 font-medium truncate mt-1">{currentUser.email}</p>
              <div className="flex items-center gap-1 mt-1.5">
                <span className={`inline-block text-[9px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded ${
                  isAdmin 
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' 
                    : 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                }`}>
                  {isAdmin ? 'Admin' : 'Resident'}
                </span>
              </div>
            </div>
          </div>

          <button 
            onClick={logout}
            className="w-full py-2 bg-slate-900 hover:bg-red-950/40 hover:text-red-400 text-slate-400 font-bold text-[11px] rounded-lg transition text-center shrink-0 cursor-pointer flex items-center justify-center gap-1.5 leading-none uppercase"
          >
            <LogOut className="w-3.5 h-3.5" />
            Terminate session
          </button>
        </div>
      </aside>

      {/* VIEW WRAPPER FOR MAIN CONTENT */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        
        {/* TOP COMPREHENSIVE NAVBAR */}
        <header className={`sticky top-0 z-30 ${
          isAdmin 
            ? 'bg-gradient-to-r from-white to-emerald-50/30' 
            : 'bg-gradient-to-r from-white to-indigo-50/30'
        } ${
          isAdmin 
            ? 'border-b border-emerald-100/30' 
            : 'border-b border-indigo-100/30'
        } h-16 px-4 md:px-6 flex justify-between items-center shrink-0 shadow-xs backdrop-blur-md`}>
          
          <div className="flex items-center gap-3 md:gap-4.5 flex-1 min-w-0">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-1.5 hover:bg-slate-100 text-slate-600 hover:text-slate-900 rounded cursor-pointer shrink-0"
            >
              <AlignJustify className="w-5.5 h-5.5" />
            </button>
            
            <div className="hidden sm:block">
              <h2 className="text-sm font-extrabold text-slate-800 capitalize tracking-wide flex items-center gap-2">
                {isAdmin ? (
                  <span className="bg-emerald-50 text-emerald-800 border border-emerald-200/50 text-[10px] uppercase font-mono tracking-widest px-3 py-1.5 rounded-lg shrink-0 flex items-center gap-1.5 shadow-xs font-bold">
                    <Shield className="w-3.5 h-3.5" />
                    Council Admin Portal
                  </span>
                ) : (
                  <span className="bg-indigo-50 text-indigo-800 border border-indigo-200/50 text-[10px] uppercase font-mono tracking-widest px-3 py-1.5 rounded-lg shrink-0 flex items-center gap-1.5 shadow-xs font-bold">
                    <User className="w-3.5 h-3.5" />
                    Active Member Services
                  </span>
                )}
                <ChevronRight className="w-4 h-4 text-slate-350" />
                <span className="text-slate-605">{activeNavs.find(n => n.id === currentTab)?.label}</span>
              </h2>
            </div>
          </div>

          {/* RIGHT VIEW ACTIONS */}
          <div className="flex items-center gap-4">
            
            {/* Gate Link Status */}
            <div className="hidden md:flex items-center gap-3 text-slate-400 text-xs font-semibold leading-none py-1.5 px-3 bg-slate-50 rounded-xl border border-slate-100">
              <ShieldAlert className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Gate Link: Connected</span>
            </div>

          </div>

        </header>

        {/* CONTAINER VIEWPORTS PORTAL */}
        <main className="flex-1 p-6 md:p-8 max-w-7xl w-full mx-auto pb-20">
          
          {/* Dynamic Switch */}
          {isAdmin ? (
            <AdminViews activeTab={currentTab} />
          ) : (
            <ResidentViews activeTab={currentTab} />
          )}

        </main>
      </div>

    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
