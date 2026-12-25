import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  calculateEndDate,
  calculateNetWorkingDays,
  nextTuesdayBatchCutoff,
} from '../src/businessDayEngine.js';

const HOLIDAYS_2027 = ['2027-04-23', '2027-05-01', '2027-05-19', '2027-07-15', '2027-08-30', '2027-10-29'];

test('counts Monday to Friday, both ends included', () => {
  assert.equal(calculateNetWorkingDays('2027-07-05', '2027-07-09'), 5);
  assert.equal(calculateNetWorkingDays('2027-07-05', '2027-07-11'), 5);
});

test('skips a public holiday that falls on a weekday', () => {
  assert.equal(calculateNetWorkingDays('2027-07-12', '2027-07-16', HOLIDAYS_2027), 4);
});

test('returns 0 when the range is reversed', () => {
  assert.equal(calculateNetWorkingDays('2027-07-09', '2027-07-05'), 0);
});

test('finds the last day of a 20-day internship across a holiday', () => {
  assert.equal(calculateEndDate('2027-07-05', 20), '2027-07-30');
  assert.equal(calculateEndDate('2027-07-05', 20, HOLIDAYS_2027), '2027-08-02');
});

test('supports custom weekdays, e.g. three days a week during the semester', () => {
  assert.equal(calculateEndDate('2027-02-16', 6, [], [2, 3, 4]), '2027-02-25');
});

test('end date and day count agree with each other', () => {
  for (const days of [1, 20, 40]) {
    const end = calculateEndDate('2027-06-28', days, HOLIDAYS_2027);
    assert.equal(calculateNetWorkingDays('2027-06-28', end, HOLIDAYS_2027), days);
  }
});

test('a Tuesday submission waits for the next Tuesday, and a holiday Tuesday is skipped', () => {
  assert.equal(nextTuesdayBatchCutoff('2027-07-05'), '2027-07-06');
  assert.equal(nextTuesdayBatchCutoff('2027-07-06'), '2027-07-13');
  assert.equal(nextTuesdayBatchCutoff('2027-07-07', ['2027-07-13']), '2027-07-20');
});

test('rejects bad input', () => {
  assert.throws(() => calculateNetWorkingDays('2027-02-30', '2027-03-05'), RangeError);
  assert.throws(() => calculateEndDate('2027-07-05', 0), RangeError);
  assert.throws(() => calculateEndDate('2027-07-05', 20, [], []), RangeError);
});
