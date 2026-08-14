import type { AreaUnit, PropertyPurpose, PropertyType } from "./domain";

const areaLabels: Record<AreaUnit, string> = {
  MARLA: "Marla",
  KANAL: "Kanal",
  SQUARE_FEET: "sq. ft.",
  SQUARE_YARDS: "sq. yd.",
  SQUARE_METERS: "sq. m.",
};

export function formatPropertyPrice(
  price: number,
  purpose?: PropertyPurpose,
): string {
  let value: string;

  if (price >= 10_000_000) {
    value = `PKR ${new Intl.NumberFormat("en-PK", {
      maximumFractionDigits: 2,
    }).format(price / 10_000_000)} Crore`;
  } else if (price >= 100_000) {
    value = `PKR ${new Intl.NumberFormat("en-PK", {
      maximumFractionDigits: 2,
    }).format(price / 100_000)} Lac`;
  } else {
    value = `PKR ${new Intl.NumberFormat("en-PK").format(price)}`;
  }

  return purpose === "RENT" ? `${value} / month` : value;
}

export function formatArea(area: number, unit: AreaUnit): string {
  return `${new Intl.NumberFormat("en-PK", {
    maximumFractionDigits: 1,
  }).format(area)} ${areaLabels[unit]}`;
}

export function propertyTypeLabel(type: PropertyType): string {
  return type
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en-PK", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}
