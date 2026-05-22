# React Hook Form Registration

A production-quality User Registration Form built with **React 18**, **Vite**, and **React Hook Form** — demonstrating performant, uncontrolled form handling with full client-side validation, draft persistence, and async submission simulation.

## Overview

Most React form tutorials reach for `useState` for every input, causing the entire component tree to re-render on every keystroke. This project shows how **React Hook Form** eliminates that overhead by keeping input state inside the DOM itself (uncontrolled), only re-rendering the parts of the UI that actually need to update (error messages, submit button state).

## Features

- **Zero `useState` for field values** — all input state managed by React Hook Form's `register` API
- **Field-level inline validation** with clear, accessible error messages
- **Draft persistence** — non-sensitive fields are saved to `localStorage` as you type; the draft is restored on page refresh and cleared on successful submission
- **Async submission simulation** — 2-second fake API call, button disabled + spinner while in-flight
- **Confirm Password** cross-field validation using `watch()`
- **Live form validity indicator** powered by `formState.isValid`
- **Accessible** — labels, `aria-invalid`, `aria-describedby`, `role="alert"` on errors
- **Responsive** — centered card layout, works on mobile

## Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| React | 18.x | UI library |
| Vite | 5.x | Build tool & dev server |
| React Hook Form | 7.x | Uncontrolled form state management |
| Plain CSS | — | Styling (no CSS-in-JS, no framework) |

## Folder Structure

```
src/
├── components/
│   ├── FormField/
│   │   ├── FormField.jsx       # Reusable accessible field wrapper
│   │   └── FormField.css
│   ├── RegistrationForm/
│   │   ├── RegistrationForm.jsx  # Core form with all RHF logic
│   │   └── RegistrationForm.css
│   └── SuccessMessage/
│       ├── SuccessMessage.jsx  # Post-submission confirmation screen
│       └── SuccessMessage.css
├── App.jsx                     # Root — switches between form and success
├── App.css
├── index.css                   # Global CSS variables and reset
└── main.jsx                    # React DOM entry point
```

## Installation

```bash
git clone https://github.com/yisakor-mirany/react-hook-form-registration.git
cd react-hook-form-registration
npm install
```

## Running Locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

```bash
npm run build    # Production build → dist/
npm run preview  # Preview the production build
```

## Validation Rules

| Field | Rules |
|-------|-------|
| Full Name | Required · Min 3 characters |
| Email | Required · Must match RFC-5321-style regex |
| Password | Required · Min 8 chars · ≥1 uppercase · ≥1 lowercase · ≥1 digit |
| Confirm Password | Required · Must equal Password (validated via `watch`) |
| Role | Required · Must select a non-empty option |
| Terms | Required checkbox — must be checked |

## Key React Hook Form Concepts

### `register`
Connects an input to RHF without any `useState`. Returns `{ ref, name, onChange, onBlur }` which are spread onto the input element.

```jsx
<input {...register('email', { required: 'Email is required' })} />
```

### `handleSubmit`
Wraps the form's `onSubmit` handler. Calls your function only when all fields are valid; receives the data object.

```jsx
<form onSubmit={handleSubmit(async (data) => { /* data is clean and validated */ })}>
```

### `watch`
Subscribes to one or more field values. Used here for:
1. **Draft persistence** — watch all non-sensitive fields, save to localStorage
2. **Cross-field validation** — read `password` value inside `confirmPassword`'s `validate` function

```jsx
const passwordValue = watch('password')
```

### `formState`
Gives you reactive booleans and the errors map:

```jsx
const { errors, isSubmitting, isValid } = formState
```

### `reset`
Resets all fields to `defaultValues` and clears all errors. Called after successful submission.

### `setError`
Programmatically assigns a validation error to a field or to `root` for server-side errors.

## Draft Persistence

Fields saved to `localStorage` on every change (passwords excluded):

```js
const watchedValues = watch(['fullName', 'email', 'role'])

useEffect(() => {
  const [fullName, email, role] = watchedValues
  localStorage.setItem(DRAFT_KEY, JSON.stringify({ fullName, email, role }))
}, [watchedValues])
```

On mount, `defaultValues` is seeded from the saved draft so the form pre-fills automatically.

## Learning Outcomes

After studying this project you will understand:

- Why uncontrolled forms outperform `useState`-driven forms at scale
- How to compose `register`, `watch`, `handleSubmit`, `reset`, and `formState`
- Cross-field validation patterns (confirm password)
- Accessible form markup (labels, ARIA attributes, live regions)
- Draft persistence with `useEffect` + `watch` without triggering unnecessary re-renders
- Async submission flow with loading UI state

## License

MIT
