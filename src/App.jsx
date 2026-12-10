import { useEffect, useState } from 'react';
import { Eye, EyeOff, Sparkles, Stars, ArrowRight, LoaderCircle, LogOut } from 'lucide-react';

export default function App() {
  const [mode, setMode] = useState('login');
  const [show, setShow] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch('/api/auth/me', { credentials: 'same-origin' })
      .then(async (response) => response.ok ? response.json() : null)
      .then((data) => { if (data?.user) setUser(data.user); })
      .catch(() => {});
  }, []);

  async function submit(event) {
    event.preventDefault();
    setMessage('');
    setBusy(true);
    try {
      const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const payload = mode === 'login' ? { email, password } : { name, email, password };
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify(payload)
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || 'Unable to continue. Please try again.');
      setUser(data.user);
      setPassword('');
      setMessage(data.message || 'Success.');
    } catch (error) {
      setMessage(error.message || 'Network error. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    setBusy(true);
    try {
      const response = await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'same-origin'
      });
      if (!response.ok) throw new Error('Unable to sign out. Please try again.');
      setUser(null);
      setName('');
      setEmail('');
      setPassword('');
      setMessage('You have been signed out.');
      setMode('login');
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  function switchMode(nextMode) {
    setMode(nextMode);
    setMessage('');
    setPassword('');
  }

  return (
    <main className="page">
      <nav className="nav">
        <a className="brand" href="/"><span className="mark"><Stars size={20} /></span>TALA <i>AI</i></a>
        <small>YOUR INTELLIGENT WORKSPACE</small>
      </nav>
      <section className="layout">
        <div className="intro">
          <div className="eyebrow"><Sparkles size={14} /> MEET YOUR AI WORKSPACE</div>
          <h1>Ideas into action.<br /><span>Powered by Tala.</span></h1>
          <p>A space to build, explore, and bring your ideas to life with AI.</p>
          <div className="orb"><div className="orbital one" /><div className="orbital two" /><div className="core"><Stars size={42} /></div><b>✦</b></div>
          <small className="footnote">● BUILT FOR WHAT'S NEXT</small>
        </div>
        <div className="card">
          {user ? (
            <>
              <div className="cardhead">
                <span className="cardicon"><Sparkles size={19} /></span>
                <div><small>ACCOUNT CONNECTED</small><h2>Welcome to Tala AI</h2></div>
              </div>
              <p className="sub">You are signed in as <strong>{user.name || user.email}</strong>.</p>
              <div className="account-details">
                <label>Email address</label>
                <p>{user.email}</p>
              </div>
              {message && <p className="notice" role="status">{message}</p>}
              <button className="submit" type="button" onClick={logout} disabled={busy}>
                {busy ? <LoaderCircle className="spin" size={17} /> : <LogOut size={17} />}
                Sign out
              </button>
              <div className="divider">SECURE ACCESS</div>
              <p className="bottom">Your Tala AI account is active.</p>
            </>
          ) : (
            <>
              <div className="cardhead">
                <span className="cardicon"><Sparkles size={19} /></span>
                <div><small>{mode === 'login' ? 'WELCOME BACK' : 'GET STARTED'}</small><h2>{mode === 'login' ? 'Sign in to Tala AI' : 'Create your account'}</h2></div>
              </div>
              <p className="sub">{mode === 'login' ? 'Enter your details to continue to your workspace.' : 'Create an account to get started with Tala AI.'}</p>
              <form onSubmit={submit}>
                {mode === 'register' && (
                  <>
                    <label htmlFor="name">Full name</label>
                    <input id="name" type="text" placeholder="Your name" value={name} onChange={event => setName(event.target.value)} minLength={2} maxLength={80} autoComplete="name" required />
                    <div className="passlabel" />
                  </>
                )}
                <label htmlFor="email">Email address</label>
                <input id="email" type="email" placeholder="you@example.com" value={email} onChange={event => setEmail(event.target.value)} autoComplete="email" required />
                <div className="passlabel"><label htmlFor="password">Password</label></div>
                <div className="passbox">
                  <input id="password" type={show ? 'text' : 'password'} placeholder="At least 8 characters" value={password} onChange={event => setPassword(event.target.value)} minLength={8} maxLength={72} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} required />
                  <button type="button" className="eye" onClick={() => setShow(!show)} aria-label="Toggle password visibility">{show ? <EyeOff size={18} /> : <Eye size={18} />}</button>
                </div>
                {mode === 'login' && <label className="remember"><input type="checkbox" checked={remember} onChange={event => setRemember(event.target.checked)} /> Remember me</label>}
                <button className="submit" type="submit" disabled={busy}>
                  {busy ? <><LoaderCircle className="spin" size={17} /> Please wait...</> : <>{mode === 'login' ? 'Sign in' : 'Create account'} <ArrowRight size={17} /></>}
                </button>
                {message && <p className="notice" role="status">{message}</p>}
              </form>
              <div className="divider">SECURE ACCESS</div>
              <p className="bottom">
                {mode === 'login' ? 'New to Tala AI? ' : 'Already have an account? '}
                <button className="text-button" type="button" onClick={() => switchMode(mode === 'login' ? 'register' : 'login')}>
                  {mode === 'login' ? 'Create an account' : 'Sign in'}
                </button>
              </p>
            </>
          )}
        </div>
      </section>
      <footer><span>© 2026 Tala AI</span><span>Designed for curious minds ✦</span></footer>
    </main>
  );
}
