import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import Home from './pages/Home';
import Search from './pages/Search';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Profile from './pages/Profile';
import ChatWidget from './components/Assistant/ChatWidget';
import NotificationBell from './components/Notifications/NotificationBell';
import { ShoppingCart, LogIn, User } from 'lucide-react';
import { useCart } from './hooks/useCart';
import { useLoyalty } from './hooks/useLoyalty';

function App() {
  const { cart } = useCart();
  const { loyaltyData } = useLoyalty();

  // Compute total items in cart (naive length for simplicity)
  const cartItemsCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  const clientId = import.meta.env.VITE_GOOGLE_CALENDAR_CLIENT_ID || 'mock-client-id';

  return (
    <GoogleOAuthProvider clientId={clientId}>
      <Router>
        <div className="min-h-screen flex flex-col font-sans bg-gray-50 text-gray-900">
          
          {/* Navigation Bar */}
          <nav className="bg-white/80 backdrop-blur-lg border-b border-gray-100 sticky top-0 z-40 transition-all shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-16">
                
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-black text-xl leading-none">S</span>
                  </div>
                  <span className="font-bold text-xl tracking-tight hidden sm:block">ShopIQ.</span>
                </Link>

                {/* Nav Links */}
                <div className="flex items-center space-x-1 sm:space-x-4">
                  <Link to="/search" className="text-gray-600 hover:text-brand-600 px-3 py-2 rounded-md text-sm font-medium transition">
                    Explore
                  </Link>

                  <NotificationBell />

                  <Link to="/cart" className="relative p-2 text-gray-600 hover:text-brand-600 transition group">
                    <ShoppingCart size={20} className="group-hover:scale-110 transition-transform" />
                    {cartItemsCount > 0 && (
                      <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-brand-500 rounded-full">
                        {cartItemsCount}
                      </span>
                    )}
                  </Link>

                  <Link to="/profile" className="flex items-center gap-2 ml-4 p-1.5 border border-gray-200 rounded-full hover:bg-gray-50 transition group">
                     <div className="bg-gray-100 p-1.5 rounded-full group-hover:bg-brand-100 group-hover:text-brand-600 transition">
                       <User size={16} />
                     </div>
                     <div className="hidden sm:block pr-2 text-sm font-bold text-gray-700">
                       {loyaltyData?.points ? `${loyaltyData.points} pts` : 'Sign In'}
                     </div>
                  </Link>
                </div>

              </div>
            </div>
          </nav>

          {/* Main Content Area */}
          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/search" element={<Search />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </main>

          {/* Persistent Floating Chat Widget */}
          <ChatWidget />
          
        </div>
      </Router>
    </GoogleOAuthProvider>
  );
}

export default App;
