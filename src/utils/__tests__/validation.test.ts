import { validateEmail, validateUrl, validateContactForm } from '../validation';

describe('Validation Utils', () => {
  describe('validateEmail', () => {
    it('validates correct email addresses', () => {
      expect(validateEmail('test@example.com')).toBe(true);
      expect(validateEmail('user+tag@domain.co.uk')).toBe(true);
    });

    it('rejects invalid email addresses', () => {
      expect(validateEmail('invalid')).toBe(false);
      expect(validateEmail('test@')).toBe(false);
      expect(validateEmail('@example.com')).toBe(false);
      expect(validateEmail('test@.com')).toBe(false);
    });
  });

  describe('validateUrl', () => {
    it('validates correct URLs', () => {
      expect(validateUrl('https://example.com')).toBe(true);
      expect(validateUrl('http://localhost:3000')).toBe(true);
    });

    it('rejects invalid URLs', () => {
      expect(validateUrl('not-a-url')).toBe(false);
      expect(validateUrl('invalid')).toBe(false);
    });
  });

  describe('validateContactForm', () => {
    it('validates correct form data', () => {
      const validData = {
        name: 'John Doe',
        email: 'john@example.com',
        message: 'This is a test message with enough characters.',
        projectType: 'Consultation',
      };

      expect(() => validateContactForm(validData)).not.toThrow();
      const result = validateContactForm(validData);
      expect(result.name).toBe('John Doe');
      expect(result.email).toBe('john@example.com');
    });

    it('throws on invalid name', () => {
      const invalidData = {
        name: 'J',
        email: 'john@example.com',
        message: 'This is a test message with enough characters.',
      };

      expect(() => validateContactForm(invalidData)).toThrow();
    });

    it('throws on invalid email', () => {
      const invalidData = {
        name: 'John Doe',
        email: 'invalid-email',
        message: 'This is a test message with enough characters.',
      };

      expect(() => validateContactForm(invalidData)).toThrow();
    });

    it('throws on short message', () => {
      const invalidData = {
        name: 'John Doe',
        email: 'john@example.com',
        message: 'Short',
      };

      expect(() => validateContactForm(invalidData)).toThrow();
    });
  });
});
