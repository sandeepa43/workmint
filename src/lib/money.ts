export const currencies = ["INR", "USD", "EUR", "GBP"] as const;

export type Currency = (typeof currencies)[number];

const locales: Record<Currency, string> = {
  INR: "en-IN",
  USD: "en-US",
  EUR: "de-DE",
  GBP: "en-GB",
};

export const formatMoney = (value: number, currency: Currency = "INR", digits = 0) => {
  const amount = Number.isFinite(value) ? value : 0;
  return new Intl.NumberFormat(locales[currency], {
    style: "currency",
    currency,
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  }).format(amount);
};

export const toNumber = (value: string) => {
  const parsed = Number(value.replace(/,/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
};
