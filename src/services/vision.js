export const analyzeImage = async (base64Image) => {
  const apiKey = import.meta.env.VITE_VISION_API_KEY;
  if (!apiKey) {
    throw new Error('Google Cloud Vision API key is not configured.');
  }

  const url = `https://vision.googleapis.com/v1/images:annotate?key=${apiKey}`;
  
  // Format the image content (strip out data:image/jpeg;base64, if present)
  const base64Content = base64Image.split(',')[1] || base64Image;

  const requestBody = {
    requests: [
      {
        image: { content: base64Content },
        features: [
          { type: 'LABEL_DETECTION', maxResults: 5 },
          { type: 'WEB_DETECTION', maxResults: 5 }
        ]
      }
    ]
  };

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      const err = await response.text();
      throw new Error(`Vision API error: ${response.status} ${err}`);
    }

    const data = await response.json();
    return data.responses[0];
  } catch (error) {
    console.error('Error in Vision API:', error);
    throw error;
  }
};
