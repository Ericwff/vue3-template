export function formatterMoney(num: number, fixedNumber?: number): string {
  return num.toFixed(fixedNumber || 0).replace(/\d{1,3}(?=(\d{3})+(\.\d*)?$)/g, '$&,');
}