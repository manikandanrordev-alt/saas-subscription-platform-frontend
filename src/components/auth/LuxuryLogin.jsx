import React, { useRef, useState } from 'react';
import sculptureImage from '../../assets/luxury-sculpture.png';
import '../../styles/luxury-login.css';

function Icon({ name }) {
  const paths = {
    email: <><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/></>,
    lock: <><rect x="4" y="10" width="16" height="12" rx="2"/><path d="M7 10V7a5 5 0 0 1 10 0v3"/></>,
    eye: <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></>,
    hidden: <><path d="M3 3l18 18M10 5c7-1 12 7 12 7a15 15 0 0 1-4 4M6 6a17 17 0 0 0-4 6s4 7 10 7a9 9 0 0 0 4-1"/></>,
    user: <><circle cx="12" cy="7" r="4"/><path d="M4 22v-2a8 8 0 0 1 16 0v2"/></>,
  };
  return <svg className="lux-auth__icon" aria-hidden="true" viewBox="0 0 24 24">{paths[name]}</svg>;
}

export default function LuxuryLogin({
  mode = 'login',
  onSubmit,
  pending = false,
  error = '',
  registerHref,
  loginHref,
  forgotPasswordHref,
  helpHref,
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);
  const [localError, setLocalError] = useState('');
  const submitting = useRef(false);
  const register = mode === 'register';
  const disabled = pending || busy;

  function move(event) {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = event.currentTarget;
    const box = root.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    root.style.setProperty('--mx', `${x * -16}px`);
    root.style.setProperty('--my', `${y * -12}px`);
    root.style.setProperty('--rx', `${y * 1.5}deg`);
    root.style.setProperty('--ry', `${x * -1.5}deg`);
  }

  function reset(event) {
    for (const v of ['--mx', '--my', '--rx', '--ry']) event.currentTarget.style.removeProperty(v);
  }

  async function submit(event) {
    event.preventDefault();
    if (pending || submitting.current) return;
    if (typeof onSubmit !== 'function') {
      setLocalError('Authentication has not been connected.');
      return;
    }
    submitting.current = true;
    setBusy(true);
    setLocalError('');
    try {
      await onSubmit(register ? { name: name.trim(), email: email.trim(), password } : { email: email.trim(), password });
    } catch {
      setLocalError(register ? 'Unable to create your account. Please try again.' : 'Unable to sign in. Check your credentials and try again.');
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  }

  return (
    <main className={`lux-auth${register ? ' lux-auth--register' : ''}`} onPointerMove={move} onPointerLeave={reset}>
      <div className="lux-auth__scene" aria-hidden="true">
        <img
          src={sculptureImage}
          alt=""
          className="lux-auth__artwork"
          fetchPriority="high"
          draggable={false}
        />
      </div>
      {helpHref && <a className="lux-auth__help" href={helpHref}>Help</a>}
      <section className="lux-auth__panel" aria-labelledby="lux-title">
        <p className="lux-auth__kicker">Subscription workspace</p>
        <span className="lux-auth__rule" aria-hidden="true" />
        <h1 className="lux-auth__title" id="lux-title">{register ? 'Create account.' : 'Welcome back.'}</h1>
        <form className="lux-auth__form" onSubmit={submit} aria-busy={disabled}>
          {register && (
            <label className="lux-auth__field">
              <span className="lux-auth__label">Full name</span>
              <span className="lux-auth__input-wrap">
                <Icon name="user" />
                <input className="lux-auth__input" name="name" autoComplete="name" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} required />
              </span>
            </label>
          )}
          <label className="lux-auth__field">
            <span className="lux-auth__label">Email</span>
            <span className="lux-auth__input-wrap">
              <Icon name="email" />
              <input className="lux-auth__input" type="email" name="email" autoComplete="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </span>
          </label>
          <div className="lux-auth__field">
            <label className="lux-auth__label" htmlFor="lux-password">Password</label>
            <div className="lux-auth__input-wrap">
              <Icon name="lock" />
              <input
                id="lux-password"
                className="lux-auth__input"
                type={visible ? 'text' : 'password'}
                name="password"
                autoComplete={register ? 'new-password' : 'current-password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={register ? 12 : undefined}
              />
              <button
                className="lux-auth__reveal"
                type="button"
                aria-label={visible ? 'Hide password' : 'Show password'}
                aria-pressed={visible}
                onClick={() => setVisible((v) => !v)}
              >
                <Icon name={visible ? 'hidden' : 'eye'} />
              </button>
            </div>
          </div>
          {!register && forgotPasswordHref && <a className="lux-auth__link lux-auth__forgot" href={forgotPasswordHref}>Forgot password?</a>}
          {(error || localError) && <p className="lux-auth__error" role="alert">{error || localError}</p>}
          <button className="lux-auth__submit" type="submit" disabled={disabled}>
            {disabled ? (register ? 'Creating account…' : 'Signing in…') : (register ? 'Create account' : 'Sign in')}
          </button>
        </form>
        <div className="lux-auth__divider" aria-hidden="true"><span /></div>
        <div className="lux-auth__footer">
          {register ? (loginHref && <a className="lux-auth__link" href={loginHref}>Sign in</a>) : (registerHref && <a className="lux-auth__link" href={registerHref}>Create account</a>)}
        </div>
      </section>
    </main>
  );
}
