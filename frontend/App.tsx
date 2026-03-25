
import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Product, Theme } from './types';
import { PRODUCTS } from './constants';
import { performGenerativeTryOn, StyleAnalysis } from './services/geminiService';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CameraView from './components/CameraView';
import ResultView from './components/ResultView';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import AboutPage from './pages/AboutPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function AppContent() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [userImage, setUserImage] = useState<string | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<StyleAnalysis | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationError, setGenerationError] = useState<string | null>(null);
  const [showCamera, setShowCamera] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [isUploadedPhoto, setIsUploadedPhoto] = useState(false);
  const [customProducts, setCustomProducts] = useState<Product[]>([]);

  const allProducts = [...PRODUCTS, ...customProducts];

  const handleAddProduct = (product: Product) => {
    setCustomProducts(prev => [...prev, product]);
  };

  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('sg-theme');
    return (saved as Theme) || Theme.DARK;
  });

  const [activeTheme, setActiveTheme] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    localStorage.setItem('sg-theme', theme);
    if (theme === Theme.SYSTEM) {
      const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setActiveTheme(isDark ? 'dark' : 'light');
    } else {
      setActiveTheme(theme as 'light' | 'dark');
    }
  }, [theme]);

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setShowCamera(true);
    setShowResult(false);
    setResultImage(null);
    setAnalysis(null);
    setGenerationError(null);
    setIsUploadedPhoto(false);
  };

  const handleUploadTryOn = async (product: Product, imageBase64: string) => {
    setSelectedProduct(product);
    setUserImage(imageBase64);
    setShowCamera(false);
    setShowResult(true);
    setResultImage(null);
    setAnalysis(null);
    setGenerationError(null);
    setIsUploadedPhoto(true);
    await processTryOn(imageBase64, product, true);
  };

  const handleCapture = async (imageSrc: string) => {
    setUserImage(imageSrc);
    setShowCamera(false);
    setShowResult(true);
    if (selectedProduct) {
      await processTryOn(imageSrc, selectedProduct);
    }
  };

  const handleTryAnother = async (product: Product) => {
    setSelectedProduct(product);
    setResultImage(null);
    setAnalysis(null);
    if (userImage) {
      await processTryOn(userImage, product, isUploadedPhoto);
    }
  };

  const handleCloseOverlay = () => {
    setShowCamera(false);
    setShowResult(false);
    setSelectedProduct(null);
    setUserImage(null);
    setResultImage(null);
    setAnalysis(null);
    setGenerationError(null);
  };

  const processTryOn = async (imageSrc: string, product: Product, uploaded: boolean = false) => {
    setIsGenerating(true);
    setGenerationError(null);
    try {
      const result = await performGenerativeTryOn(imageSrc, product, uploaded);
      setResultImage(result.generatedImage);
      setAnalysis(result.analysis);
    } catch (error: any) {
      setGenerationError(error.message || "Synthesis error. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${activeTheme === 'dark' ? 'bg-onyx text-white' : 'bg-[#F9F9FB] text-slate-900'}`}>
      <Navbar
        currentTheme={theme}
        onThemeChange={setTheme}
        activeTheme={activeTheme}
      />

      <ScrollToTop />

      <Routes>
        <Route path="/" element={<HomePage activeTheme={activeTheme} onTryOn={handleSelectProduct} onUploadTryOn={handleUploadTryOn} allProducts={allProducts} />} />
        <Route path="/products" element={<ProductsPage activeTheme={activeTheme} onTryOn={handleSelectProduct} onUploadTryOn={handleUploadTryOn} allProducts={allProducts} onAddProduct={handleAddProduct} />} />
        <Route path="/about" element={<AboutPage activeTheme={activeTheme} />} />
      </Routes>

      <Footer activeTheme={activeTheme} />

      {/* Full-screen overlays for camera & result (same as before) */}
      {showCamera && selectedProduct && (
        <CameraView
          product={selectedProduct}
          onCapture={handleCapture}
          onClose={handleCloseOverlay}
        />
      )}

      {showResult && selectedProduct && userImage && (
        <ResultView
          product={selectedProduct}
          originalImage={userImage}
          resultImage={resultImage}
          analysis={analysis}
          loading={isGenerating}
          error={generationError}
          onRetake={() => { setShowResult(false); setShowCamera(true); }}
          onRetry={() => processTryOn(userImage, selectedProduct)}
          onTryAnother={handleTryAnother}
          onGoBack={handleCloseOverlay}
          allProducts={allProducts}
          activeTheme={activeTheme}
        />
      )}
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
