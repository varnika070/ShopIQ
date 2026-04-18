import { useState, useCallback } from 'react';
import { analyzeImage } from '../services/vision';
import { generateGeminiContent } from '../services/gemini';
import { products } from '../data/products';

export const useVision = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [visionResults, setVisionResults] = useState(null);
  const [matchedProducts, setMatchedProducts] = useState([]);

  const scanImage = useCallback(async (base64Image) => {
    setIsScanning(true);
    try {
      // 1. Get Labels
      const features = await analyzeImage(base64Image);
      const labels = features.labelAnnotations?.map(l => l.description).join(', ') || '';

      setVisionResults(labels);

      // 2. Feed to Gemini to match our catalog
      const prompt = `I have uploaded an image with these labels: ${labels}. Here is our product catalog available: ${JSON.stringify(products.map(p => ({ id: p.id, name: p.name })))}\n\nWhich products are the best visual or categorical match? Return only a JSON array of product IDs in double quotes, like ["p1", "p2"].`;

      const geminiResponse = await generateGeminiContent("You are a helpful product matcher. Only return JSON. Nothing else.", prompt);
      
      let ids = [];
      try {
        const jsonMatch = geminiResponse.match(/\[.*\]/s);
        if (jsonMatch) {
          ids = JSON.parse(jsonMatch[0]);
        }
      } catch (e) {
        console.warn('Failed to parse Gemini match', e);
      }
      
      setMatchedProducts(products.filter(p => ids.includes(p.id)));
    } catch (error) {
      console.error(error);
    } finally {
      setIsScanning(false);
    }
  }, []);

  return { scanImage, isScanning, visionResults, matchedProducts, setMatchedProducts };
};
