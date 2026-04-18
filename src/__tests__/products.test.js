import { describe, it, expect } from 'vitest';
import { products } from '../data/products';

describe('Products Data Integrity', () => {
  it('should have mock products defined', () => {
    expect(products.length).toBeGreaterThan(0);
  });

  it('every product should have required fields', () => {
    products.forEach(p => {
      expect(p).toHaveProperty('id');
      expect(p).toHaveProperty('name');
      expect(p).toHaveProperty('price');
      expect(typeof p.price).toBe('number');
      expect(p).toHaveProperty('image');
      expect(p.image).toContain('http');
    });
  });

  it('should allow filtering correctly', () => {
    const amdProducts = products.filter(p => p.tags.includes('amd'));
    expect(amdProducts.length).toBeGreaterThan(0);
    expect(amdProducts[0].name.toLowerCase()).toContain('amd');
  });
});
