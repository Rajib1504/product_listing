// Render star rating (e.g. 4.3 → ★★★★☆)
export function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  const stars = [];
  for (let i = 0; i < 5; i++) {
    if (i < full) stars.push("full");
    else if (i === full && half) stars.push("half");
    else stars.push("empty");
  }
  return stars;
}

// Compute discounted price
export function discountedPrice(price, discountPercentage) {
  return (price * (1 - discountPercentage / 100)).toFixed(2);
}
