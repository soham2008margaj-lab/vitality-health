/**
 * Calculates doctor consultation booking fee directly from their review rating (stars).
 * Higher star reviews yield higher consultation fees; lower star reviews yield lower fees.
 */
export function calculateFeeFromRating(rating = 4.7) {
  const r = Number(rating) || 4.7;
  if (r >= 4.95) return 900;
  if (r >= 4.85) return 800;
  if (r >= 4.75) return 650;
  if (r >= 4.65) return 500;
  if (r >= 4.55) return 400;
  if (r >= 4.4) return 300;
  return 250;
}

export function getFeeTierLabel(rating = 4.7) {
  const r = Number(rating) || 4.7;
  if (r >= 4.85) return 'Top-Rated Specialist';
  if (r >= 4.75) return 'Highly Rated';
  if (r >= 4.65) return 'Standard Care';
  return 'Accessible Care';
}
