import  {parseDate}  from "./validDate.js";

export function validateCoupon(data){
    const req = ["code","description","discountType","discountValue","startDate","endDate"]
    for(const r of req){
        if(!(r in data)){
            return "Missing required field"
        }
    }

    if(!["FLAT","PERCENT"].includes(data.discountType)){
        return "discount type must be FLAT or PERCENT"
    }

    if(typeof data.discountValue !== 'number'){
        return "discound must be number"
    }
    
    if(parseDate(data.startDate) === null || parseDate(data.endDate) === null){
        return "invalid date";
    }

    return null;
}

