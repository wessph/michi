import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import { api, setUnauthorizedHandler } from './api';
import { match, RouterProvider, useRouter } from './router';
import { Shell, usePalette } from './components/Shell';
import { Login } from './pages/Login';
import { Today } from './pages/Today';
import { Trail } from './pages/Trail';
import { Module } from './pages/Module';
import { Lesson } from './pages/Lesson';
import { Kana } from './pages/Kana';
import { Kanji } from './pages/Kanji';
import { Review } from './pages/Review';
import { Progress } from './pages/Progress';
import { Exam } from './pages/Exam';
import { Tutor } from './pages/Tutor';
import { Practice } from './pages/Practice';
import { Exams } from './pages/Exams';
import { JlptPractice } from './pages/JlptPractice';
import { Tools } from './pages/Tools';
import { Library } from './pages/Library';

function Routes() {
  const { path } = useRouter();
  let m;
  if ((m = match('/licao/:id', path))) return <Lesson id={m.id!} />;
  if ((m = match('/trilha/:modulo', path))) return <Module slug={m.modulo!} />;
  if ((m = match('/prova/:id', path))) return <Exam id={m.id!} />;
  switch (path) {
    case '/trilha': return <Trail />;
    case '/kana': return <Kana />;
    case '/kanji': return <Kanji />;
    case '/revisao': return <Review />;
    case '/progresso': return <Progress />;
    case '/tutor': return <Tutor />;
    case '/exercicios': return <Practice />;
    case '/provas': return <Exams />;
    case '/treino-jlpt': return <JlptPractice />;
    case '/pratica': return <Tools />;
    case '/biblioteca': return <Library />;
    default: return <Today />;
  }
}

function App() {
  const [pal, setPal] = usePalette();
  const [auth, setAuth] = useState<'unknown' | 'in' | 'out'>('unknown');
  useEffect(() => {
    setUnauthorizedHandler(() => setAuth('out'));
    api.get('/v1/me').then(() => setAuth('in')).catch(() => setAuth('out'));
  }, []);
  return (
    <div className={`app p-${pal}`}>
      {auth === 'out' ? <Login onLogin={() => setAuth('in')} /> : auth === 'in' ? (
        <Shell pal={pal} setPal={setPal} onLogout={() => setAuth('out')}><Routes /></Shell>
      ) : null}
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider><App /></RouterProvider>
  </StrictMode>,
);

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
}
