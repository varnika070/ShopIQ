import { useState, useCallback } from 'react';
import { generateGeminiStream } from '../services/gemini';

export const useGemini = (systemPrompt = "You are ShopSense, a helpful shopping assistant. Answer product questions, make recommendations, and help users find gifts. Be concise and friendly.") => {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = useCallback(async (text) => {
    // Add user message
    const userMsg = { role: 'user', content: text };
    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    // Placeholder for AI message
    const aiMsgId = Date.now();
    setMessages(prev => [...prev, { id: aiMsgId, role: 'model', content: '' }]);

    try {
      // We send full conversation history as a formatted prompt (Gemini API allows structured history, but our simple simple REST uses textual prompt or parts. For completeness we will append the history logically).
      // Given simple REST wrapper in gemini.service, we will flatten history
      const promptContext = messages.map(m => `${m.role === 'user' ? 'User' : 'ShopSense'}: ${m.content}`).join('\n');
      const finalPrompt = `${systemPrompt}\n\nHistory:\n${promptContext}\n\nUser: ${text}\nShopSense:`;

      await generateGeminiStream(finalPrompt, (token) => {
        setMessages(prev => prev.map(m => 
          m.id === aiMsgId ? { ...m, content: m.content + token } : m
        ));
      });
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', content: 'Oops! I encountered an error connecting to my servers. Please try again.' }]);
    } finally {
      setIsLoading(false);
    }
  }, [messages, systemPrompt]);

  return { messages, sendMessage, isLoading };
};
