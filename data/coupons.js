const coupon = new Map();

coupon.set("WELCOME100",{
  code: "WELCOME100",
  description: "Flat ₹100 off on first order",
  discountType: "FLAT",
  discountValue: 100,
  usageLimitPerUser:1,

  startDate: "2025-01-01T00:00:00.000Z",
  endDate: "2026-01-01T00:00:00.000Z",

  eligibility: {
    allowedUserTiers: ["NEW"],
    minLifetimeSpend: 0,
    minOrdersPlaced: 0,
    firstOrderOnly: true,
    allowedCountries: ["IN"],

    minCartValue: 0,
    minItemsCount: 1,
    applicableCategories: ["fashion", "electronics"],
    
  }
})


coupon.set("SALE20",{
    code: "SALE10",
    discountType: "PERCENT",
    discountValue: 20,
    usageLimitPerUser:1,
    startDate: "2025-11-21T00:00:00.000Z",
    endDate: "2025-11-22T00:00:00.000Z",
    eligibility: { minCartValue: 1000, applicableCategories:"All"}
})


export default coupon