import PropTypes from 'prop-types';
import { Loader2, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const GiftCarousel = ({ ideas }) => {
  const navigate = useNavigate();

  if (!ideas) {
    return (
      <div className="flex flex-col items-center justify-center p-6 bg-gray-50 rounded-xl border border-gray-100 border-dashed animate-pulse">
        <Loader2 size={24} className="animate-spin text-brand-400 mb-2" />
        <p className="text-sm text-gray-500 font-medium">Gemini is brainstorming...</p>
      </div>
    );
  }

  if (ideas.length === 0) {
     return <p className="text-sm text-gray-500 italic">No specific ideas found.</p>;
  }

  return (
    <div className="flex gap-3 overflow-x-auto pb-4 snap-x hide-scrollbar">
      {ideas.map((idea, idx) => (
        <div 
          key={idx}
          onClick={() => navigate(`/search?q=${encodeURIComponent(idea)}`)}
          className="snap-start shrink-0 w-48 bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:border-brand-400 hover:shadow-md hover:bg-brand-50 cursor-pointer transition flex flex-col justify-between group"
        >
          <p className="text-sm font-semibold text-gray-800 line-clamp-3 leading-snug group-hover:text-brand-700">
            {idea}
          </p>
          <div className="mt-4 flex justify-end">
            <div className="p-1.5 bg-brand-100 rounded-full text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition">
              <Search size={14} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

GiftCarousel.propTypes = {
  ideas: PropTypes.arrayOf(PropTypes.string)
};

export default GiftCarousel;
