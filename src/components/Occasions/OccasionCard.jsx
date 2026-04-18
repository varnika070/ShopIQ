import PropTypes from 'prop-types';
import { Gift, Calendar as CalendarIcon, Clock } from 'lucide-react';
import GiftCarousel from './GiftCarousel';

const OccasionCard = ({ event, suggestedGifts }) => {
  const eventDate = new Date(event.start.dateTime || event.start.date);
  const daysUntil = Math.ceil((eventDate - new Date()) / (1000 * 60 * 60 * 24));
  
  // Format Date gracefully
  const dateStr = eventDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-brand-100 overflow-hidden group hover:shadow-lg transition flex flex-col items-start relative">
      <div className="w-full bg-brand-50 p-6 border-b border-brand-100">
        <div className="flex justify-between items-start mb-2">
          <div className="bg-white px-3 py-1 rounded-full border border-brand-200 text-brand-700 text-xs font-bold shadow-sm flex items-center gap-1">
            <CalendarIcon size={12} /> {dateStr}
          </div>
          <div className="bg-brand-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-sm flex items-center gap-1">
            <Clock size={12} /> {daysUntil} Days Left
          </div>
        </div>
        
        <h3 className="text-xl font-bold text-gray-800 mt-2 line-clamp-1 group-hover:text-brand-600 transition">
          {event.summary}
        </h3>
        {event.description && (
          <p className="text-sm text-gray-500 mt-1 line-clamp-1">{event.description}</p>
        )}
      </div>

      <div className="p-6 w-full flex-1 flex flex-col justify-center">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-1.5 bg-brand-100 text-brand-600 rounded-lg">
            <Gift size={16} />
          </div>
          <h4 className="font-semibold text-gray-700 text-sm tracking-wide uppercase">AI Gift Ideas</h4>
        </div>
        
        <GiftCarousel ideas={suggestedGifts} />
      </div>
    </div>
  );
};

OccasionCard.propTypes = {
  event: PropTypes.object.isRequired,
  suggestedGifts: PropTypes.arrayOf(PropTypes.string)
};

export default OccasionCard;
