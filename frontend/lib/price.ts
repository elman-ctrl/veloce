export const usd = (value: number) =>
  value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
export function quote(
  base: number,
  finish: number,
  forged: boolean,
  tan: boolean,
) {
  return base + finish + (forged ? 6200 : 0) + (tan ? 3800 : 0);
}
