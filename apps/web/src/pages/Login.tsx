import { useState } from 'react';
import { api, ApiError } from '../api';

export function Login({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  return (
    <main className="login">
      <form
        className="card stack"
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          setErr(null);
          try {
            await api.post('/v1/auth/login', { email, password });
            onLogin();
          } catch (e) {
            setErr(e instanceof ApiError ? e.message : 'Não foi possível entrar.');
          } finally {
            setBusy(false);
          }
        }}
      >
        <div className="logo"><img className="mark" src="/logo-mark.png" alt="" width={40} height={40} />michi</div>
        <p className="mut">Sua trilha de japonês.</p>
        <label className="f">E-mail<input className="t" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        <label className="f">Senha<input className="t" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} /></label>
        {err && <p className="err" role="alert">{err}</p>}
        <button className="btn pri" disabled={busy}>Entrar</button>
      </form>
    </main>
  );
}
