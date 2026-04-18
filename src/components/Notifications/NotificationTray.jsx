import PropTypes from 'prop-types';
import { Package, X, RotateCcw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MOCK_NOTIFICATIONS = [
  {
    id: '1',
    productId: 'p7',
    productName: 'Smart Coffee Maker Filter',
    message: "It's been 30 days! Time to reorder your coffee filters.",
    date: '10 mins ago',
    type: 'reorder',
    unread: true
  }
];

const NotificationTray = ({ onClose }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-slide-up origin-top-right">
      <div className="p-4 bg-gray-50 border-b border-gray-200 flex justify-between items-center">
        <h3 className="font-bold text-gray-800 flex items-center gap-2">
          <BellIcon size={18} className="text-brand-500" /> Notifications
        </h3>
        <button onClick={onClose} className="p-1 hover:bg-gray-200 rounded-full transition">
          <X size={18} className="text-gray-500" />
        </button>
      </div>

      <div className="max-h-96 overflow-y-auto">
        {MOCK_NOTIFICATIONS.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <p>You're all caught up!</p>
          </div>
        ) : (
          MOCK_NOTIFICATIONS.map(notif => (
            <div key={notif.id} className={`p-4 border-b border-gray-100 hover:bg-gray-50 transition cursor-pointer ${notif.unread ? 'bg-brand-50/50' : ''}`}>
              <div className="flex gap-4 items-start">
                <div className={`p-2 rounded-full ${notif.type === 'reorder' ? 'bg-orange-100 text-orange-600' : 'bg-brand-100 text-brand-600'}`}>
                  {notif.type === 'reorder' ? <RotateCcw size={20} /> : <Package size={20} />}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800 leading-snug mb-1">{notif.message}</p>
                  <span className="text-xs text-gray-500">{notif.date}</span>
                  
                  {notif.type === 'reorder' && (
                    <button 
                      onClick={() => { onClose(); navigate('/cart'); }}
                      className="mt-3 block text-xs font-bold bg-brand-600 hover:bg-brand-700 text-white px-4 py-1.5 rounded-full transition w-max"
                    >
                      Order Now
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const BellIcon = ({ size, className }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>;

NotificationTray.propTypes = {
  onClose: PropTypes.func.isRequired
};

export default NotificationTray;
