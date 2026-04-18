import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { products } from '../data/products';
import { useCart } from '../hooks/useCart';
import { ShoppingCart, Star } from 'lucide-react';
import GooglePayButton from '../components/Checkout/GooglePayButton';
import OrderConfirmation from '../components/Checkout/OrderConfirmation';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const product = products.find(p => p.id === id);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [orderData, setOrderData] = useState(null);

  if (!product) {
    return <div className="text-center py-24 text-2xl font-bold">Product Not Found</div>;
  }

  const handlePaySuccess = (data) => {
    // Generate mock order ID and points
    const orderId = `ORD-${Date.now().toString().slice(-6)}`;
    const points = Math.floor(product.price / 10);
    setOrderData({ orderId, pointsEarned: points });
    setShowConfirmation(true);
  };

  return (
    <div className="bg-white rounded-3xl p-6 md:p-12 shadow-sm border border-gray-100 flex flex-col md:flex-row gap-12 animate-fade-in relative overflow-hidden">
      
      {/* Left: Image */}
      <div className="w-full md:w-1/2 flex items-center justify-center bg-gray-50 rounded-2xl p-8 max-h-[500px]">
        <img src={product.image} alt={product.name} className="object-contain w-full h-full mix-blend-multiply drop-shadow-xl" />
      </div>

      {/* Right: Details */}
      <div className="w-full md:w-1/2 flex flex-col justify-center">
        <span className="text-sm font-bold text-brand-600 tracking-wider uppercase mb-2 block">{product.category}</span>
        <h1 className="text-3xl md:text-5xl font-black text-gray-900 leading-tight mb-4">{product.name}</h1>
        
        <div className="flex items-center gap-2 mb-6">
          <div className="flex items-center gap-1 bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-bold">
            <Star size={14} className="fill-yellow-600" /> {product.rating} / 5
          </div>
          <span className="text-gray-400 text-sm font-medium">| {Math.floor(Math.random() * 500) + 10} Reviews</span>
        </div>

        <p className="text-gray-600 text-lg mb-8 leading-relaxed">{product.description}</p>
        
        <div className="bg-gray-50 border border-gray-100 p-6 rounded-2xl mb-8">
          <h4 className="font-bold text-gray-800 mb-4 uppercase text-sm tracking-wider">Specifications</h4>
          <dl className="grid grid-cols-2 gap-y-4 gap-x-2 text-sm">
            {Object.entries(product.specs).map(([k, v]) => (
              <div key={k}>
                <dt className="text-gray-500 capitalize">{k}</dt>
                <dd className="font-semibold text-gray-900">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex items-end justify-between mb-8 pb-8 border-b border-gray-100">
          <div>
            <span className="text-gray-500 font-medium block">Total Price</span>
            <span className="text-4xl font-black text-gray-900">₹{product.price.toLocaleString()}</span>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <button 
            onClick={() => addToCart(product)}
            className="w-full py-4 bg-dark-900 hover:bg-dark-800 text-white rounded-full font-bold text-lg flex items-center justify-center gap-2 transition active:scale-95"
          >
            <ShoppingCart size={20} /> Add to Cart
          </button>

          <GooglePayButton 
            amount={product.price} 
            onPaymentSuccess={handlePaySuccess} 
          />
        </div>
      </div>

      {showConfirmation && orderData && (
        <OrderConfirmation 
          orderId={orderData.orderId} 
          pointsEarned={orderData.pointsEarned} 
          onClose={() => setShowConfirmation(false)} 
        />
      )}
    </div>
  );
};

export default ProductDetail;
