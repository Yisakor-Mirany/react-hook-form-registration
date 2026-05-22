import './FormField.css'

/**
 * FormField wraps a label + input + error message with accessible markup.
 * The `registration` prop receives the object returned by RHF's register(),
 * spreading it onto the input so RHF can track changes without useState.
 */
export default function FormField({
  label,
  id,
  type = 'text',
  registration,
  error,
  children,
  hint,
  ...rest
}) {
  return (
    <div className={`field ${error ? 'field--error' : ''}`}>
      <label htmlFor={id} className="field__label">
        {label}
        <span className="field__required" aria-hidden="true"> *</span>
      </label>

      {hint && <p className="field__hint">{hint}</p>}

      {/* If children are passed (e.g. a <select>), render those instead */}
      {children ? (
        children
      ) : (
        <input
          id={id}
          type={type}
          className="field__input"
          aria-describedby={error ? `${id}-error` : undefined}
          aria-invalid={!!error}
          {...registration}
          {...rest}
        />
      )}

      {/* Live region so screen readers announce errors immediately */}
      {error && (
        <p id={`${id}-error`} className="field__error" role="alert">
          {error.message}
        </p>
      )}
    </div>
  )
}
