const TIER_PRICE_MULTIPLIERS = {
  lower: 1,
  middle: 1.5,
  upper: 1.25,
  vip: 3,
}

export function getTierPrice(categoryPrice, tier) {
  const tierId =
    typeof tier === 'string'
      ? tier.toLowerCase()
      : tier?.id?.toLowerCase() || tier?.name?.toLowerCase()

  const multiplier = TIER_PRICE_MULTIPLIERS[tierId] ?? 1

  return Math.round(Number(categoryPrice) * multiplier)
}

export function formatINR(price) {
  return `₹${Number(price).toLocaleString('en-IN')}`
}