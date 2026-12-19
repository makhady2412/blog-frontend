import { useState } from 'react';

export default function Auth({ onLogin, apiUrl }) {
  const [isRegister, setIsRegister] = useState(false);
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const endpoint = isRegister ? '/register' : '/login';
    const body = isRegister ? { fullName, username, password } : { username, password };

    const res = await fetch(`${apiUrl}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json();

    if (!res.ok) {
      setError(data.message);
    } else {
      onLogin(data);
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '420px' }}>
      <div className="card shadow p-4">
        <h3 className="text-center mb-3">{isRegister ? 'Inscription' : 'Connexion'}</h3>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>
          {isRegister && (
            <div className="mb-3">
              <label className="form-label">Nom complet</label>
              <input type="text" className="form-control" required
                value={fullName} onChange={(e) => setFullName(e.target.value)} />
            </div>
          )}
          <div className="mb-3">
            <label className="form-label">Nom d'utilisateur</label>
            <input type="text" className="form-control" required
              value={username} onChange={(e) => setUsername(e.target.value)} />
          </div>
          <div className="mb-3">
            <label className="form-label">Mot de passe</label>
            <input type="password" className="form-control" required
              value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <button type="submit" className="btn btn-primary w-100">
            {isRegister ? "S'inscrire" : 'Se connecter'}
          </button>
        </form>
        <button className="btn btn-link mt-2 w-100" onClick={() => setIsRegister(!isRegister)}>
          {isRegister ? 'Déjà un compte ? Se connecter' : "Pas de compte ? S'inscrire"}
        </button>
      </div>
    </div>
  );
}
