import { useState, useCallback } from 'react';
import { useGoogleLogin } from '@react-oauth/google';
import { generateGeminiContent } from '../services/gemini';

export const useCalendar = () => {
  const [events, setEvents] = useState([]);
  const [isFetching, setIsFetching] = useState(false);
  const [suggestedGifts, setSuggestedGifts] = useState({}); // { eventId: [ideas] }

  const fetchCalendar = async (accessToken) => {
    setIsFetching(true);
    try {
      const minDate = new Date().toISOString();
      const maxDt = new Date();
      maxDt.setDate(maxDt.getDate() + 30);
      const maxDate = maxDt.toISOString();

      const res = await fetch(`https://www.googleapis.com/calendar/v3/calendars/primary/events?timeMin=${minDate}&timeMax=${maxDate}&orderBy=startTime&singleEvents=true`, {
        headers: {
          Authorization: `Bearer ${accessToken}`
        }
      });
      const data = await res.json();
      
      const keywords = ['birthday', 'anniversary', 'wedding', 'party', 'graduation', 'festival'];
      const filtered = (data.items || []).filter(e => {
        const title = (e.summary || '').toLowerCase();
        return keywords.some(k => title.includes(k));
      });
      setEvents(filtered);
      return filtered;
    } catch (e) {
      console.error(e);
      return [];
    } finally {
      setIsFetching(false);
    }
  };

  const loginAndFetch = useGoogleLogin({
    scope: 'https://www.googleapis.com/auth/calendar.readonly',
    onSuccess: async (tokenResponse) => {
      const evts = await fetchCalendar(tokenResponse.access_token);
      evts.forEach(evt => fetchGiftIdeas(evt));
    },
    onError: () => console.error('Calendar login failed')
  });

  const fetchGiftIdeas = async (event) => {
    if (suggestedGifts[event.id]) return;
    
    const daysUntil = Math.ceil((new Date(event.start.dateTime || event.start.date) - new Date()) / (1000 * 60 * 60 * 24));
    const prompt = `Suggest 3 gift ideas for a ${event.summary} happening in ${daysUntil} days. Budget: ₹500–₹5000. Be specific and creative. Only return a valid JSON array of strings. Example: ["Wireless earbuds", "Mechanical Keyboard", "Coffee maker"].`;
    
    try {
      const res = await generateGeminiContent("You are a gift suggesting AI. Only return a JSON array.", prompt);
      const match = res.match(/\[.*\]/s);
      if (match) {
        const ideas = JSON.parse(match[0]);
        setSuggestedGifts(prev => ({ ...prev, [event.id]: ideas }));
      }
    } catch (e) {
      console.error(e);
    }
  };

  return { events, isFetching, loginAndFetch, suggestedGifts };
};
