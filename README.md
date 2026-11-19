# Interactive Internship Workflow Suite

Full-stack **React & JavaScript** web application featuring an interactive decision wizard, a holiday-adjusted business-day calculation engine, and structured documentation workflows.

---

## Architecture Overview

```mermaid
flowchart LR
    A[Interactive Decision Wizard] --> B[Eligibility & Track Router]
    B --> C[Holiday-Adjusted Business-Day Engine]
    C --> D[Tuesday Batch Cutoff Scheduler]
    D --> E[Interactive A4 Form Guide & Checklist]
```

## Core Modules

### 1. Interactive Decision Wizard
- Guides applicants step-by-step through eligibility rules, required document tracks, and submission paths without manual policy lookup.
- Validates prerequisite conditions dynamically based on academic period, track type, and organization category.

### 2. Holiday-Adjusted Business-Day Calculation Engine (`src/businessDayEngine.js`)
- Computes net working days between start and end dates while excluding weekends (Saturday/Sunday) and configurable official public holidays.
- Enforces **Tuesday batch submission cutoffs** so approval lead times align deterministically with weekly administrative review cycles.

### 3. Interactive A4 Form Guide Architecture
- Mirrors print-ready **A4 document layout** directly in the browser with field-by-field inline annotations, validation prompts, and signature/stamp placement guides.
- Reduces form rejection errors by pairing live input checks with visual section previews.

---

## Tech Stack
- **Frontend:** React, Modern JavaScript (ES6+), CSS Grid / Print A4 Layout
- **Logic:** Deterministic Date & Holiday Calendar Engine, State-Driven Decision Tree
