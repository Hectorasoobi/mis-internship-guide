# MIS Internship Guide

**Live site: [lintern.isik.workers.dev](https://lintern.isik.workers.dev)** (Turkish and English, light and dark)

A website that takes Management Information Systems students at Işık University through their mandatory internship: which documents they need, when to send them, how to count the working days, and what happens after they press "send".

I built it as a student assistant for the department.

![Home page of the MIS Internship Guide](docs/home.jpg)

## Why it exists

The same questions reached the department by email again and again: How early do I apply? Do Saturdays count? Which form is the current one? Applications came back for small mistakes such as a missing signature or an end date that ignored a public holiday. The guide answers those questions before the first email is written.

## What it does

| Part | What the student gets |
|---|---|
| **Personal wizard** | Seven questions about the program, citizenship, company and dates, then a checklist that fits that exact situation |
| **Working-day calculator** | End date, start date or day count for 20 or 40 days, with public and religious holidays, half days and custom weekdays; exports to calendar (`.ics`) |
| **Process map** | 17 steps across five parties: student, company, department, faculty and internship office |
| **Forms and report guide** | How to fill in each form and write the internship report, with a completed sample |
| **Question library** | 32 example cases with search and filters |

<table>
  <tr>
    <td width="50%"><img src="docs/calculator.jpg" alt="Working-day calculator with the calculated deadlines"></td>
    <td width="50%"><img src="docs/wizard.jpg" alt="First question of the personal wizard"></td>
  </tr>
  <tr>
    <td align="center">Working-day calculator</td>
    <td align="center">Personal wizard</td>
  </tr>
</table>

## Built with

React, TypeScript, Vite, Tailwind CSS and Framer Motion, hosted on Cloudflare Workers. There is no backend: a student's answers stay in their own browser. I used AI-assisted development tools while building it.

## What is in this repository

The website's source belongs to the department's project and is not published here. This repository describes the project and holds a small standalone version of its trickiest part, the date logic:

- [`src/businessDayEngine.js`](src/businessDayEngine.js) counts working days, finds the end date of an internship and the next Tuesday batch
- [`test/businessDayEngine.test.js`](test/businessDayEngine.test.js) covers holidays, custom weekdays and bad input

```js
import { calculateEndDate, nextTuesdayBatchCutoff } from './src/businessDayEngine.js';

calculateEndDate('2027-07-05', 20, ['2027-07-15']); // '2027-08-02'
nextTuesdayBatchCutoff('2027-07-07');               // '2027-07-13'
```

Run the tests with `npm test` (Node.js 20 or newer, no dependencies).

## What I learned

- **Dates are harder than they look.** Counting in local time can move a day when the clocks change, so every calculation runs in UTC.
- **Rules need one home.** Contacts, holidays and deadlines each live in a single data file, so an update does not mean searching through components.
- **Write for the person who is worried.** Students open the guide when something has gone wrong, so urgent cases have shortcuts at the top of the question library.
