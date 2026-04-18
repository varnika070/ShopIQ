export const generateGeminiStream = async (prompt, onToken) => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('Gemini API key is not configured.');
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:streamGenerateContent?key=${apiKey}`;

  const requestBody = {
    contents: [
      {
        parts: [{ text: prompt }]
      }
    ]
  };

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Gemini API error: ${response.status} ${errorText}`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let done = false;

    while (!done) {
      const { value, done: readerDone } = await reader.read();
      done = readerDone;
      if (value) {
        const chunk = decoder.decode(value, { stream: true });
        // The Gemini stream gives an Array of objects, each might have parts
        // Parse the chunk (It's SSE/JSON like)
        try {
           // Because the stream chunk might contain multiple json objects or incomplete ones,
           // we need a robust parser. For simplicity, we assume whole JSON arrays per chunk.
           const match = chunk.match(/"text":\s*"([^"]*)"/g);
           if (match) {
             match.forEach(m => {
               // Extract text and removing escaping
               const text = JSON.parse(`{${m}}`).text;
               if (onToken) onToken(text);
             });
           }
        } catch (e) {
           console.warn('Error parsing stream chunk', e);
        }
      }
    }
  } catch (error) {
    console.error('Error generating Gemini response', error);
    throw error;
  }
};

export const generateGeminiContent = async (systemInstruction, prompt) => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('Gemini API key is not configured.');
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

  const requestBody = {
     systemInstruction: {
       parts: [{ text: systemInstruction }]
     },
     contents: [
       { parts: [{ text: prompt }] }
     ]
  };

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestBody)
    });
    
    if (!response.ok) {
       throw new Error(`Gemini Error: ${response.statusText}`);
    }
    const data = await response.json();
    return data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  } catch (err) {
    console.error('Gemini error:', err);
    throw err;
  }
};
