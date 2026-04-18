import { useState } from 'react';
import PropTypes from 'prop-types';
import { ShoppingCart, Star, Plus, Check } from 'lucide-react';
import { useCart } from '../../hooks/useCart';

const ProductCard = ({ product, compact, onCompare, isCompared }) => {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className={`group bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden flex ${compact ? 'flex-row h-32' : 'flex-col h-full'}`}>
      {/* Compare Checkbox */}
      {!compact && onCompare && (
        <div className="absolute top-4 left-4 z-10">
           <label className="flex items-center space-x-2 cursor-pointer bg-white/80 backdrop-blur px-2 py-1 rounded-md shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
             <input 
               type="checkbox" 
               checked={isCompared}
               onChange={(e) => onCompare(product, e.target.checked)}
               className="w-4 h-4 text-brand-600 rounded focus:ring-brand-500 accent-brand-600 cursor-pointer"
             />
             <span className="text-xs font-medium text-gray-700">Compare</span>
           </label>
        </div>
      )}

      {/* Image Area */}
      <div className={`relative bg-gray-50 overflow-hidden flex items-center justify-center ${compact ? 'w-32 h-full flex-shrink-0' : 'w-full h-48 md:h-56'}`}>
        <img 
          src={product.image} 
          alt={product.name} 
          className="object-contain w-full h-full mix-blend-multiply group-hover:scale-105 transition-transform duration-500" 
          loading="lazy"
        />
        {/* Category Tag */}
        {!compact && (
          <span className="absolute top-4 right-4 bg-white/90 backdrop-blur text-xs font-bold px-3 py-1 rounded-full text-brand-700 shadow-sm">
            {product.category}
          </span>
        )}
      </div>

      {/* Content Area */}
      <div className={`p-4 flex flex-col flex-1 ${compact ? 'justify-between' : ''}`}>
        <div className="flex justify-between items-start mb-2">
          <h3 className={`font-bold text-gray-800 leading-tight ${compact ? 'text-sm line-clamp-2' : 'text-lg line-clamp-2'}`}>
            {product.name}
          </h3>
        </div>
        
        <div className="flex items-center gap-1 mb-3">
          <Star size={14} className="fill-yellow-400 text-yellow-400" />
          <span className="text-sm font-semibold text-gray-700">{product.rating}</span>
        </div>

        {!compact && (
          <p className="text-sm text-gray-500 line-clamp-2 mb-4 flex-1">
            {product.description}
          </p>
        )}

        <div className={`flex items-end justify-between ${compact ? 'mt-auto' : 'mt-auto pt-4 border-t border-gray-100'}`}>
          <div className="flex flex-col">
            <span className="text-xs text-gray-500 font-medium">Price</span>
            <span className={`font-black text-gray-900 ${compact ? 'text-lg' : 'text-2xl'}`}>
              ₹{product.price.toLocaleString('en-IN')}
            </span>
          </div>
          
          <button 
            onClick={handleAdd}
            className={`flex items-center justify-center transition-all ${
              added 
                ? 'bg-green-500 hover:bg-green-600 text-white' 
                : 'bg-dark-900 hover:bg-dark-800 text-white'
            } ${compact ? 'w-10 h-10 rounded-lg' : 'px-4 py-2.5 rounded-xl gap-2 font-semibold shadow-md active:scale-95'}`}
            aria-label={`Add ${product.name} to cart`}
          >
            {added ? <Check size={18} /> : (compact ? <Plus size={18} /> : <><ShoppingCart size={18} /> Add</>)}
          </button>
        </div>
      </div>
    </div>
  );
};

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    rating: PropTypes.number.isRequired,
    image: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
  }).isRequired,
  compact: PropTypes.bool,
  onCompare: PropTypes.func,
  isCompared: PropTypes.bool,
};

export default ProductCard;
