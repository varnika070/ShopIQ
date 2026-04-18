import { useEffect, useState } from 'react';
import { useCalendar } from '../hooks/useCalendar';
import { useLoyalty } from '../hooks/useLoyalty';
import { loginWithGoogle, logout, auth } from '../services/firebase';
import LoyaltyCard from '../components/Loyalty/LoyaltyCard';
import { CalendarIcon, LogOut, User } from 'lucide-react';
import { onAuthStateChanged } from 'firebase/auth';

const Profile = () => {
  const [user, setUser] = useState(null);
  const { loginAndFetch } = useCalendar();
  const { loyaltyData } = useLoyalty();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return unsub;
  }, []);

  const handleLogin = async () => {
    try {
      await loginWithGoogle();
    } catch (e) {
      console.error(e);
    }
  };

  const handleLogout = async () => {
    await logout();
  };

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center py-20 animate-fade-in bg-white rounded-3xl shadow-sm border border-gray-100">
        <div className="w-20 h-20 bg-brand-50 text-brand-500 rounded-full flex items-center justify-center mb-6">
          <User size={32} />
        </div>
        <h1 className="text-3xl font-black text-gray-800 mb-4">Welcome to ShopIQ</h1>
        <p className="text-gray-500 mb-8 max-w-sm text-center">Sign in with Google to unlock loyalty points, calendar-based occasion planning, and cross-device sync.</p>
        <button 
          onClick={handleLogin}
          className="bg-black hover:bg-gray-800 text-white font-bold py-3.5 px-8 rounded-full transition flex items-center gap-3 shadow-lg"
        >
          <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5 bg-white rounded-full p-0.5" />
          Sign in with Google
        </button>
      </div>
    );
  }

  return (
    <div className="animate-fade-in pb-24 grid grid-cols-1 md:grid-cols-12 gap-8">
      {/* Sidebar: Profile Info */}
      <div className="md:col-span-4 lg:col-span-3 space-y-6">
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 text-center">
          <img 
            src={user.photoURL || `https://ui-avatars.com/api/?name=${user.displayName}`} 
            alt="Profile" 
            className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-brand-50"
          />
          <h2 className="text-xl font-bold text-gray-900 mb-1">{user.displayName}</h2>
          <p className="text-sm text-gray-500 mb-6">{user.email}</p>

          <button 
            onClick={loginAndFetch}
            className="w-full bg-brand-50 hover:bg-brand-100 text-brand-700 py-3 rounded-xl font-bold flex justify-center items-center gap-2 transition mb-3"
          >
            <CalendarIcon size={18} /> Connect Calendar
          </button>

          <button 
            onClick={handleLogout}
            className="w-full bg-gray-50 hover:bg-red-50 text-gray-600 hover:text-red-600 py-3 rounded-xl font-semibold flex justify-center items-center gap-2 transition"
          >
            <LogOut size={18} /> Sign Out
          </button>
        </div>
      </div>

      {/* Main Content: Loyalty */}
      <div className="md:col-span-8 lg:col-span-9">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Loyalty Dashboard</h2>
        <LoyaltyCard loyaltyData={loyaltyData} />
      </div>
    </div>
  );
};

export default Profile;
