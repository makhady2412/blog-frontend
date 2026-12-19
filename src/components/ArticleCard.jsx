import { useState } from 'react';

export default function ArticleCard({ article, currentUser, onRefresh, apiUrl }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(article.title);
  const [content, setContent] = useState(article.content);
  const [visibility, setVisibility] = useState(article.visibility);
  const [commentText, setCommentText] = useState('');

  const isAuthor = article.authorId === currentUser.id;

  const handleUpdate = async (e) => {
    e.preventDefault();
    await fetch(`${apiUrl}/articles/${article.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, content, visibility }),
    });
    setIsEditing(false);
    onRefresh();
  };

  const handleDelete = async () => {
    await fetch(`${apiUrl}/articles/${article.id}`, { method: 'DELETE' });
    onRefresh();
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    await fetch(`${apiUrl}/comments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        articleId: article.id,
        userId: currentUser.id,
        authorName: currentUser.fullName,
        text: commentText,
      }),
    });
    setCommentText('');
    onRefresh();
  };

  const handleDeleteComment = async (commentId) => {
    await fetch(`${apiUrl}/comments/${commentId}`, { method: 'DELETE' });
    onRefresh();
  };

  return (
    <div className="card shadow-sm mb-3">
      <div className="card-body">
        {isEditing ? (
          <form onSubmit={handleUpdate}>
            <input className="form-control mb-2" value={title} onChange={e => setTitle(e.target.value)} required />
            <textarea className="form-control mb-2" value={content} onChange={e => setContent(e.target.value)} required />
            <select className="form-select mb-2" value={visibility} onChange={e => setVisibility(e.target.value)}>
              <option value="public">Public</option>
              <option value="private">Privé</option>
            </select>
            <button type="submit" className="btn btn-primary btn-sm me-2">Enregistrer</button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setIsEditing(false)}>Annuler</button>
          </form>
        ) : (
          <>
            <div className="d-flex justify-content-between align-items-center">
              <h5 className="card-title mb-0">{article.title}</h5>
              <span className={`badge ${article.visibility === 'public' ? 'bg-success' : 'bg-secondary'}`}>
                {article.visibility === 'public' ? 'Public' : 'Privé'}
              </span>
            </div>
            <small className="text-muted">Par {article.authorName}</small>
            <p className="card-text mt-2">{article.content}</p>

            {isAuthor && (
              <div className="mb-3">
                <button className="btn btn-outline-primary btn-sm me-2" onClick={() => setIsEditing(true)}>Modifier</button>
                <button className="btn btn-outline-danger btn-sm" onClick={handleDelete}>Supprimer</button>
              </div>
            )}
          </>
        )}

        <hr />
        <h6>Commentaires ({article.comments?.length || 0})</h6>
        {article.comments?.map(c => (
          <div key={c.id} className="d-flex justify-content-between align-items-center bg-light p-2 rounded mb-1">
            <span><strong>{c.authorName} :</strong> {c.text}</span>
            {c.userId === currentUser.id && (
              <button className="btn btn-sm text-danger p-0" onClick={() => handleDeleteComment(c.id)}>✖</button>
            )}
          </div>
        ))}
        <form onSubmit={handleAddComment} className="d-flex gap-2 mt-2">
          <input type="text" className="form-control form-control-sm" placeholder="Écrire un commentaire..."
            value={commentText} onChange={e => setCommentText(e.target.value)} />
          <button type="submit" className="btn btn-outline-secondary btn-sm">Envoyer</button>
        </form>
      </div>
    </div>
  );
}
