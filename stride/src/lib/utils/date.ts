const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const SHORT_MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/** Format ISO date string to "Oct 24, 2023" */
export function formatDate(iso: string): string {
  const d = new Date(iso);
  return `${SHORT_MONTHS[d.getMonth()]} ${String(d.getDate()).padStart(2, "0")}, ${d.getFullYear()}`;
}

/** Format ISO date string to "October 24, 2023" */
export function formatDateLong(iso: string): string {
  const d = new Date(iso);
  return `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}

/** Format to short "Sep 12" */
export function formatDateShort(iso: string): string {
  const d = new Date(iso);
  return `${SHORT_MONTHS[d.getMonth()]} ${String(d.getDate()).padStart(2, "0")}`;
}

/** Check if a date is in the past */
export function isOverdue(iso: string): boolean {
  return new Date(iso) < new Date();
}

/** Get year from ISO date */
export function getYear(iso: string): number {
  return new Date(iso).getFullYear();
}
