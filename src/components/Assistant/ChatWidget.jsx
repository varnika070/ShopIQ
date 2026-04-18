import { useState, useRef, useEffect, Suspense } from 'react';
import { MessageSquare, X, Send, Sparkles } from 'lucide-react';
import { useGemini } from '../../hooks/useGemini';
import MessageBubble from './MessageBubble';

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const { messages, sendMessage, isLoading } = useGemini();
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    sendMessage(input);
    setInput('');
  };

  const handleSuggestion = (text) => {
    sendMessage(text);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="mb-4 bg-gray-50 flex flex-col w-[350px] sm:w-[400px] h-[500px] rounded-2xl shadow-2xl border border-gray-200 overflow-hidden animate-slide-up origin-bottom-right">
          {/* Header */}
          <div className="bg-brand-600 p-4 flex justify-between items-center text-white">
            <div className="flex items-center gap-2">
              <Sparkles size={20} className="text-yellow-300" />
              <h3 className="font-semibold text-lg">ShopSense AI</h3>
            </div>
            <button 
              onClick={() => setIsOpen(false)} 
              className="p-1 hover:bg-brand-500 rounded-full transition-colors"
              aria-label="Close chat"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2 bg-gray-50/50">
            {messages.length === 0 && (
              <div className="text-center text-gray-500 mt-6 animate-fade-in">
                <p className="mb-4 text-sm">Ask me anything! Try these prompts:</p>
                <div className="flex flex-col gap-2">
                  {["Find a birthday gift under ₹2000", "Compare gaming processors", "What's trending in electronics?"].map(s => (
                     <button
                       key={s}
                       onClick={() => handleSuggestion(s)}
                       className="text-xs bg-white border border-brand-200 text-brand-700 py-2 px-3 rounded-full hover:bg-brand-50 transition drop-shadow-sm text-left truncate"
                     >
                       "{s}"
                     </button>
                  ))}
                </div>
              </div>
            )}
            {messages.map((msg, i) => (
              <MessageBubble key={msg.id || i} message={msg} />
            ))}
            <div ref={endRef} />
          </div>

          {/* Input Area */}
          <form onSubmit={handleSend} className="p-3 bg-white border-t border-gray-100 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask ShopSense..."
              className="flex-1 px-4 py-2 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 border border-transparent"
              disabled={isLoading}
              aria-label="Chat message"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="bg-brand-600 text-white p-2 rounded-full hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed transition transform active:scale-95 flex items-center justify-center"
              aria-label="Send message"
            >
              <Send size={18} className={input.trim() && !isLoading ? "-ml-0.5 mt-0.5" : ""} />
            </button>
          </form>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`${isOpen ? 'bg-gray-800' : 'bg-brand-600'} text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-105 active:scale-95`}
        aria-label="Toggle Shopping Assistant"
        aria-expanded={isOpen}
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>
    </div>
  );
};

export default ChatWidget;
