import PropTypes from 'prop-types';
import { CheckCircle, Home, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Confetti from 'react-confetti';
import { useState, useEffect } from 'react';

const OrderConfirmation = ({ orderId, pointsEarned, onClose }) => {
  const navigate = useNavigate();
  const [windowDims, setWindowDims] = useState({ width: window.innerWidth, height: window.innerHeight });

  useEffect(() => {
    const handleResize = () => setWindowDims({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-md animate-fade-in">
      <Confetti width={windowDims.width} height={windowDims.height} recycle={false} numberOfPieces={500} />
      
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm p-8 text-center animate-slide-up relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-32 bg-green-50 rounded-b-[50%] -mt-10"></div>
        
        <div className="relative z-10">
          <div className="mx-auto w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-6 shadow-sm border-4 border-white">
            <CheckCircle size={40} />
          </div>
          
          <h2 className="text-3xl font-black text-gray-800 mb-2">Order Confirmed!</h2>
          <p className="text-gray-500 mb-6">Payment successful via Google Pay.</p>
          
          <div className="bg-gray-50 rounded-xl p-4 mb-8 border border-gray-100 text-left">
            <p className="text-sm text-gray-500 mb-1">Order ID</p>
            <p className="font-mono font-bold text-gray-800 mb-3">{orderId}</p>
            
            <p className="text-sm text-gray-500 mb-1">Loyalty Points Earned</p>
            <p className="font-bold text-brand-600 flex items-center gap-1.5 text-lg">
              +{pointsEarned} <span className="text-xs bg-brand-100 text-brand-700 px-2 py-0.5 rounded-full">Pts</span>
            </p>
          </div>

          <div className="flex gap-3">
             <button 
               onClick={() => { onClose(); navigate('/'); }}
               className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 py-3 rounded-xl font-bold flex justify-center items-center gap-2 transition"
             >
               <Home size={18} /> Home
             </button>
             <button 
               onClick={() => { onClose(); navigate('/profile'); }}
               className="flex-1 bg-brand-600 hover:bg-brand-700 text-white py-3 rounded-xl font-bold flex justify-center items-center gap-2 shadow-lg hover:shadow-xl transition"
             >
               <ShoppingBag size={18} /> View Points
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

OrderConfirmation.propTypes = {
  orderId: PropTypes.string.isRequired,
  pointsEarned: PropTypes.number.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default OrderConfirmation;
