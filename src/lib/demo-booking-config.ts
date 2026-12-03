export const DEMO_DURATION_MINUTES = 120;
export const DEMO_MAX_PRODUCT_SELECTIONS = 3;
export const DEMO_TIME_ZONE = "America/Toronto";

export const DEMO_INDUSTRY_VALUES = [
  "Food & Beverage",
  "Entertainment and Sports",
  "Retail",
  "Hospitality",
  "Real Estate & Property Services",
  "Industrial Facility",
  "Warehouse/Logistics",
  "Education",
  "Public Service",
  "Transportation and Related Service",
  "Other",
] as const;

export const DEMO_TIME_SLOTS = [
  { value: "09:00", translationKey: "nine" },
  { value: "11:00", translationKey: "eleven" },
  { value: "13:00", translationKey: "thirteen" },
  { value: "15:00", translationKey: "fifteen" },
] as const;

export const DEMO_TIME_SLOT_VALUES = DEMO_TIME_SLOTS.map((slot) => slot.value) as [
  "09:00",
  "11:00",
  "13:00",
  "15:00",
];

export function getTorontoDateString(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: DEMO_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);

  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}
