/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Building2, Shield, User, ArrowLeft, KeyRound, Loader2, CheckCircle2 } from 'lucide-react';

interface AuthScreensProps {
  onSuccess: () => void;
}

export const AuthScreens: React.FC<AuthScreensProps> = ({ onSuccess }) => {
  const { login, flats } = useApp();
  
  // View states: 'LOGIN' | 'FORGOT' | 'RESET'
  const [view, setView] = useState<'LOGIN' | 'FORGOT' | 'RESET'>('LOGIN');
  const [role, setRole] = useState<'ADMIN' | 'RESIDENT'>('ADMIN');
  
  // Form inputs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedUnit, setSelectedUnit] = useState('A-101');
  const [forgotEmail, setForgotEmail] = useState('');
  const [resetPassword, setResetPassword] = useState('');
  const [resetConfirm, setResetConfirm] = useState('');
  
  // Status states
  const [loading, setLoading] = useState(false);
  const [errorWord, setErrorWord] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Auto sets keys to make evaluated testing instant and seamless!
  const applyPreset = (tgtRole: 'ADMIN' | 'RESIDENT') => {
    setRole(tgtRole);
    if (tgtRole === 'ADMIN') {
      setEmail('snehas.202ss@gmail.com');
      setPassword('admin123');
    } else {
      setEmail('snehas.202ss@gmail.com');
      setPassword('resident123');
      setSelectedUnit('A-101');
    }
    setErrorWord('');
  };

  const validatePassword = (): boolean => {
    if (!password) {
      setErrorWord('Password is required.');
      return false;
    }
    if (password.length < 6) {
      setErrorWord('Password must be at least 6 characters long.');
      return false;
    }
    return true;
  };

  const validateEmail = (): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      setErrorWord('Please enter an email address.');
      return false;
    }
    if (!emailRegex.test(email)) {
      setErrorWord('Please enter a valid email address.');
      return false;
    }
    return true;
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorWord('');
    
    if (!validateEmail() || !validatePassword()) {
      return;
    }
    
    setLoading(true);
    
    setTimeout(() => {
      setLoading(false);
      const isSuccess = login(email, role, role === 'RESIDENT' ? selectedUnit : undefined);
      if (isSuccess) {
        onSuccess();
      } else {
        setErrorWord('Invalid credentials. Check demo notes on side.');
      }
    }, 800);
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail) return;
    
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccessMsg(`A secure reset token was simulated and sent to ${forgotEmail}.`);
      setView('RESET');
    }, 1000);
  };

  const handleResetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetPassword || resetPassword !== resetConfirm) {
      setErrorWord('Passwords do not match.');
      return;
    }
    
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccessMsg('Your security password has been successfully reset! You can now log in.');
      setView('LOGIN');
      setPassword(resetPassword);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl shadow-sm border border-slate-100 relative overflow-hidden">
        
        {/* Aesthetic Background Line */}
        <div className="absolute top-0 inset-x-0 h-1.5 bg-emerald-600" />

        <div className="text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-emerald-50 text-emerald-600 mb-4 border border-emerald-100">
            <Building2 className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
            Green Woods Residencies
          </h2>
          <p className="mt-1 text-sm text-slate-500 font-medium">
            Smart Society Management Gateway
          </p>
        </div>

        {/* Feedback banners */}
        {errorWord && (
          <div className="p-3 bg-red-50 text-red-700 text-xs rounded-lg font-medium border border-red-100">
            {errorWord}
          </div>
        )}
        {successMsg && (
          <div className="p-3 bg-emerald-50 text-emerald-800 text-xs rounded-lg font-medium border border-emerald-100 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* LOGIN SCREEN */}
        {view === 'LOGIN' && (
          <div className="space-y-6">
            {/* Role Select Buttons */}
            <div className="grid grid-cols-2 gap-3 bg-slate-100 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => { setRole('ADMIN'); setErrorWord(''); }}
                className={`py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                  role === 'ADMIN'
                    ? 'bg-white text-emerald-800 shadow-xs border border-slate-200/50'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Shield className="w-3.5 h-3.5" />
                Council Admin
              </button>
              <button
                type="button"
                onClick={() => { setRole('RESIDENT'); setErrorWord(''); }}
                className={`py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                  role === 'RESIDENT'
                    ? 'bg-white text-emerald-800 shadow-xs border border-slate-200/50'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                Active Resident
              </button>
            </div>

            {/* Quick Demo Assist Block */}
            <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 text-[11px] leading-relaxed text-slate-600">
              <div className="font-semibold text-slate-800 mb-1 flex items-center gap-1">
                <span>⚡ Quick Fill Demo Accounts:</span>
              </div>
              <div className="flex gap-2 mt-2">
                <button 
                  onClick={() => applyPreset('ADMIN')} 
                  className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-slate-200 rounded text-slate-700 cursor-pointer text-[10px] font-semibold transition"
                >
                  Admin Presets
                </button>
                <button 
                  onClick={() => applyPreset('RESIDENT')} 
                  className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-slate-200 rounded text-slate-700 cursor-pointer text-[10px] font-semibold transition"
                >
                  Resident Presets
                </button>
              </div>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition"
                  placeholder="name@society.com"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => { setView('FORGOT'); setSuccessMsg(''); setErrorWord(''); }}
                    className="text-xs text-emerald-600 hover:text-emerald-800 font-medium cursor-pointer"
                  >
                    Forgot?
                  </button>
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition"
                  placeholder="••••••••"
                />
              </div>

              {role === 'RESIDENT' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">
                    Select Your Flat / Unit
                  </label>
                  <select
                    value={selectedUnit}
                    onChange={(e) => setSelectedUnit(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition bg-white"
                  >
                    {flats.map(f => (
                      <option key={f.id} value={f.id}>
                        Flat {f.id} ({f.type} - {f.status})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center items-center gap-2 py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg text-sm cursor-pointer shadow-xs hover:shadow-md transition duration-200 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Completing authentication...
                  </>
                ) : (
                  <>
                    Authenticate Sequence
                  </>
                )}
              </button>
            </form>
          </div>
        )}

        {/* FORGOT PASSWORD SCREEN */}
        {view === 'FORGOT' && (
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <button 
                onClick={() => { setView('LOGIN'); setErrorWord(''); setSuccessMsg(''); }}
                className="p-1 px-2 rounded hover:bg-slate-100 text-slate-500 hover:text-slate-800 text-xs font-medium cursor-pointer flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back
              </button>
            </div>
            
            <div>
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <KeyRound className="w-5 h-5 text-emerald-600" />
                Recover Access
              </h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Provide your registered email address below. We will simulate sending a passcode token.
              </p>
            </div>

            <form onSubmit={handleForgotSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">
                  Your Account Email
                </label>
                <input
                  type="email"
                  required
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition"
                  placeholder="snehas.202ss@gmail.com"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg text-sm cursor-pointer transition disabled:opacity-50 flex justify-center items-center gap-2"
                disabled={loading}
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Transmit OTP Token'}
              </button>
            </form>
          </div>
        )}

        {/* RESET PASSWORD SCREEN */}
        {view === 'RESET' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Define New Password</h3>
              <p className="text-xs text-slate-500 mt-1">
                Establish your new login parameters to synchronize access.
              </p>
            </div>

            <form onSubmit={handleResetSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">
                  New Code Password
                </label>
                <input
                  type="password"
                  required
                  value={resetPassword}
                  onChange={(e) => setResetPassword(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition"
                  placeholder="••••••••"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">
                  Confirm Password
                </label>
                <input
                  type="password"
                  required
                  value={resetConfirm}
                  onChange={(e) => setResetConfirm(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition"
                  placeholder="••••••••"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg text-sm cursor-pointer transition disabled:opacity-50 flex justify-center items-center gap-2"
                disabled={loading}
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Commit Password Change'}
              </button>
            </form>
          </div>
        )}

        <div className="pt-2 border-t border-slate-100 text-center">
          <p className="text-[10px] text-slate-400 font-mono">
            GREEN WOODS SOC-GEN SECURE AUTH v4.12
          </p>
        </div>

      </div>
    </div>
  );
};
