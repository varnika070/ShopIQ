import PropTypes from 'prop-types';
import { Camera, Calendar, Flame, ShoppingBag, Lock } from 'lucide-react';

const ALL_BADGES = [
  { id: 'First Purchase', icon: ShoppingBag, desc: 'Made your first purchase', color: 'bg-blue-100 text-blue-600' },
  { id: 'Visual Explorer', icon: Camera, desc: 'Used visual search', color: 'bg-purple-100 text-purple-600' },
  { id: 'Planner', icon: Calendar, desc: 'Connected Google Calendar', color: 'bg-green-100 text-green-600' },
  { id: 'Streak Shopper', icon: Flame, desc: 'Shopped 3 days in a row', color: 'bg-orange-100 text-orange-600' },
];

const BadgeGrid = ({ earnedBadges = [] }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {ALL_BADGES.map((badge) => {
        const isEarned = earnedBadges.includes(badge.id);
        const Icon = isEarned ? badge.icon : Lock;
        
        return (
          <div 
            key={badge.id}
            className={`flex flex-col items-center p-4 rounded-2xl border transition-all duration-300 ${
              isEarned 
                ? 'bg-white border-brand-100 shadow-sm hover:shadow-md hover:-translate-y-1' 
                : 'bg-gray-50 border-gray-100 opacity-60 grayscale'
            }`}
          >
            <div className={`p-3 rounded-full mb-3 ${isEarned ? badge.color : 'bg-gray-200 text-gray-500'}`}>
              <Icon size={24} />
            </div>
            <h4 className={`text-sm font-bold text-center mb-1 ${isEarned ? 'text-gray-800' : 'text-gray-500'}`}>
              {badge.id}
            </h4>
            <p className="text-xs text-center text-gray-500 leading-tight">
              {isEarned ? badge.desc : 'Locked'}
            </p>
          </div>
        );
      })}
    </div>
  );
};

BadgeGrid.propTypes = {
  earnedBadges: PropTypes.arrayOf(PropTypes.string)
};

export default BadgeGrid;
