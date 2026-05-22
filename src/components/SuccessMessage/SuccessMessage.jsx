import './SuccessMessage.css'

const ROLE_LABELS = {
  developer: 'Developer',
  designer: 'Designer',
  'product-manager': 'Product Manager',
}

export default function SuccessMessage({ data, onReset }) {
  return (
    <div className="success-card" role="region" aria-label="Registration successful">
      <div className="success-icon" aria-hidden="true">✓</div>

      <h2 className="success-title">You're registered!</h2>
      <p className="success-subtitle">Welcome aboard, {data.fullName}.</p>

      <dl className="success-details">
        <div className="success-row">
          <dt>Email</dt>
          <dd>{data.email}</dd>
        </div>
        <div className="success-row">
          <dt>Role</dt>
          <dd>{ROLE_LABELS[data.role] ?? data.role}</dd>
        </div>
      </dl>

      <button className="success-btn" onClick={onReset}>
        Register another account
      </button>
    </div>
  )
}
