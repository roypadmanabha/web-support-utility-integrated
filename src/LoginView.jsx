import React, { useState, useEffect } from 'react';
import InvalidEmailModal, { isValidEmail } from './InvalidEmailModal';

const LAST_USED_EMAIL_KEY = 'clarivate_last_used_email';
const SAVED_EMAILS_KEY = 'clarivate_saved_user_emails';
const SAVED_PASSWORD_KEY = 'clarivate_saved_user_password';

const DEMO_LOGIN_EMAIL = 'padmanabharoy@gmail.com';
const DEMO_LOGIN_PASSWORD = '12345';

const getInitialSavedEmails = () => {
  try {
    const raw = localStorage.getItem(SAVED_EMAILS_KEY);
    if (!raw) return [];
    const list = JSON.parse(raw);
    if (!Array.isArray(list)) return [];
    // Keep only the allowed demo email if already signed in once on this computer
    const cleaned = list.filter(
      (item) => typeof item === 'string' && item.trim().toLowerCase() === DEMO_LOGIN_EMAIL
    );
    if (cleaned.length !== list.length) {
      localStorage.setItem(SAVED_EMAILS_KEY, JSON.stringify(cleaned));
    }
    const lastUsed = localStorage.getItem(LAST_USED_EMAIL_KEY);
    if (lastUsed && lastUsed.trim().toLowerCase() !== DEMO_LOGIN_EMAIL) {
      localStorage.removeItem(LAST_USED_EMAIL_KEY);
    }
    return cleaned.length > 0 ? [DEMO_LOGIN_EMAIL] : [];
  } catch (e) {
    return [];
  }
};

export default function LoginView({ onLogin, sessionExpiredMessage }) {
  const [savedEmails, setSavedEmails] = useState(getInitialSavedEmails);
  const [showInvalidEmailModal, setShowInvalidEmailModal] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState(() => {
    try {
      const saved = localStorage.getItem(SAVED_PASSWORD_KEY);
      return saved === DEMO_LOGIN_PASSWORD ? saved : '';
    } catch (e) {
      return '';
    }
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(sessionExpiredMessage || '');

  useEffect(() => {
    if (sessionExpiredMessage) {
      setError(sessionExpiredMessage);
    }
  }, [sessionExpiredMessage]);

  // Enforce strictly light mode on login page unconditionally
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'light');
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setError('Please enter your Email.');
      return;
    }
    if (!isValidEmail(trimmedEmail)) {
      setShowInvalidEmailModal(true);
      return;
    }
    if (trimmedEmail.toLowerCase() !== DEMO_LOGIN_EMAIL) {
      setError(`Sign in not allowed. Only demo email (${DEMO_LOGIN_EMAIL}) is permitted.`);
      return;
    }
    if (password !== DEMO_LOGIN_PASSWORD) {
      setError('Invalid password. Please enter the valid demo password.');
      return;
    }
    setError('');

    // Save email and password to localStorage once entered on this computer
    try {
      localStorage.setItem(LAST_USED_EMAIL_KEY, DEMO_LOGIN_EMAIL);
      const updatedList = [DEMO_LOGIN_EMAIL];
      setSavedEmails(updatedList);
      localStorage.setItem(SAVED_EMAILS_KEY, JSON.stringify(updatedList));
      localStorage.setItem(SAVED_PASSWORD_KEY, DEMO_LOGIN_PASSWORD);
    } catch (err) {}

    onLogin(DEMO_LOGIN_EMAIL);
  };

  return (
    <div className="wsu-simple-login-wrapper">
      {/* Informational Notice Centered Above Login Card */}
      <div className="wsu-login-notice">
        <p>This is the login page for accessing the EndNote Web Support Utility.</p>
        <p>
          If you do not have an account for the Support Utility you can contact:{' '}
          <a
            href="mailto:demo.email@clarivate.com"
            className="wsu-login-mail-link"
          >
            demo.email@clarivate.com
          </a>
        </p>
      </div>

      {/* Main Centered Minimal Card Matching User Demo */}
      <div className="wsu-simple-card">
        {/* Clarivate Logo - Dragging Disabled */}
        <div className="wsu-simple-logo-container">
          <img
            src={`${import.meta.env.BASE_URL}clarivate-logo.svg`}
            alt="Clarivate"
            className="wsu-simple-logo"
            draggable={false}
            onDragStart={(e) => e.preventDefault()}
          />
        </div>

        {error && (
          <div className="wsu-simple-error">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="wsu-simple-form">
          {/* Email Underline Input with Dropdown & Autocomplete */}
          <div className="wsu-simple-field">
            <label className="wsu-simple-label" htmlFor="wsu-login-email">Email:</label>
            <input
              id="wsu-login-email"
              type="email"
              className="wsu-simple-input"
              value={email}
              placeholder=""
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
              onClick={(e) => {
                try {
                  if (typeof e.target.showPicker === 'function') {
                    e.target.showPicker();
                  }
                } catch (err) {}
              }}
              onFocus={(e) => {
                try {
                  if (typeof e.target.showPicker === 'function') {
                    e.target.showPicker();
                  }
                } catch (err) {}
              }}
              list="wsu-saved-emails"
              autoComplete="off"
              required
            />
            {/* Native dropdown datalist for quick selection */}
            <datalist id="wsu-saved-emails">
              {savedEmails.map((saved) => (
                <option key={saved} value={saved} />
              ))}
            </datalist>
          </div>

          {/* Password Underline Input with Eye Toggle Icon */}
          <div className="wsu-simple-field" style={{ marginTop: '24px' }}>
            <label className="wsu-simple-label" htmlFor="wsu-login-password">Password:</label>
            <div className="wsu-password-input-row">
              <input
                id="wsu-login-password"
                type={showPassword ? 'text' : 'password'}
                className="wsu-simple-input"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError('');
                }}
                required
              />
              <button
                type="button"
                className="wsu-password-toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
                title={showPassword ? 'Hide password' : 'Show password'}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? (
                  /* Eye-off Icon */
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                    <line x1="1" y1="1" x2="23" y2="23"></line>
                  </svg>
                ) : (
                  /* Eye Icon */
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Login Button */}
          <button type="submit" className="wsu-simple-submit-btn">
            Login
          </button>
        </form>

        {/* Purple Dashed Divider */}
        <div className="wsu-simple-divider" />

        {/* Bottom Title & Subtitle */}
        <div className="wsu-simple-bottom">
          <h2 className="wsu-simple-title">Web Support Utility (WSU)</h2>
          <p className="wsu-simple-subtext">Session remains active for 30 minutes with a cross-page timer.</p>
        </div>
      </div>

      {/* Invalid email popup modal with OK button */}
      <InvalidEmailModal
        isOpen={showInvalidEmailModal}
        onClose={() => setShowInvalidEmailModal(false)}
      />
    </div>
  );
}
