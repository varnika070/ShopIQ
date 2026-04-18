import { useCart } from '../hooks/useCart';
import { useLoyalty } from '../hooks/useLoyalty';
import { Trash2, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import GooglePayButton from '../components/Checkout/GooglePayButton';
import OrderConfirmation from '../components/Checkout/OrderConfirmation';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cart, removeFromCart, clearCart, total } = useCart();
  const { addPurchasePoints } = useLoyalty();
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [orderData, setOrderData] = useState(null);
  const navigate = useNavigate();

  const handlePaySuccess = async () => {
    const orderId = `ORD-${Date.now().toString().slice(-6)}`;
    const points = Math.floor(total / 10);
    
    // Simulate updating backend logic
    await addPurchasePoints(total);
    
    setOrderData({ orderId, pointsEarned: points });
    setShowConfirmation(true);
  };

  const handleCloseConfirmation = () => {
    setShowConfirmation(false);
    clearCart();
    navigate('/');
  };

  if (cart.length === 0) {
    return (
      <div className="bg-white rounded-3xl p-12 text-center shadow-sm border border-gray-100 flex flex-col items-center animate-fade-in">
        <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
          <ShoppingBag size={40} className="text-gray-300" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-8 max-w-sm">Looks like you haven't added anything to your cart yet.</p>
        <button onClick={() => navigate('/search')} className="bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 px-8 rounded-full transition">
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row gap-8 animate-fade-in pb-24">
      {/* Cart Items List */}
      <div className="flex-1">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Shopping Cart ({cart.length})</h2>
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          {cart.map((item, index) => (
            <div key={`${item.id}-${index}`} className="p-6 border-b border-gray-100 flex items-center gap-6 group hover:bg-gray-50">
              <div className="w-24 h-24 bg-gray-100 rounded-xl p-2 shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-contain mix-blend-multiply" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-800 text-lg mb-1 line-clamp-1">{item.name}</h3>
                <p className="text-gray-500 text-sm mb-2">{item.category}</p>
                <p className="font-black text-gray-900 text-xl">₹{item.price.toLocaleString()}</p>
              </div>
              <div className="flex flex-col items-center gap-2">
                <span className="font-bold text-gray-600 bg-gray-100 px-3 py-1 rounded-md">Qty: {item.quantity || 1}</span>
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-400 hover:text-red-600 p-2 rounded-full hover:bg-red-50 transition"
                  aria-label="Remove item"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Checkout Sidebar */}
      <div className="w-full lg:w-96">
        <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-150 sticky top-24">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h3>
          
          <div className="space-y-4 mb-6 text-sm font-medium">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>₹{total.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Shipping</span>
              <span className="text-brand-600">Free</span>
            </div>
            <div className="flex justify-between text-gray-600 border-b border-gray-100 pb-4">
              <span>Tax (Est.)</span>
              <span>₹{(total * 0.18).toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-end pt-2">
              <span className="text-gray-800 font-bold text-lg">Total</span>
              <span className="text-3xl font-black text-gray-900">₹{(total * 1.18).toLocaleString()}</span>
            </div>
            <p className="text-right text-xs text-brand-600 font-bold mt-1">
              Earn +{Math.floor(total / 10)} Loyalty Points
            </p>
          </div>

          <GooglePayButton 
            amount={total * 1.18} 
            onPaymentSuccess={handlePaySuccess} 
          />
        </div>
      </div>

      {showConfirmation && orderData && (
        <OrderConfirmation 
          orderId={orderData.orderId} 
          pointsEarned={orderData.pointsEarned} 
          onClose={handleCloseConfirmation} 
        />
      )}
    </div>
  );
};

export default Cart;
