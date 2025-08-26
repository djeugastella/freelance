import React, { useEffect, useState } from 'react';
import API, { setToken } from './api';
import Logo from './assets/logo.svg';

function useToken() {
  const [token, setTok] = useState(localStorage.getItem('token'));
  useEffect(() => setToken(token), [token]);
  return [token, (t)=>{ setTok(t); if (t) localStorage.setItem('token', t); else localStorage.removeItem('token'); }];
}

function Login({ onLogin }) {
  const [email, setEmail] = useState('demo@demo.com');
  const [password, setPassword] = useState('demo');
  const [name, setName] = useState('Demo User');
  const [mode, setMode] = useState('login');
  const submit = async (e) => {
    e.preventDefault();
    try {
      if (mode === 'register') {
        await API.post('/api/auth/register',{ name, email, password });
      }
      const { data } = await API.post('/api/auth/login',{ email, password });
      onLogin(data.token);
    } catch (e) { alert(e.response?.data?.error || e.message); }
  };
  return (
    <div className="container">
      <div className="card">
        <div className="flex items-center gap-3 mb-4"><img src={Logo} alt="logo" className="header-logo"/><h1 className="text-2xl font-bold">TonNom Freelance</h1></div>
        <form onSubmit={submit} className="space-y-3">
          {mode==='register' && <input className="input" placeholder="Votre nom" value={name} onChange={e=>setName(e.target.value)} />}
          <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input className="input" type="password" placeholder="Mot de passe" value={password} onChange={e=>setPassword(e.target.value)} />
          <button className="btn bg-blue-600 text-white">{mode==='login'?'Se connecter':'Créer un compte'}</button>
        </form>
        <button className="mt-3 underline" onClick={()=>setMode(mode==='login'?'register':'login')}>
          {mode==='login'?'Créer un compte':'J’ai déjà un compte'}
        </button>
      </div>
    </div>
  );
}

function Dashboard({ onLogout }) {
  const [me, setMe] = useState(null);
  const [stats, setStats] = useState(null);
  const [projects, setProjects] = useState([]);
  const [title, setTitle] = useState('Mon nouveau projet');
  const load = async () => {
    const [meRes, stRes, prRes] = await Promise.all([
      API.get('/api/me'), API.get('/api/stats'), API.get('/api/projects')
    ]);
    setMe(meRes.data); setStats(stRes.data); setProjects(prRes.data);
  };
  useEffect(()=>{ load(); }, []);
  const addProject = async () => {
    if (!title.trim()) return;
    await API.post('/api/projects', { title, status:'in_progress' });
    setTitle(''); load();
  };
  return (
    <div className="container space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3"><img src={Logo} alt="logo" className="header-logo"/><h2 className="text-xl">Bonjour {me?.name}</h2></div>
        <button className="btn bg-gray-200" onClick={onLogout}>Se déconnecter</button>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="card"><div className="text-sm opacity-70">Projets</div><div className="text-3xl">{stats?.projects ?? 0}</div></div>
        <div className="card"><div className="text-sm opacity-70">Factures</div><div className="text-3xl">{stats?.invoices ?? 0}</div></div>
        <div className="card"><div className="text-sm opacity-70">Revenus</div><div className="text-3xl">{stats?.revenue ?? 0} €</div></div>
      </div>
      <div className="card space-y-3">
        <h3 className="font-semibold">Projets</h3>
        <div className="flex gap-2">
          <input className="input" value={title} onChange={e=>setTitle(e.target.value)} placeholder="Titre du projet" />
          <button className="btn bg-blue-600 text-white" onClick={addProject}>Ajouter</button>
        </div>
        <ul className="list-disc pl-5">
          {projects.map(p => <li key={p._id}>{p.title} — <span className="opacity-70">{p.status}</span></li>)}
        </ul>
      </div>
    </div>
  );
}

export default function App() {
  const [token, setTok] = useToken();
  useEffect(()=>{ if (token) setToken(token); }, [token]);
  if (!token) return <Login onLogin={setTok} />;
  const logout = () => { setTok(''); setToken(null); };
  return <Dashboard onLogout={logout} />;
}
