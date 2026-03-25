
import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';
import { Sparkles, Camera, Shirt, Zap, ScanFace, Palette, ShieldCheck, ArrowRight, Eye, Brain, Layers } from 'lucide-react';

interface HomePageProps {
  activeTheme: 'light' | 'dark';
  onTryOn: (product: Product) => void;
  onUploadTryOn: (product: Product, imageBase64: string) => void;
  allProducts: Product[];
}

const HomePage: React.FC<HomePageProps> = ({ activeTheme, onTryOn, onUploadTryOn, allProducts }) => {
  const menProducts = allProducts.filter(p => p.gender === 'men').slice(0, 2);
  const womenProducts = allProducts.filter(p => p.gender === 'women').slice(0, 2);
  const featured = [...menProducts, ...womenProducts];

  return (
    <div className={`transition-colors duration-500 ${activeTheme === 'dark' ? 'bg-onyx' : 'bg-[#F9F9FB]'}`}>
      
      {/* ═══════════════════ HERO ═══════════════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 -left-32 w-96 h-96 bg-brand-500/10 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-brand-500/5 rounded-full blur-[120px]"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-brand-500/5 rounded-full"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-brand-500/5 rounded-full"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-20 w-full">
          <div className="max-w-4xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className={`inline-flex items-center gap-3 px-5 py-2 rounded-full mb-8 border transition-colors ${activeTheme === 'dark' ? 'glass border-brand-500/20' : 'bg-brand-500/5 border-brand-500/20'}`}>
              <Sparkles className="w-4 h-4 text-brand-500" />
              <span className={`text-[10px] font-black uppercase tracking-[0.3em] ${activeTheme === 'dark' ? 'text-brand-400' : 'text-brand-600'}`}>AI-Powered Virtual Try-On</span>
            </div>
            <h1 className={`text-6xl md:text-8xl lg:text-9xl font-black mb-8 tracking-tighter leading-[0.85] ${activeTheme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
              See It On <br/><span className="text-brand-500 italic">You.</span>
            </h1>
            <p className={`text-lg md:text-xl font-light leading-relaxed max-w-2xl mb-12 ${activeTheme === 'dark' ? 'text-white/40' : 'text-slate-500'}`}>
              Try on eyewear, shirts, hoodies, and accessories using your camera and <strong className={activeTheme === 'dark' ? 'text-white' : 'text-slate-800'}>advanced AI</strong>. No fitting rooms needed — just snap & see.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/products" className="px-10 py-5 bg-brand-500 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] hover:bg-brand-600 transition-all shadow-2xl shadow-brand-500/30 active:scale-95 flex items-center gap-3">
                <Camera className="w-4 h-4" /> Try On Now
              </Link>
              <a href="#how-it-works" className={`px-10 py-5 rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] transition-all active:scale-95 border flex items-center gap-3 ${activeTheme === 'dark' ? 'bg-white/5 border-white/10 text-white hover:bg-white/10' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'}`}>
                Learn More <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════ FEATURES ═══════════════════ */}
      <section id="features" className="py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-20">
            <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 border ${activeTheme === 'dark' ? 'bg-brand-500/10 border-brand-500/20' : 'bg-brand-500/5 border-brand-500/20'}`}>
              <Zap className="w-3 h-3 text-brand-500" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-500">Why StyleGenie</span>
            </div>
            <h2 className={`text-5xl md:text-7xl font-black tracking-tighter mb-6 ${activeTheme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
              Features That <span className="text-brand-500 italic">Wow</span>
            </h2>
            <p className={`text-lg max-w-2xl mx-auto ${activeTheme === 'dark' ? 'text-white/40' : 'text-slate-500'}`}>Our AI engine delivers precise virtual fitting for every product category.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Eye, title: 'Real-Time Preview', desc: 'See how clothes and accessories look on you instantly with AI-generated imagery.' },
              { icon: Brain, title: 'AI Style Analysis', desc: 'Get personalized style verdicts and fit scores for every item you try.' },
              { icon: Layers, title: 'Multi-Category', desc: 'From eyewear to shirts to watches — try on any product category supported.' },
              { icon: ScanFace, title: 'Face & Body Mapping', desc: 'Advanced biometric analysis ensures perfect placement and proportion.' },
              { icon: Palette, title: 'Color Matching', desc: 'AI evaluates how fabric colors and materials complement your skin tone.' },
              { icon: ShieldCheck, title: 'Privacy-First', desc: 'Your photos are processed in real-time and never stored on our servers.' },
            ].map((feature, i) => (
              <div key={i} className={`group p-10 rounded-[2.5rem] border transition-all hover:scale-[1.02] ${activeTheme === 'dark' ? 'bg-white/[0.02] border-white/5 hover:border-brand-500/30' : 'bg-white border-slate-200 hover:border-brand-500/30 shadow-sm hover:shadow-lg'}`}>
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-colors ${activeTheme === 'dark' ? 'bg-brand-500/10 group-hover:bg-brand-500/20' : 'bg-brand-500/5 group-hover:bg-brand-500/10'}`}>
                  <feature.icon className="w-6 h-6 text-brand-500" />
                </div>
                <h3 className={`text-xl font-black mb-3 tracking-tight ${activeTheme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{feature.title}</h3>
                <p className={`text-sm leading-relaxed ${activeTheme === 'dark' ? 'text-white/40' : 'text-slate-500'}`}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════ HOW IT WORKS ═══════════════════ */}
      <section id="how-it-works" className={`py-32 ${activeTheme === 'dark' ? 'bg-surface' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-20">
            <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 border ${activeTheme === 'dark' ? 'bg-brand-500/10 border-brand-500/20' : 'bg-brand-500/5 border-brand-500/20'}`}>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-500">Simple Process</span>
            </div>
            <h2 className={`text-5xl md:text-7xl font-black tracking-tighter mb-6 ${activeTheme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
              3 Easy <span className="text-brand-500 italic">Steps</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { step: '01', icon: Shirt, title: 'Select a Product', desc: 'Browse our collection and pick eyewear, shirts, hoodies, or watches to try on.' },
              { step: '02', icon: Camera, title: 'Snap Your Photo', desc: 'Use your camera to take a quick portrait. Our scan frames help you align perfectly.' },
              { step: '03', icon: Sparkles, title: 'See the Result', desc: 'Our AI generates an ultra-realistic image of you wearing the product in seconds.' },
            ].map((item, i) => (
              <div key={i} className="relative text-center group">
                <div className={`text-[120px] font-black leading-none mb-6 transition-colors ${activeTheme === 'dark' ? 'text-white/[0.03]' : 'text-slate-100'} group-hover:text-brand-500/10`}>{item.step}</div>
                <div className={`w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 transition-colors ${activeTheme === 'dark' ? 'bg-brand-500/10 group-hover:bg-brand-500/20' : 'bg-brand-500/5 group-hover:bg-brand-500/10'}`}>
                  <item.icon className="w-8 h-8 text-brand-500" />
                </div>
                <h3 className={`text-2xl font-black mb-3 tracking-tight ${activeTheme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{item.title}</h3>
                <p className={`text-sm leading-relaxed max-w-xs mx-auto ${activeTheme === 'dark' ? 'text-white/40' : 'text-slate-500'}`}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════ FEATURED PRODUCTS ═══════════════════ */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className={`text-5xl md:text-7xl font-black tracking-tighter mb-6 ${activeTheme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
              Featured <span className="text-brand-500 italic">Collection</span>
            </h2>
            <p className={`text-lg max-w-xl mx-auto mb-10 ${activeTheme === 'dark' ? 'text-white/40' : 'text-slate-500'}`}>A curated selection from our men's and women's catalogs.</p>
            <Link to="/products" className="inline-flex items-center gap-3 px-8 py-4 bg-brand-500 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-brand-600 transition-all shadow-xl shadow-brand-500/20 active:scale-95">
              More Products <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featured.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onTryOn={onTryOn}
                onUploadTryOn={onUploadTryOn}
                activeTheme={activeTheme}
              />
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
