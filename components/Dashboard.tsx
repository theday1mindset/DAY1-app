
import React, { useEffect, useState } from 'react';
import { View } from '../types';
import { ArrowRight, Shield, Quote, Activity, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { DROPS_CONTENT } from '../constants';

interface DashboardProps {
  onChangeView: (view: View) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onChangeView }) => {
  const [dailyDrop, setDailyDrop] = useState('');
  const [showCalendar, setShowCalendar] = useState(false);
  const [usageHistory, setUsageHistory] = useState<string[]>([]);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    // Select a random Drop for the day
    const randomIndex = Math.floor(Math.random() * DROPS_CONTENT.length);
    setDailyDrop(DROPS_CONTENT[randomIndex]);

    // Usage Tracking Logic
    const today = new Date().toISOString().split('T')[0];
    const savedHistory = localStorage.getItem('day1_usage_history');
    let history: string[] = savedHistory ? JSON.parse(savedHistory) : [];

    if (!history.includes(today)) {
      history.push(today);
      localStorage.setItem('day1_usage_history', JSON.stringify(history));
    }
    setUsageHistory(history);

    // Calculate Streak
    const sortedHistory = [...history].sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
    let currentStreak = 0;
    let checkDate = new Date();
    
    for (let i = 0; i < sortedHistory.length; i++) {
        const historyDate = new Date(sortedHistory[i]);
        const diffTime = Math.abs(checkDate.getTime() - historyDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays <= 1) {
            currentStreak++;
            checkDate = historyDate;
        } else {
            break;
        }
    }
    setStreak(currentStreak);
  }, []);

  // Calendar Helper Functions
  const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const renderCalendar = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);
    const monthName = now.toLocaleString('default', { month: 'long' });

    const days = [];
    // Padding for first day
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`pad-${i}`} className="h-10 w-10"></div>);
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${year}-${(month + 1).toString().padStart(2, '0')}-${d.toString().padStart(2, '0')}`;
      const isUsed = usageHistory.includes(dateStr);
      const isToday = d === now.getDate();

      days.push(
        <div 
          key={d} 
          className={`h-10 w-10 flex items-center justify-center rounded-full text-sm font-bold transition-all relative
            ${isUsed ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30 scale-110' : 'text-slate-400 hover:bg-slate-100'}
            ${isToday && !isUsed ? 'border-2 border-orange-500 text-orange-600' : ''}
          `}
        >
          {d}
          {isToday && <div className="absolute -bottom-1 w-1 h-1 bg-orange-500 rounded-full"></div>}
        </div>
      );
    }

    return (
      <div className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">{monthName} <span className="text-orange-500">{year}</span></h3>
            <button onClick={() => setShowCalendar(false)} className="p-2 hover:bg-slate-100 rounded-full text-slate-400 transition-colors">
                <X size={20} />
            </button>
        </div>

        <div className="grid grid-cols-7 gap-2 mb-4">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(day => (
                <div key={day} className="h-10 w-10 flex items-center justify-center text-[10px] font-black text-slate-300 uppercase">{day}</div>
            ))}
            {days}
        </div>

        <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between">
            <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Streak</p>
                <p className="text-2xl font-black text-slate-900">{streak} <span className="text-sm font-bold text-slate-400 uppercase">Days</span></p>
            </div>
            <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full bg-orange-500 border-2 border-white flex items-center justify-center shadow-sm">
                        <Shield size={12} className="text-white fill-current" />
                    </div>
                ))}
            </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Section */}
      <div className="relative bg-slate-900 rounded-2xl p-8 text-white shadow-2xl overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange-600 rounded-full mix-blend-overlay filter blur-3xl opacity-20 transform translate-x-10 -translate-y-10"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-blue-600 rounded-full mix-blend-overlay filter blur-3xl opacity-20 transform -translate-x-10 translate-y-10"></div>

        <div className="relative z-10">
            <div className="flex items-center mb-4 space-x-2">
                <Shield className="text-orange-500 fill-orange-500" size={24} />
                <span className="text-orange-500 font-bold tracking-widest text-xs uppercase">DAY1 Mindset HQ</span>
            </div>
            <h1 className="text-4xl font-black mb-3 tracking-tight">Ready to train, Hero?</h1>
            <p className="text-slate-300 text-lg mb-8 max-w-2xl font-light leading-relaxed">
            "The world doesn't need more average. It needs you at your best. Today is DAY1."
            </p>
            <button
            onClick={() => onChangeView('coach')}
            className="bg-orange-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-orange-500 transition-all shadow-lg shadow-orange-900/20 flex items-center group"
            >
            Launch Daily Check-in <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
        </div>
      </div>

      {/* Daily D.R.O.P.S. Feature */}
      <div className="bg-gradient-to-r from-orange-50 to-white border-l-4 border-orange-500 p-6 rounded-xl shadow-sm relative overflow-hidden group">
        <Quote className="absolute top-4 right-4 text-orange-200 opacity-50 transform rotate-180" size={64} />
        <div className="relative z-10">
            <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-orange-600 uppercase text-xs tracking-widest">Daily D.R.O.P.S.</h3>
                <span className="text-[10px] font-bold text-slate-400 uppercase">For Quantum Leapers</span>
            </div>
            <p className="text-xl md:text-2xl font-serif italic text-slate-800 leading-relaxed mb-4">
                "{dailyDrop}"
            </p>
            <button 
                onClick={() => onChangeView('techniques')}
                className="text-sm font-bold text-orange-600 flex items-center hover:text-orange-700"
            >
                Write Reflection <ArrowRight size={16} className="ml-1" />
            </button>
        </div>
      </div>

      {/* Stats/Progress Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-700 uppercase text-xs tracking-wider">Current Mission</h3>
            <span className="text-[10px] font-bold px-2 py-1 bg-orange-100 text-orange-700 rounded-sm uppercase tracking-wide">Active</span>
          </div>
          <p className="text-xl font-black text-slate-900 mb-1">Origin Story</p>
          <p className="text-sm text-slate-500 mb-4 font-medium">Phase 1: Foundation</p>
          <div className="w-full bg-slate-100 rounded-full h-2">
            <div className="bg-slate-900 h-2 rounded-full" style={{ width: '35%' }}></div>
          </div>
        </div>

        {/* Clickable Power Level Card */}
        <button 
          onClick={() => setShowCalendar(true)}
          className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 text-left hover:border-orange-500 transition-all group relative overflow-hidden active:scale-95"
        >
          <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <ChevronRight size={16} className="text-orange-500" />
          </div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-700 uppercase text-xs tracking-wider">Power Level</h3>
            <Activity size={20} className="text-green-500 group-hover:animate-bounce" />
          </div>
          <p className="text-xl font-black text-slate-900 mb-1">Deep Work Streak</p>
          <p className="text-sm text-slate-500 mb-4 font-medium group-hover:text-orange-600 transition-colors">
              {streak} {streak === 1 ? 'Day' : 'Days'} Unbroken
          </p>
           <div className="w-full bg-slate-100 rounded-full h-2">
            <div className="bg-green-500 h-2 rounded-full transition-all duration-500" style={{ width: `${Math.min(streak * 10, 100)}%` }}></div>
          </div>
        </button>
      </div>

      {/* Calendar Modal */}
      {showCalendar && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div 
                className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300" 
                onClick={() => setShowCalendar(false)}
            ></div>
            <div className="relative">
                {renderCalendar()}
            </div>
        </div>
      )}
    </div>
  );
};
