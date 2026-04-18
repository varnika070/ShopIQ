import { useState } from 'react';
import PropTypes from 'prop-types';
import { Search, Camera } from 'lucide-react';
import VisualSearch from './VisualSearch';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const [showVisualSearch, setShowVisualSearch] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) onSearch(query);
  };

  return (
    <>
      <form 
        onSubmit={handleSubmit} 
        className="relative flex items-center w-full max-w-2xl mx-auto rounded-full shadow-lg bg-white overflow-hidden border border-gray-100 hover:border-brand-300 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-200 transition-all duration-300"
      >
        <div className="pl-5 pr-2 text-gray-400">
          <Search size={22} className="text-brand-500" />
        </div>
        
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products, brands and more..."
          className="w-full py-4 px-2 text-gray-700 bg-transparent outline-none font-medium"
          aria-label="Search items"
        />
        
        <button
          type="button"
          onClick={() => setShowVisualSearch(true)}
          className="p-3 mr-2 bg-gray-50 text-gray-600 rounded-full hover:bg-gray-200 hover:text-brand-600 transition flex items-center justify-center tooltip-trigger group"
          aria-label="Visual Search"
          title="Search by image using Google Lens API"
        >
          <Camera size={20} className="group-hover:scale-110 transition-transform" />
        </button>
      </form>

      {showVisualSearch && (
        <VisualSearch onClose={() => setShowVisualSearch(false)} />
      )}
    </>
  );
};

SearchBar.propTypes = {
  onSearch: PropTypes.func
};

export default SearchBar;
