import { parseDate } from "../utilis/validDate.js";
import usageCount from "../data/usageCount.js";


export function checkEligibility(coupon, user, cartSummary) {
  const now = new Date();
  const start = parseDate(coupon.startDate);
  const end = parseDate(coupon.endDate);

  if (!start || !end) return { eligible: false, reason: 'coupon has invalid dates' };
  if (now < start || now > end) return { eligible: false, reason: 'coupon not in validity window' };

  // usage limits
  const limit = coupon.usageLimitPerUser;
  if (typeof limit === 'number') {
    const used = (usageCount[coupon.code] && usageCount[coupon.code][user.userId]) || 0;
    if (used >= limit) return { eligible: false, reason: 'usage limit reached for user' };
  }

  const e = coupon.eligibility || {};

  // User checks
  if (e.allowedUserTiers && !e.allowedUserTiers.includes(user.userTier))
    return { eligible: false, reason: 'user tier not allowed' };

  if (typeof e.minLifetimeSpend === 'number' &&
      (user.lifetimeSpend || 0) < e.minLifetimeSpend)
      return { eligible: false, reason: 'minLifetimeSpend not met' };

  if (typeof e.minOrdersPlaced === 'number' &&
      (user.ordersPlaced || 0) < e.minOrdersPlaced)
      return { eligible: false, reason: 'minOrdersPlaced not met' };

  if (e.firstOrderOnly && (user.ordersPlaced || 0) > 0)
    return { eligible: false, reason: 'first order only' };

  if (e.allowedCountries && !e.allowedCountries.includes(user.country))
    return { eligible: false, reason: 'country not allowed' };

  // Cart checks
  const cartValue = cartSummary.cartValue;

  if (typeof e.minCartValue === 'number' && cartValue < e.minCartValue)
    return { eligible: false, reason: 'minCartValue not met' };

  if (e.applicableCategories?.length > 0) {
    const match = cartSummary.categories.some(c => e.applicableCategories.includes(c));
    
    if (!match) return { eligible: false, reason: 'no applicable categories in cart' };
  }

  if (e.excludedCategories?.length > 0) {
    const bad = cartSummary.categories.some(c => e.excludedCategories.includes(c));
    if (bad) return { eligible: false, reason: 'cart contains excluded categories' };
  }

  if (typeof e.minItemsCount === 'number' &&
      cartSummary.totalItemsCount < e.minItemsCount)
      return { eligible: false, reason: 'minItemsCount not met' };

  return { eligible: true };
}


