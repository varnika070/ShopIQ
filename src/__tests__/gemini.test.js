import { describe, it, expect, vi } from 'vitest';
import { generateGeminiContent } from '../services/gemini';

// Mocking globals
global.fetch = vi.fn();

describe('Gemini API Service', () => {
  it('should format requests correctly for generateContent', async () => {
    // Setup mock
    vi.stubEnv('VITE_GEMINI_API_KEY', 'test_key');
    const mockResponse = {
      candidates: [{ content: { parts: [{ text: 'Mock response from Gemini' }] } }]
    };
    
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockResponse
    });

    const result = await generateGeminiContent('system', 'user prompt');
    
    expect(fetch).toHaveBeenCalledTimes(1);
    const fetchArgs = fetch.mock.calls[0];
    expect(fetchArgs[1].method).toBe('POST');
    
    const body = JSON.parse(fetchArgs[1].body);
    expect(body.systemInstruction.parts[0].text).toBe('system');
    
    expect(result).toBe('Mock response from Gemini');
  });

  it('should throw an error if response is not ok', async () => {
    vi.stubEnv('VITE_GEMINI_API_KEY', 'test_key');
    fetch.mockResolvedValueOnce({
      ok: false,
      statusText: 'Internal Error'
    });

    await expect(generateGeminiContent('sys', 'prompt')).rejects.toThrow('Gemini Error: Internal Error');
  });
});
