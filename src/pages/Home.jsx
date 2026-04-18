import { useState, useEffect } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/Products/ProductCard';
import CompareModal from '../components/Products/CompareModal';
import OccasionCard from '../components/Occasions/OccasionCard';
import { useCalendar } from '../hooks/useCalendar';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [compareList, setCompareList] = useState([]);
  const [showCompare, setShowCompare] = useState(false);
  const { events, suggestedGifts } = useCalendar();
  const navigate = useNavigate();

  useEffect(() => {
    // Top 8 rated items for homepage
    const top = [...products].sort((a, b) => b.rating - a.rating).slice(0, 8);
    setFeatured(top);
  }, []);

  const handleCompare = (product, isAdding) => {
    if (isAdding) {
      if (compareList.length < 3) setCompareList([...compareList, product]);
    } else {
      setCompareList(compareList.filter(p => p.id !== product.id));
    }
  };

  return (
    <div className="pb-24 animate-fade-in">
      {/* Hero Banner */}
      <div className="bg-dark-900 rounded-3xl p-8 md:p-12 mb-12 flex flex-col md:flex-row items-center justify-between text-white overflow-hidden relative shadow-2xl">
         <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/20 blur-[100px] rounded-full"></div>
         <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/20 blur-[80px] rounded-full"></div>
         
         <div className="relative z-10 max-w-lg">
           <h1 className="text-4xl md:text-5xl font-black leading-tight mb-4 tracking-tight">
             Smarter Shopping <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-cyan-400">Powered by AI.</span>
           </h1>
           <p className="text-gray-300 mb-8 font-medium">Use visual search, chat with ShopSense, and connect your calendar for automated gift ideas.</p>
           <button onClick={() => navigate('/search')} className="bg-brand-500 hover:bg-brand-600 active:scale-95 transition text-white px-8 py-3.5 rounded-full font-bold shadow-[0_0_15px_rgba(34,197,94,0.4)]">
             Start Exploring
           </button>
         </div>
         <div className="hidden md:block relative z-10">
            <img src="https://picsum.photos/seed/heroapp/400/300" alt="Hero" className="rounded-2xl border-4 border-gray-800 shadow-2xl mix-blend-lighten" />
         </div>
      </div>

      {/* Occasion Planner (if events exist) */}
      {events.length > 0 && (
        <div className="mb-12">
          <div className="flex justify-between items-end mb-6">
            <div>
               <h2 className="text-2xl font-bold flex items-center gap-2 text-gray-800">
                 <Sparkles className="text-brand-500" /> Upcoming Occasions
               </h2>
               <p className="text-gray-500 text-sm mt-1">From your connected Google Calendar</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {events.slice(0, 4).map(e => (
              <OccasionCard key={e.id} event={e} suggestedGifts={suggestedGifts[e.id]} />
            ))}
          </div>
        </div>
      )}

      {/* Featured Products */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Trending Now</h2>
          <button onClick={() => navigate('/search')} className="text-brand-600 font-bold hover:underline flex items-center gap-1">
            View All <ArrowRight size={16} />
          </button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onCompare={handleCompare}
              isCompared={compareList.some(p => p.id === product.id)}
            />
          ))}
        </div>
      </div>

      {/* Compare Floating Button */}
      {compareList.length > 1 && (
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-40 animate-slide-up">
          <button 
            onClick={() => setShowCompare(true)}
            className="bg-gray-900 text-white px-6 py-3 rounded-full font-bold shadow-2xl border border-gray-700 flex items-center gap-2 hover:bg-gray-800 transition"
          >
            Compare {compareList.length} items <Sparkles size={16} className="text-brand-400" />
          </button>
        </div>
      )}

      {showCompare && (
        <CompareModal products={compareList} onClose={() => {
          setShowCompare(false);
          setCompareList([]);
        }} />
      )}
    </div>
  );
};

export default Home;
