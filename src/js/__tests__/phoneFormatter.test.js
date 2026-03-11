import formatPhone from '../phoneFormatter';

describe('formatPhone', () => {
  test('should format Russian phone starting with 8', () => {
    expect(formatPhone('8 (927) 000-00-00')).toBe('+79270000000');
  });

  test('should format Russian phone starting with +7', () => {
    expect(formatPhone('+7 960 000 00 00')).toBe('+79600000000');
  });

  test('should format Chinese phone with +86', () => {
    expect(formatPhone('+86 000 000 0000')).toBe('+860000000000');
  });

  test('should handle phone with only digits', () => {
    expect(formatPhone('89270000000')).toBe('+79270000000');
  });

  test('should handle phone with no plus sign', () => {
    expect(formatPhone('79270000000')).toBe('+79270000000');
  });

  test('should handle phone with extra characters', () => {
    expect(formatPhone('7 (960) 000-00-00')).toBe('+79600000000');
  });

  test('should handle phone with 12 digits (foreign)', () => {
    expect(formatPhone('123456789012')).toBe('+123456789012');
  });

  test('should handle phone with 10 digits (maybe without country code)', () => {
    // Если номер из 10 цифр, просто добавим +. Это нестандартный случай.
    expect(formatPhone('9270000000')).toBe('+9270000000');
  });

  test('should handle empty string', () => {
    expect(formatPhone('')).toBe('+');
  });

  test('should handle string with no digits', () => {
    expect(formatPhone('abc')).toBe('+');
  });
});