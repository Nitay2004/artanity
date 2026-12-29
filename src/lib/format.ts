const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

export function formatPrice(paise: number): string {
  const rupees = paise / 100;
  if (Number.isInteger(rupees)) {
    return inrFormatter.format(rupees).replace(/\.00$/, "");
  }
  return inrFormatter.format(rupees);
}
