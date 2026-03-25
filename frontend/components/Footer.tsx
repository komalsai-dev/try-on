
import React from 'react';
import { Link } from 'react-router-dom';

interface FooterProps {
  activeTheme: 'light' | 'dark';
}

const Footer: React.FC<FooterProps> = ({ activeTheme }) => {
  return (
    <footer className={`border-t transition-colors ${activeTheme === 'dark' ? 'bg-onyx border-white/5' : 'bg-[#F9F9FB] border-slate-200'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <span className={`font-black text-3xl tracking-tighter ${activeTheme === 'dark' ? 'text-white' : 'text-slate-900'}`}>STYLE<span className="text-brand-500">GENIE</span></span>
            <p className={`text-sm leading-relaxed max-w-xs ${activeTheme === 'dark' ? 'text-white/40' : 'text-slate-500'}`}>
              AI-powered virtual try-on that lets you see how clothes, eyewear, and accessories look on you — before you buy.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className={`text-[10px] font-black uppercase tracking-[0.4em] mb-2 ${activeTheme === 'dark' ? 'text-white/30' : 'text-slate-400'}`}>Quick Links</h4>
            {[
              { label: 'Home', href: '/' },
              { label: 'Products', href: '/products' },
              { label: 'About', href: '/about' },
            ].map(link => (
              <Link key={link.label} to={link.href} className={`text-sm font-semibold transition-colors hover:text-brand-500 ${activeTheme === 'dark' ? 'text-white/50' : 'text-slate-600'}`}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className={`mt-16 pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 ${activeTheme === 'dark' ? 'border-white/5' : 'border-slate-200'}`}>
          <p className={`text-[10px] uppercase font-black tracking-widest ${activeTheme === 'dark' ? 'text-white/20' : 'text-slate-400'}`}>&copy; 2025 StyleGenie Labs. All rights reserved.</p>
          <p className={`text-[10px] uppercase font-bold tracking-widest ${activeTheme === 'dark' ? 'text-white/10' : 'text-slate-300'}`}>Built with ❤️ and AI</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
