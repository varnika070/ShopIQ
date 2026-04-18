import { useState, useRef } from 'react';
import PropTypes from 'prop-types';
import { Camera, Image as ImageIcon, X, Loader2 } from 'lucide-react';
import { useVision } from '../../hooks/useVision';
import ProductCard from '../Products/ProductCard';

const VisualSearch = ({ onClose }) => {
  const { scanImage, isScanning, matchedProducts, visionResults } = useVision();
  const [preview, setPreview] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
        scanImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]">
        
        {/* Upload Section */}
        <div className="flex-1 p-6 bg-gray-50 flex flex-col justify-center items-center relative border-b md:border-b-0 md:border-r border-gray-100">
           <button onClick={onClose} className="absolute top-4 left-4 p-2 bg-white rounded-full shadow-sm md:hidden">
             <X size={20} />
           </button>
           {!preview ? (
             <div 
               className="text-center cursor-pointer border-2 border-dashed border-gray-300 rounded-xl p-8 hover:bg-gray-100 hover:border-brand-400 transition"
               onClick={() => fileInputRef.current?.click()}
             >
               <Camera size={48} className="mx-auto text-gray-400 mb-4" />
               <h3 className="font-semibold text-lg text-gray-700">Visual Search</h3>
               <p className="text-sm text-gray-500 mt-2">Upload an image to find visually similar products</p>
             </div>
           ) : (
             <div className="relative w-full aspect-square md:aspect-auto md:h-64 rounded-xl overflow-hidden shadow-inner group">
               <img src={preview} alt="Upload preview" className="w-full h-full object-cover" />
               <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pb-8">
                 <button onClick={() => fileInputRef.current?.click()} className="bg-white px-4 py-2 rounded-full text-sm font-semibold text-gray-800 shadow-lg">
                   Choose Another
                 </button>
               </div>
             </div>
           )}
           <input 
             type="file" 
             ref={fileInputRef} 
             className="hidden" 
             accept="image/*" 
             onChange={handleFileChange}
           />
        </div>

        {/* Results Section */}
        <div className="flex-1 p-6 bg-white overflow-y-auto relative">
           <button onClick={onClose} className="absolute top-4 right-4 p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition hidden md:block">
             <X size={20} />
           </button>
           
           <h3 className="font-bold text-xl mb-4 text-gray-800 flex items-center gap-2">
             <ImageIcon className="text-brand-600" />
             Results
           </h3>

           {isScanning ? (
             <div className="flex flex-col items-center justify-center p-8 h-48 text-center animate-pulse">
               <Loader2 size={32} className="animate-spin text-brand-500 mb-4" />
               <p className="text-gray-500 text-sm font-medium">Analyzing your image using Google Vision...</p>
               <div className="w-full max-w-xs h-2 bg-gray-200 rounded-full mt-4 overflow-hidden">
                 <div className="h-full bg-brand-500 animate-[pulse_1s_ease-in-out_infinite]" style={{ width: '60%' }}></div>
               </div>
             </div>
           ) : !preview ? (
             <div className="flex flex-col items-center justify-center h-48 text-gray-400 text-center">
               <p>Upload an image to see results here.</p>
             </div>
           ) : (
             <div className="space-y-4">
               {visionResults && (
                 <div className="text-xs bg-gray-50 text-gray-600 p-3 rounded-lg border border-gray-100 break-words font-mono">
                   Tags detected: {visionResults}
                 </div>
               )}
               
               {matchedProducts.length > 0 ? (
                 <div className="grid grid-cols-1 gap-4 mt-4">
                   {matchedProducts.map(product => (
                     <ProductCard key={product.id} product={product} compact />
                   ))}
                 </div>
               ) : (
                 <div className="text-center text-gray-500 mt-8">
                   No exact matches found. Try another image!
                 </div>
               )}
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

VisualSearch.propTypes = {
  onClose: PropTypes.func.isRequired,
};

export default VisualSearch;
