import express from "express";
const router = express.Router();

import coupon from "../data/coupons.js";      // This is your Map
import usageCount from "../data/usageCount.js";
import { parseDate } from "../utilis/validDate.js";
import { validateCoupon } from "../utilis/couponValidate.js";

// POST /coupons
router.post("/", (req, res) => {
  const payload = req.body;

  const err = validateCoupon(payload);
  if (err) return res.status(400).json({ error: err });

  const code = payload.code.trim();

  // Check if coupon already exists
  if (coupon.has(code))
    return res
      .status(409)
      .json({ error: `Coupon "${code}" already exists` });

  // Create coupon object (IMPORTANT: use a different name)
  const couponObj = {
    code,
    description: payload.description,
    discountType: payload.discountType,
    discountValue: payload.discountValue,
    maxDiscountAmount: payload.maxDiscountAmount ?? null,
    startDate: parseDate(payload.startDate).toISOString(),
    endDate: parseDate(payload.endDate).toISOString(),
    usageLimitPerUser: payload.usageLimitPerUser ?? null,
    eligibility: payload.eligibility || {},
  };

  // Save to Map
  coupon.set(code, couponObj);

  // Initialize usage count for this coupon
  usageCount[code] = {};

  return res
    .status(201)
    .json({ message: "Coupon created", coupon: couponObj });
});

// GET /coupons
router.get("/", (req, res) => {
  res.json({ coupons: Array.from(coupon.values()) });
});

export default router;
