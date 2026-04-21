import { format, formatDistanceToNow, isSameDay, parseISO, subDays } from 'date-fns';

export function toDateValue(value) {
  if (!value) return null;
  if (value?.toDate) return value.toDate();
  if (value instanceof Date) return value;
  return typeof value === 'string' ? parseISO(value) : new Date(value);
}

export function formatDate(value, pattern = 'MMM d, yyyy') {
  const date = toDateValue(value);
  return date ? format(date, pattern) : 'Unknown date';
}

export function formatRelative(value) {
  const date = toDateValue(value);
  return date ? formatDistanceToNow(date, { addSuffix: true }) : '';
}

export function getPastDays(days) {
  return Array.from({ length: days }, (_, index) => subDays(new Date(), days - index - 1));
}

export function sameDay(left, right) {
  const leftDate = toDateValue(left);
  const rightDate = toDateValue(right);
  if (!leftDate || !rightDate) return false;
  return isSameDay(leftDate, rightDate);
}
