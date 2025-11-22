export function computeCartSummary (data){
    const item = Array.isArray(data.items)?data.items:[]
    
    
    let cartValue=0
    let totalItemsCount=0;
    const categories = new Set()

    for(const it of item){
        const qty = Number(it.quantity || 0);
        const price = Number(it.unitPrice || 0);
        console.log(qty);
        
        cartValue += qty * price;
        totalItemsCount += qty;
        console.log(totalItemsCount);
        
        if(it.category) categories.add(it.category);

    }
    console.log(categories);
    
    return {cartValue,totalItemsCount,categories:Array.from(categories)}
}

