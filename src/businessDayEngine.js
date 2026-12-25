/**
 * Working-day calculations with public holidays and a weekly batch day.
 *
 * Dates are ISO strings (YYYY-MM-DD) and all math runs in UTC, so results do
 * not shift with the time zone or daylight saving time of the browser.
 */

const TUESDAY = 2;
const MONDAY_TO_FRIDAY = [1, 2, 3, 4, 5];
const MAX_DAYS_SCANNED = 3650;

function parseIsoDate(iso) {
  const date = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || formatIsoDate(date) !== iso) {
    throw new RangeError(`Invalid date: ${iso}`);
  }
  return date;
}

function shiftDays(date, days) {
  date.setUTCDate(date.getUTCDate() + days);
}

export function formatIsoDate(date) {
  return date.toISOString().slice(0, 10);
}

/** `weekdays` uses 0 = Sunday ... 6 = Saturday. */
export function isWorkingDay(date, holidaySet, weekdays = MONDAY_TO_FRIDAY) {
  return weekdays.includes(date.getUTCDay()) && !holidaySet.has(formatIsoDate(date));
}

/** Working days between two dates, both included. */
export function calculateNetWorkingDays(startIso, endIso, holidays = [], weekdays = MONDAY_TO_FRIDAY) {
  const holidaySet = new Set(holidays);
  const cursor = parseIsoDate(startIso);
  const end = parseIsoDate(endIso);

  let workingDays = 0;
  while (cursor <= end) {
    if (isWorkingDay(cursor, holidaySet, weekdays)) workingDays += 1;
    shiftDays(cursor, 1);
  }
  return workingDays;
}

/** Last day of an internship of `workingDays` days that starts on `startIso`. */
export function calculateEndDate(startIso, workingDays, holidays = [], weekdays = MONDAY_TO_FRIDAY) {
  if (!Number.isInteger(workingDays) || workingDays < 1) {
    throw new RangeError('workingDays must be a positive integer');
  }
  const holidaySet = new Set(holidays);
  const cursor = parseIsoDate(startIso);

  let counted = 0;
  for (let scanned = 0; scanned < MAX_DAYS_SCANNED; scanned += 1) {
    if (isWorkingDay(cursor, holidaySet, weekdays)) counted += 1;
    if (counted === workingDays) return formatIsoDate(cursor);
    shiftDays(cursor, 1);
  }
  throw new RangeError('No end date found: check the selected weekdays');
}

/** First Tuesday after the submission date that is not a holiday. */
export function nextTuesdayBatchCutoff(submissionIso, holidays = []) {
  const holidaySet = new Set(holidays);
  const cursor = parseIsoDate(submissionIso);
  shiftDays(cursor, 1);
  while (cursor.getUTCDay() !== TUESDAY || !isWorkingDay(cursor, holidaySet)) {
    shiftDays(cursor, 1);
  }
  return formatIsoDate(cursor);
}
