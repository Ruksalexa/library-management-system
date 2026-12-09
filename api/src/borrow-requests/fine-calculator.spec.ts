
import { calculateFine } from './fine-calculator.js';

describe('calculateFine', () => {
  it('should return zero for an on-time return', () => {
    const dueDate = new Date('2026-12-01T00:00:00');
    const returnDate = new Date('2026-12-01T00:00:00');

    expect(calculateFine(dueDate, returnDate, 50)).toBe(0);
  });

  it('should calculate the fine for a late return', () => {
    const dueDate = new Date('2026-12-01T00:00:00');
    const returnDate = new Date('2026-12-04T00:00:00');

    expect(calculateFine(dueDate, returnDate, 50)).toBe(150);
  });
});
