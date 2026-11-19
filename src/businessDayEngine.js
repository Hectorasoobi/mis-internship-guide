/**
 * Holiday-adjusted business-day calculation engine with Tuesday batch cutoff logic.
 */

const TUESDAY = 2;

export function formatIsoDate(date) {
  return date.toISOString().slice(0, 10);
}

export function isWorkingDay(date, holidaySet) {
  const day = date.getUTCDay();
  if (day === 0 || day === 6) return false;
  return !holidaySet.has(formatIsoDate(date));
}

export function calculateNetWorkingDays(startIso, endIso, holidays = []) {
  const holidaySet = new Set(holidays);
  const current = new Date(startIso + 'T00:00:00Z');
  const end = new Date(endIso + 'T00:00:00Z');

  if (Number.isNaN(current.getTime()) || Number.isNaN(end.getTime()) || current > end) {
    return 0;
  }

  let workingDays = 0;
  while (current <= end) {
    if (isWorkingDay(current, holidaySet)) {
      workingDays += 1;
    }
    current.setUTCDate(current.getUTCDate() + 1);
  }
  return workingDays;
}

export function nextTuesdayBatchCutoff(submissionIso, holidays = []) {
  const holidaySet = new Set(holidays);
  const cursor = new Date(submissionIso + 'T00:00:00Z');
  cursor.setUTCDate(cursor.getUTCDate() + 1);

  while (cursor.getUTCDay() !== TUESDAY || !isWorkingDay(cursor, holidaySet)) {
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }
  return formatIsoDate(cursor);
}
