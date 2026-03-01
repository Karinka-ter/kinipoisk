export const formatingYear = (date:string)=>{
    if(!date) return ''
    return new Date(date).getFullYear().toString();
}