// 125000 -> ৳1,25,000
export const formatMoney = (amount: number) =>
  `৳${new Intl.NumberFormat("en-IN").format(amount)}`;

// 125000 -> 125K (for the small numbers beside a chart)
export const formatShort = (amount: number) =>
  new Intl.NumberFormat("en", { notation: "compact" }).format(amount);

// "2026-12-28T..." -> 28 Dec 2026
export const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  }).format(new Date(date));

// "2026-12" -> Dec
export const formatMonth = (month: string) =>
  new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" }).format(
    new Date(`${month}-01`)
  );

// Order ids are long, so tables show only the end: #A1B2C3
export const shortId = (id: string) => `#${id.slice(-6).toUpperCase()}`;
