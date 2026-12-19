import { useState, useEffect } from 'react';
import Auth from './components/Auth';
import Friends from './components/Friends';
import ArticleCard from './components/ArticleCard';

const API_URL = 'https://blog-backend-imw7.onrender.com';

export default function App() {
  const [user, setUser] = useState(null);
  const [articles, setArticles] = useState([]);
  const [friends, setFriends] = useState([]);

  // Formulaire nouvel article
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [visibility, setVisibility] = useState('public');

  const fetchData = async (currentUser) => {
    if (!currentUser) return;
    const [resArt, resFri] = await Promise.all([
      fetch(`${API_URL}/articles/${currentUser.id}`),
      fetch(`${API_URL}/friends/${currentUser.id}`)
    ]);
    setArticles(await resArt.json());
    setFriends(await resFri.json());
  };

  useEffect(() => {
    if (user) fetchData(user);
  }, [user]);

  const handleCreateArticle = async (e) => {
    e.preventDefault();
    await fetch(`${API_URL}/articles`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title,
        content,
        visibility,
        authorId: user.id,
        authorName: user.fullName,
      }),
    });
    setTitle('');
    setContent('');
    setVisibility('public');
    fetchData(user);
  };

  if (!user) {
    return <Auth onLogin={setUser} apiUrl={API_URL} />;
  }

  return (
    <div>
      <nav className="navbar navbar-dark bg-dark px-4 mb-4">
        <span className="navbar-brand">Mon Blog Personnel</span>
        <div className="text-white">
          <span className="me-3">Bienvenue, <strong>{user.fullName}</strong> (@{user.username})</span>
          <button className="btn btn-outline-light btn-sm" onClick={() => setUser(null)}>Déconnexion</button>
        </div>
      </nav>

      <div className="container">
        <div className="row">
          {/* Colonne de gauche : Création d'article + Amis */}
          <div className="col-md-4">
            <div className="card shadow-sm p-3 mb-4">
              <h5>Nouvel Article</h5>
              <form onSubmit={handleCreateArticle}>
                <input type="text" className="form-control mb-2" placeholder="Titre de l'article"
                  value={title} onChange={e => setTitle(e.target.value)} required />
                <textarea className="form-control mb-2" rows="3" placeholder="Contenu..."
                  value={content} onChange={e => setContent(e.target.value)} required />
                <select className="form-select mb-2" value={visibility} onChange={e => setVisibility(e.target.value)}>
                  <option value="public">Public (visible par mes amis)</option>
                  <option value="private">Privé (moi uniquement)</option>
                </select>
                <button type="submit" className="btn btn-primary w-100">Publier</button>
              </form>
            </div>

            <Friends user={user} friends={friends} onFriendAdded={() => fetchData(user)} apiUrl={API_URL} />
          </div>

          {/* Colonne de droite : Tableau de bord des articles */}
          <div className="col-md-8">
            <h4 className="mb-3">Tableau de Bord (Mes articles & amis)</h4>
            {articles.length === 0 ? (
              <p className="text-muted">Aucun article à afficher pour le moment.</p>
            ) : (
              articles.map(article => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  currentUser={user}
                  onRefresh={() => fetchData(user)}
                  apiUrl={API_URL}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
