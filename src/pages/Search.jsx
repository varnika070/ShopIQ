import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import SearchBar from '../components/Search/SearchBar';
import ProductCard from '../components/Products/ProductCard';
import { products } from '../data/products';

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get('q') || '';
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (!q) {
      setResults(products);
      return;
    }
    const lowerQ = q.toLowerCase();
    const filtered = products.filter(p => 
      p.name.toLowerCase().includes(lowerQ) || 
      p.category.toLowerCase().includes(lowerQ) ||
      p.tags.some(t => t.toLowerCase().includes(lowerQ))
    );
    setResults(filtered);
  }, [q]);

  const handleSearch = (query) => {
    setSearchParams({ q: query });
  };

  return (
    <div className="animate-fade-in pb-24">
      <div className="bg-gray-900 rounded-3xl p-8 mb-8 mt-4 text-center">
        <h1 className="text-3xl font-bold text-white mb-6">Find Anything You Need</h1>
        <SearchBar onSearch={handleSearch} />
      </div>

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">
          {q ? `Search results for "${q}"` : 'All Products'}
        </h2>
        <span className="text-gray-500 font-medium">{results.length} items</span>
      </div>

      {results.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {results.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-gray-500 text-lg">No products found matching your search.</p>
        </div>
      )}
    </div>
  );
};

export default Search;
