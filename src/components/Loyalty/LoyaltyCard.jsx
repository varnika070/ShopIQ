import PropTypes from 'prop-types';
import { Trophy, Shield, HelpCircle, Star, Zap } from 'lucide-react';
import BadgeGrid from './BadgeGrid';

// Constants for levels
export const LOYALTY_LEVELS = [
  { name: 'Bronze', min: 0, max: 499, color: 'from-amber-700 to-amber-900', icon: Shield },
  { name: 'Silver', min: 500, max: 1999, color: 'from-gray-300 to-gray-500', icon: Star },
  { name: 'Gold', min: 2000, max: 4999, color: 'from-yellow-400 to-yellow-600', icon: Trophy },
  { name: 'Platinum', min: 5000, max: 99999, color: 'from-cyan-400 to-blue-600', icon: Zap },
];

const LoyaltyCard = ({ loyaltyData }) => {
  const { points = 0, level = 'Bronze', badges = [] } = loyaltyData || {};
  
  const currentIdx = LOYALTY_LEVELS.findIndex(l => l.name === level) || 0;
  const currentLevelInfo = LOYALTY_LEVELS[currentIdx];
  const nextLevelInfo = LOYALTY_LEVELS[currentIdx + 1];

  const IconActive = currentLevelInfo.icon;
  
  // Progress calculation
  let progress = 100;
  if (nextLevelInfo) {
    progress = ((points - currentLevelInfo.min) / (nextLevelInfo.min - currentLevelInfo.min)) * 100;
  }

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Top Graphic Section */}
      <div className={`p-8 bg-gradient-to-br ${currentLevelInfo.color} text-white relative flex flex-col justify-between overflow-hidden`}>
        {/* Glow effect */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
        
        <div className="relative z-10 flex justify-between items-start mb-8">
          <div>
            <span className="uppercase tracking-widest text-xs font-bold opacity-80 mb-1 block">Tier Level</span>
            <div className="flex items-center gap-2">
              <IconActive size={28} />
              <h2 className="text-4xl font-black">{level}</h2>
            </div>
          </div>
          <div className="text-right">
            <span className="text-sm font-medium opacity-80">Total Points</span>
            <div className="text-3xl font-bold">{points.toLocaleString()} pts</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="relative z-10 mt-4">
          <div className="flex justify-between text-sm font-semibold mb-2">
            <span>{currentLevelInfo.min}</span>
            <span>{nextLevelInfo ? nextLevelInfo.min : 'Max Tiera'}</span>
          </div>
          <div className="h-3 w-full bg-black/20 rounded-full overflow-hidden shadow-inner">
            <div 
              className="h-full bg-white rounded-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(255,255,255,0.5)]" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          {nextLevelInfo && (
            <p className="text-xs text-right mt-2 opacity-90 font-medium">
              {nextLevelInfo.min - points} points to {nextLevelInfo.name}
            </p>
          )}
        </div>
      </div>

      {/* Badges Section */}
      <div className="p-6 bg-gray-50">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-gray-800 text-lg flex items-center gap-2">
            <Trophy size={18} className="text-brand-500" />
            Achievements
          </h3>
          <span className="text-sm text-gray-500 font-medium">{badges.length} Unlocked</span>
        </div>
        
        <BadgeGrid earnedBadges={badges} />
      </div>
    </div>
  );
};

LoyaltyCard.propTypes = {
  loyaltyData: PropTypes.object
};

export default LoyaltyCard;
