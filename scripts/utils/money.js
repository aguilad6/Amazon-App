export function formatCurrency(priceCents) {
  //the toFixed doesn't round decimals properly so by adding math.round to the integer it helps solve this issue
  return (Math.round(priceCents)/100).toFixed(2);
}

export default formatCurrency;//this just makes it so only file to be exported is the formatCurrency