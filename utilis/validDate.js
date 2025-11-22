
export function parseDate(date){
    if(!date) return null;
    const d = new Date(date);
    return isNaN(d.getTime()) ? null : d
}
