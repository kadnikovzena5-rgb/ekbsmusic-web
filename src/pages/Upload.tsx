import { useState, useRef } from 'react';
import { uploadTrack } from '../api';

export function Upload() {
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [genre, setGenre] = useState('');
  const [status, setStatus] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const submit = async () => {
    const file = fileRef.current?.files?.[0];
    if (!file || !title) return setStatus('Выбери файл и название');
    const form = new FormData();
    form.append('file', file);
    form.append('title', title);
    form.append('artist', artist || 'Unknown');
    form.append('genre', genre);
    setStatus('Загружаю...');
    await uploadTrack(form);
    setStatus('Готово!');
  };

  const inp = { display: 'block', width: '100%', padding: 10, marginBottom: 10, borderRadius: 8, border: '1px solid #333', background: '#1a1a1a', color: '#fff' } as const;

  return (
    <div style={{ padding: 20, maxWidth: 500 }}>
      <h1>Загрузить трек</h1>
      <input ref={fileRef} type="file" accept="audio/*" style={{ marginBottom: 10 }} />
      <input placeholder="Название" value={title} onChange={e => setTitle(e.target.value)} style={inp} />
      <input placeholder="Исполнитель" value={artist} onChange={e => setArtist(e.target.value)} style={inp} />
      <input placeholder="Жанр" value={genre} onChange={e => setGenre(e.target.value)} style={inp} />
      <button onClick={submit} style={{ padding: 10, background: '#4af', border: 'none', borderRadius: 8, cursor: 'pointer' }}>Загрузить</button>
      <p>{status}</p>
      <a href="/">← Назад</a>
    </div>
  );
}