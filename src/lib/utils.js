import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { format, parseISO } from "date-fns";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
export function formatPrice(amount, currency = "INR") {
  const value = Number(amount);

  if (!value) return "free";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}
export function formatEventDate(dateInput) {
  if (!dateInput) return "";
  let date = parseISO(dateInput);
  return format(date, "E, LLL dd, yyyy");
}

export function formateEventTimeRange(startDate, endDate) {
  if (!startDate || !endDate) return "";
  let start = parseISO(startDate);
  const startTime = format(start, "h:mm a");
  let end = parseISO(endDate);
  const endTime = format(end, "h:mm a");

  return `${startTime} - ${endTime}`;
}

export function getDaysRemaining(startDate) {
  if (!startDate) {
    return;
  }

  const eventDate = parseISO(startDate);
  const currentDate = new Date();

  if (currentDate > eventDate) {
    return "Ended";
  }

  return formatDistanceToNow(eventDate, { addSuffix: true });
}
