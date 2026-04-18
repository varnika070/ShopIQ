import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { X, Sparkles, Loader2 } from 'lucide-react';
import { generateGeminiContent } from '../../services/gemini';

const CompareModal = ({ products, onClose }) => {
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchComparison = async () => {
      setIsLoading(true);
      const productDetails = products.map(p => `${p.name} (₹${p.price}) - Specs: ${JSON.stringify(p.specs)}`).join('\n');
      const prompt = `Compare these products for a shopper.\n\n${productDetails}\n\nHighlight key differences, best use cases, and give a clear recommendation. Be concise (max 150 words) and format your response neatly.`;
      
      try {
        const response = await generateGeminiContent("You are an expert product reviewer.", prompt);
        setSummary(response);
      } catch (error) {
        setSummary("Failed to generate AI comparison. Check your network or API keys.");
      } finally {
        setIsLoading(false);
      }
    };

    if (products.length > 0) {
      fetchComparison();
    }
  }, [products]);

  if (products.length === 0) return null;

  // Extract all unique spec keys
  const allSpecKeys = Array.from(new Set(products.flatMap(p => Object.keys(p.specs || {}))));

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col border border-gray-100">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <span className="bg-brand-100 text-brand-600 p-1.5 rounded-lg">
              <Sparkles size={20} />
            </span>
            AI Product Comparison
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {/* Gemini Summary */}
          <div className="mb-8 p-6 bg-brand-50 border border-brand-100 rounded-xl">
             <h3 className="font-semibold text-brand-800 mb-3 flex items-center gap-2">
               <Sparkles size={16} /> 
               Gemini Recommendation
             </h3>
             {isLoading ? (
               <div className="flex items-center gap-3 text-brand-600 h-10 content-center text-sm font-medium">
                 <Loader2 size={18} className="animate-spin" /> Fetching AI insights...
               </div>
             ) : (
               <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap">{summary}</p>
             )}
          </div>

          {/* Comparison Table */}
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="p-4 font-semibold text-gray-600 border-r border-gray-200 w-1/4">Feature</th>
                  {products.map(p => (
                    <th key={`th-${p.id}`} className="p-4 bg-white border-r border-gray-200 last:border-0 min-w-[200px]">
                      <div className="flex flex-col items-center text-center">
                        <img src={p.image} alt={p.name} className="h-24 w-auto mb-3 mix-blend-multiply" />
                        <span className="font-bold text-gray-800 text-sm line-clamp-2">{p.name}</span>
                        <span className="text-brand-600 font-bold mt-1">₹{p.price.toLocaleString()}</span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr className="border-b border-gray-100">
                  <td className="p-4 font-medium text-gray-700 bg-gray-50 border-r border-gray-200">Rating</td>
                  {products.map(p => (
                    <td key={`rating-${p.id}`} className="p-4 border-r border-gray-100 text-center font-semibold text-gray-700">{p.rating} / 5</td>
                  ))}
                </tr>
                {allSpecKeys.map(key => (
                  <tr key={`spec-${key}`} className="border-b border-gray-100 hover:bg-gray-50/50">
                    <td className="p-4 font-medium text-gray-700 bg-gray-50 border-r border-gray-200 capitalize">{key}</td>
                    {products.map(p => (
                      <td key={`spec-${p.id}-${key}`} className="p-4 border-r border-gray-100 text-center text-gray-600">
                        {p.specs[key] || '-'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

CompareModal.propTypes = {
  products: PropTypes.array.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default CompareModal;
