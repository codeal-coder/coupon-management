import express from "express" 
import coupon from '../data/coupons.js';
import usageCount from '../data/usageCount.js';
import { computeCartSummary } from '../utilis/validCart.js';
import { checkEligibility } from '../services/eligibilityCoupon.js';
import { computeDiscount } from '../services/discount.js';

const router = express.Router();




router.post('/', (req, res) => {
  const { couponCode, user, cart } = req.body;

  if (!couponCode || !user || !cart)
    return res.status(400).json({ error: "couponCode, user and cart required" });

  const coupons = coupon.get(couponCode);
  if (!coupons)
    return res.status(404).json({ error: "Coupon not found" });

  if (!user.userId)
    user.userId = user.email ? `u:${user.email}` : `anon:${Date.now()}`;

  const cartSummary = computeCartSummary(cart);
  console.log(cartSummary);
  
  const eligibility = checkEligibility(coupons, user, cartSummary);

  if (!eligibility.eligible)
    return res.status(400).json({ error: "Not eligible", reason: eligibility.reason });

  const discount = computeDiscount(coupons, cartSummary.cartValue);

  usageCount[coupons.code] ??= {};
  usageCount[coupons.code][user.userId] =
    (usageCount[coupons.code][user.userId] || 0) + 1;

  res.json({ message: "Coupon applied", discountAmount: discount });
});

export default router
