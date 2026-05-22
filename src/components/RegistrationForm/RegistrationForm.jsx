import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import FormField from '../FormField/FormField'
import './RegistrationForm.css'

const DRAFT_KEY = 'rhf_registration_draft'

// Strong email regex that catches most invalid patterns
const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,}$/

// Password must have uppercase, lowercase, and a digit
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/

function simulateApiCall(data) {
  return new Promise((resolve) => setTimeout(() => resolve(data), 2000))
}

export default function RegistrationForm({ onSuccess }) {
  /**
   * useForm is the heart of React Hook Form.
   * - mode: 'onChange' triggers validation as the user types (after first submit attempt)
   * - defaultValues: seeded from localStorage so drafts survive page refresh
   */
  const savedDraft = (() => {
    try {
      return JSON.parse(localStorage.getItem(DRAFT_KEY)) || {}
    } catch {
      return {}
    }
  })()

  const {
    register,       // connects inputs to RHF without useState
    handleSubmit,   // wraps submission, prevents default, runs validation
    watch,          // subscribes to field value changes (used for draft + confirm password)
    formState: {
      errors,        // validation error objects per field
      isSubmitting,  // true while handleSubmit's async fn is running
      isValid,       // true when all fields pass validation (requires mode: 'onChange')
    },
    reset,          // resets all fields to defaultValues
    setError,       // programmatically set a server-side error
  } = useForm({
    mode: 'onChange',
    defaultValues: {
      fullName: savedDraft.fullName || '',
      email: savedDraft.email || '',
      password: '',
      confirmPassword: '',
      role: savedDraft.role || '',
      terms: false,
    },
  })

  /**
   * Draft persistence: watch() returns a live snapshot of all field values.
   * We save non-sensitive fields to localStorage on every change.
   * Passwords are intentionally excluded from the draft.
   */
  const watchedValues = watch(['fullName', 'email', 'role'])

  useEffect(() => {
    const [fullName, email, role] = watchedValues
    const draft = { fullName, email, role }
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(draft))
    } catch {
      // localStorage unavailable (e.g. private browsing with storage blocked)
    }
  }, [watchedValues])

  /**
   * watch('password') gives us the live password value so confirmPassword
   * can validate against it without useState or a ref.
   */
  const passwordValue = watch('password')

  async function onSubmit(data) {
    try {
      const result = await simulateApiCall(data)
      localStorage.removeItem(DRAFT_KEY)
      reset()
      onSuccess(result)
    } catch {
      // In a real app, map server errors back to fields via setError()
      setError('root', { message: 'Submission failed. Please try again.' })
    }
  }

  return (
    <div className="card">
      {/* Root-level server error */}
      {errors.root && (
        <div className="form__server-error" role="alert">
          {errors.root.message}
        </div>
      )}

      <form
        className="form"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        {/* ── Full Name ─────────────────────────────────────────── */}
        <FormField
          label="Full Name"
          id="fullName"
          error={errors.fullName}
          registration={register('fullName', {
            required: 'Full name is required',
            minLength: { value: 3, message: 'Must be at least 3 characters' },
            // autoFocus via the spread below (RHF register supports extra props)
          })}
          autoFocus
        />

        {/* ── Email ─────────────────────────────────────────────── */}
        <FormField
          label="Email Address"
          id="email"
          type="email"
          error={errors.email}
          registration={register('email', {
            required: 'Email address is required',
            pattern: {
              value: EMAIL_REGEX,
              message: 'Enter a valid email address',
            },
          })}
        />

        {/* ── Password ──────────────────────────────────────────── */}
        <FormField
          label="Password"
          id="password"
          type="password"
          hint="Min 8 chars · uppercase · lowercase · number"
          error={errors.password}
          registration={register('password', {
            required: 'Password is required',
            minLength: { value: 8, message: 'Must be at least 8 characters' },
            pattern: {
              value: PASSWORD_REGEX,
              message: 'Must include uppercase, lowercase, and a number',
            },
          })}
        />

        {/* ── Confirm Password ──────────────────────────────────── */}
        <FormField
          label="Confirm Password"
          id="confirmPassword"
          type="password"
          error={errors.confirmPassword}
          registration={register('confirmPassword', {
            required: 'Please confirm your password',
            // validate receives the field's current value; we compare to
            // the live password value obtained via watch()
            validate: (value) =>
              value === passwordValue || 'Passwords do not match',
          })}
        />

        {/* ── Role / Account Type ───────────────────────────────── */}
        <div className={`field ${errors.role ? 'field--error' : ''}`}>
          <label htmlFor="role" className="field__label">
            Role / Account Type
            <span className="field__required" aria-hidden="true"> *</span>
          </label>
          <div className="field__select-wrapper">
            <select
              id="role"
              className="field__select"
              aria-describedby={errors.role ? 'role-error' : undefined}
              aria-invalid={!!errors.role}
              {
                /* register() works identically on <select> as on <input> */
                ...register('role', { required: 'Please select a role' })
              }
            >
              <option value="">Select a role…</option>
              <option value="developer">Developer</option>
              <option value="designer">Designer</option>
              <option value="product-manager">Product Manager</option>
            </select>
          </div>
          {errors.role && (
            <p id="role-error" className="field__error" role="alert">
              {errors.role.message}
            </p>
          )}
        </div>

        {/* ── Terms & Conditions ────────────────────────────────── */}
        <div className={`field field--checkbox ${errors.terms ? 'field--error' : ''}`}>
          <input
            id="terms"
            type="checkbox"
            className="field__checkbox"
            aria-describedby={errors.terms ? 'terms-error' : undefined}
            aria-invalid={!!errors.terms}
            {
              ...register('terms', {
                required: 'You must accept the terms and conditions',
              })
            }
          />
          <label htmlFor="terms" className="field__label">
            I agree to the{' '}
            <a href="#terms" className="form__link">Terms &amp; Conditions</a>
            {' '}and{' '}
            <a href="#privacy" className="form__link">Privacy Policy</a>
          </label>
          {errors.terms && (
            <p id="terms-error" className="field__error" role="alert">
              {errors.terms.message}
            </p>
          )}
        </div>

        {/* ── Submit ────────────────────────────────────────────── */}
        <button
          type="submit"
          className="form__submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <span className="spinner" aria-hidden="true" />
              Registering…
            </>
          ) : (
            'Create Account'
          )}
        </button>

        {/* Debug badge — shows live form validity state */}
        <p className="form__status">
          Form is{' '}
          <strong className={isValid ? 'status--valid' : 'status--invalid'}>
            {isValid ? 'valid ✓' : 'incomplete'}
          </strong>
        </p>
      </form>
    </div>
  )
}
