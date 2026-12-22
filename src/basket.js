/** Total price of a list of items, in cents. */
export function total(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

/** Apply a percentage discount from 0 to 100, rounded to the nearest cent. */
export function applyDiscount(amount, percent) {
  if (!Number.isFinite(percent) || percent < 0 || percent > 100) {
    throw new RangeError('percent must be between 0 and 100');
  }
  return Math.round(amount * (1 - percent / 100));
}
