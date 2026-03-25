
import React, { useState } from 'react';
import { ChevronLeft, Sparkles, Moon, Sun, Monitor, ChevronDown } from 'lucide-react';
import { Theme } from '../types';

interface NavigationProps {
  onBack?: () => void;
  showBack: boolean;
  currentTheme: Theme;
  onThemeChange: (theme: Theme) => void;
  activeTheme: 'light' | 'dark';
}

const Navigation: React.FC<NavigationProps> = ({ onBack, showBack, currentTheme, onThemeChange, activeTheme }) => {
  const [showThemeMenu, setShowThemeMenu] = useState(false);

  const themes = [
    { id: Theme.LIGHT, icon: Sun, label: 'Light' },
    { id: Theme.DARK, icon: Moon, label: 'Dark' },
    { id: Theme.SYSTEM, icon: Monitor, label: 'System' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] h-20 flex items-center px-6 md:px-12 justify-between border-b transition-all duration-500 ${activeTheme === 'dark' ? 'glass border-white/5' : 'bg-white/80 backdrop-blur-xl border-slate-200'}`}>
      <div className="flex items-center gap-6">
        {showBack && (
          <button 
            onClick={onBack}
            className={`p-3 rounded-full transition-all group active:scale-90 ${activeTheme === 'dark' ? 'hover:bg-white/10' : 'hover:bg-slate-100'}`}
          >
            <ChevronLeft className={`w-5 h-5 group-hover:-translate-x-0.5 transition-transform ${activeTheme === 'dark' ? 'text-white' : 'text-slate-900'}`} />
          </button>
        )}
        <div className="flex flex-col">
          <span className={`font-black text-2xl tracking-tighter transition-colors ${activeTheme === 'dark' ? 'text-white' : 'text-slate-900'}`}>STYLE<span className="text-brand-500">GENIE</span></span>
          <span className={`text-[8px] font-bold tracking-[0.5em] uppercase -mt-1 ${activeTheme === 'dark' ? 'text-white/30' : 'text-slate-400'}`}>Digital Atelier</span>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
         <div className="relative">
            <button 
              onClick={() => setShowThemeMenu(!showThemeMenu)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTheme === 'dark' ? 'bg-white/5 hover:bg-white/10 text-white/70' : 'bg-slate-100 hover:bg-slate-200 text-slate-600'}`}
            >
              {currentTheme === Theme.LIGHT && <Sun className="w-3.5 h-3.5" />}
              {currentTheme === Theme.DARK && <Moon className="w-3.5 h-3.5" />}
              {currentTheme === Theme.SYSTEM && <Monitor className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{currentTheme}</span>
              <ChevronDown className={`w-3 h-3 transition-transform ${showThemeMenu ? 'rotate-180' : ''}`} />
            </button>

            {showThemeMenu && (
              <div className={`absolute top-full right-0 mt-2 w-40 rounded-2xl border p-1 shadow-2xl animate-in fade-in zoom-in-95 duration-200 ${activeTheme === 'dark' ? 'bg-[#121212] border-white/10' : 'bg-white border-slate-200'}`}>
                {themes.map(({ id, icon: Icon, label }) => (
                  <button
                    key={id}
                    onClick={() => {
                      onThemeChange(id);
                      setShowThemeMenu(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${currentTheme === id ? 'bg-brand-500 text-white' : activeTheme === 'dark' ? 'hover:bg-white/5 text-white/60' : 'hover:bg-slate-100 text-slate-600'}`}
                  >
                    <Icon className="w-4 h-4" />
                    {label}
                  </button>
                ))}
              </div>
            )}
         </div>

         <div className={`w-10 h-10 rounded-full flex items-center justify-center text-brand-500 shadow-xl border transition-all ${activeTheme === 'dark' ? 'glass border-white/10' : 'bg-white border-slate-200'}`}>
            <Sparkles className="w-5 h-5" />
         </div>
      </div>
    </nav>
  );
};

export default Navigation;
