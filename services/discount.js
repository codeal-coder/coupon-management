
export function computeDiscount(coupon,cartValue){

    if (coupon.discountType === 'FLAT') {
        return Math.max(0,Number(coupon.discountValue))
    }

    if(coupon.discountType === 'PERCENT'){
        let percentValue = Number(coupon.discountValue || 0);
        let discount = (percentValue/100)*cartValue;

        return discount;
    }
    return 0;
}
