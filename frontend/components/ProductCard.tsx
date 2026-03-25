
import React, { useRef } from 'react';
import { Product } from '../types';
import { Camera, ImageOff, ArrowUpRight, Upload } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onTryOn: (product: Product) => void;
  onUploadTryOn: (product: Product, imageBase64: string) => void;
  activeTheme: 'light' | 'dark';
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onTryOn, onUploadTryOn, activeTheme }) => {
  const [imgError, setImgError] = React.useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result as string;
      onUploadTryOn(product, base64);
    };
    reader.readAsDataURL(file);
    // Reset input so the same file can be re-selected
    e.target.value = '';
  };

  return (
    <div className="group relative flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-6 duration-1000">
      <div className={`relative aspect-[3/4] overflow-hidden rounded-[2rem] border transition-colors ${activeTheme === 'dark' ? 'bg-surface border-white/5' : 'bg-white border-slate-200 shadow-sm'}`}>
        {!imgError ? (
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            onError={() => setImgError(true)}
            className={`w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-110 ${activeTheme === 'dark' ? 'grayscale-[0.2] group-hover:grayscale-0' : ''}`}
          />
        ) : (
          <div className={`w-full h-full flex flex-col items-center justify-center ${activeTheme === 'dark' ? 'text-white/10' : 'text-slate-200'}`}>
            <ImageOff className="w-12 h-12 mb-4" />
          </div>
        )}
        
        {/* Overlay Action */}
        <div className={`absolute inset-0 bg-gradient-to-t opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8 gap-3 ${activeTheme === 'dark' ? 'from-black/80' : 'from-slate-900/40'}`}>
          <button 
            onClick={() => fileInputRef.current?.click()}
            className={`w-full py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 shadow-xl border ${activeTheme === 'dark' ? 'bg-white/10 backdrop-blur-md text-white border-white/20 hover:bg-white/20' : 'bg-white/20 backdrop-blur-md text-white border-white/30 hover:bg-white/30'}`}
          >
            <Upload className="w-4 h-4" />
            Upload Photo
          </button>
          <button 
            onClick={() => onTryOn(product)}
            className={`w-full py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-700 shadow-xl ${activeTheme === 'dark' ? 'bg-white text-black hover:bg-brand-500 hover:text-white' : 'bg-brand-600 text-white hover:bg-brand-700'}`}
          >
            <Camera className="w-4 h-4" />
            Try-On
          </button>
        </div>

        {/* Hidden file input */}
        <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileSelect} className="hidden" />

        <div className={`absolute top-6 right-6 p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 ${activeTheme === 'dark' ? 'glass' : 'bg-white/80 backdrop-blur shadow-sm'}`}>
          <ArrowUpRight className={`w-4 h-4 ${activeTheme === 'dark' ? 'text-white' : 'text-slate-900'}`} />
        </div>
      </div>
      
      <div className="px-2">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] font-black text-brand-500 uppercase tracking-[0.2em]">{product.category}</span>
          <span className={`text-sm font-bold transition-colors ${activeTheme === 'dark' ? 'text-white/60' : 'text-slate-400'}`}>${product.price}</span>
        </div>
        <h3 className={`text-lg font-bold tracking-tight transition-colors group-hover:text-brand-500 ${activeTheme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{product.name}</h3>
      </div>
    </div>
  );
};

export default ProductCard;
