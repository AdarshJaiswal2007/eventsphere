import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import {format, parseISO} from "date-fns"

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
export function formatPrice(amount, currency = "INR") {
  const value = Number(amount);

  if (!value) return "free";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits:0,
  }).format(amount);
}
export function formatEventDate(dateInput){
  const date= parseISO(dateInput);
return format(date, "E, LLL dd, yyyy");
}