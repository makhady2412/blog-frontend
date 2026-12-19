import { useState } from 'react';

export default function Friends({ user, friends, onFriendAdded, apiUrl }) {
  const [searchUsername, setSearchUsername] = useState('');
  const [message, setMessage] = useState('');

  const handleAddFriend = async (e) => {
    e.preventDefault();
    setMessage('');
    const res = await fetch(`${apiUrl}/friends`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: user.id, friendUsername: searchUsername }),
    });
    const data = await res.json();
    setMessage(data.message);
    if (res.ok) {
      setSearchUsername('');
      onFriendAdded();
    }
  };

  return (
    <div className="card shadow-sm p-3 mb-4">
      <h5>Mes Amis ({friends.length})</h5>
      <form onSubmit={handleAddFriend} className="d-flex gap-2 my-2">
        <input type="text" className="form-control form-control-sm"
          placeholder="Nom d'utilisateur..." value={searchUsername}
          onChange={(e) => setSearchUsername(e.target.value)} required />
        <button type="submit" className="btn btn-success btn-sm">Ajouter</button>
      </form>
      {message && <small className="text-info d-block mb-2">{message}</small>}
      <ul className="list-group list-group-flush">
        {friends.map(f => (
          <li key={f.id} className="list-group-item px-0 py-1">
            👤 {f.fullName} <span className="text-muted">(@{f.username})</span>
          </li>
        ))}
        {friends.length === 0 && <li className="text-muted small">Aucun ami ajouté.</li>}
      </ul>
    </div>
  );
}
