
import React, { useState } from 'react';
import { Menu, X, Zap, MessageSquareText, LogOut, Shield, Home, FileBadge } from 'lucide-react';
import { View } from '../types';

interface LayoutProps {
  currentView: View;
  onChangeView: (view: View) => void;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ currentView, onChangeView, children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'dashboard' as View, label: 'Home', icon: Home },
    { id: 'dossier' as View, label: 'Superhero Dossier', icon: FileBadge },
    { id: 'techniques' as View, label: 'Training Tools', icon: Zap },
    { id: 'coach' as View, label: 'AI Mentor', icon: MessageSquareText },
  ];

  const Logo = () => (
    <button 
      onClick={() => {
        onChangeView('dashboard');
        setIsMobileMenuOpen(false);
      }}
      className="flex flex-col items-start text-left group hover:opacity-80 transition-opacity"
    >
      <div className="flex items-center gap-2">
        <div className="relative w-8 h-8 flex items-center justify-center bg-slate-800 rounded-full border-2 border-orange-500">
             <Shield size={16} className="text-orange-500 fill-current" />
        </div>
        <div className="flex flex-col leading-none">
            <div className="flex items-baseline gap-0.5">
                <span className="text-xl font-light text-orange-500 tracking-tight">DAY1</span>
                <span className="text-xl font-black text-slate-800 tracking-tighter">MINDSET</span>
            </div>
        </div>
      </div>
      <span className="text-[0.6rem] font-bold text-orange-600 tracking-[0.2em] mt-1 uppercase text-center w-full pl-8">Superhero Training</span>
    </button>
  );

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900 font-sans">
      <div className="lg:hidden fixed top-0 w-full bg-white shadow-sm z-50 flex items-center justify-between px-4 h-16 border-b border-orange-100">
        <Logo />
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-slate-600">
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="h-full flex flex-col">
          <div className="h-20 flex items-center px-6 border-b border-slate-100 hidden lg:flex">
            <Logo />
          </div>

          <nav className="flex-1 px-4 py-6 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onChangeView(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center px-4 py-3 text-sm font-bold rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-orange-50 text-orange-600 shadow-sm border border-orange-100'
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <Icon size={20} className={`mr-3 ${isActive ? 'text-orange-500' : 'text-slate-400'}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="p-4 border-t border-slate-100">
             <div className="bg-slate-900 rounded-xl p-4 mb-4 text-center relative overflow-hidden group cursor-pointer" onClick={() => onChangeView('dossier')}>
                 <div className="absolute top-0 right-0 w-16 h-16 bg-orange-500 rounded-full blur-xl opacity-20 -mr-8 -mt-8"></div>
                 <h4 className="text-white font-bold text-sm relative z-10">Dossier Access</h4>
                 <p className="text-slate-400 text-xs mt-1 relative z-10">Review Mission Data</p>
             </div>

            <button className="w-full flex items-center px-4 py-3 text-sm font-medium text-slate-500 hover:text-red-600 rounded-lg transition-colors">
              <LogOut size={20} className="mr-3" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      <main className="flex-1 pt-16 lg:pt-0 h-screen overflow-y-auto bg-slate-50">
        <div className="max-w-7xl mx-auto p-4 lg:p-8">
          {children}
        </div>
      </main>
      
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-30 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      )}
    </div>
  );
};
