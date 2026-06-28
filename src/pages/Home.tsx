import { useEffect, useState } from 'react';
import { getTracks, likeTrack, repostTrack } from '../api';
import { useStore } from '../store';
import { Track } from '../types';

export function Home() {
  const [tracks, setTracks] = useState<Track[]>([]);
  const { setCurrentTrack, setQueue } = useStore();
  const load = () => getTracks().then(setTracks);
  useEffect(() => { load(); }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1 style={{ fontSize: 28 }}>EKBs'music</h1>
      <a href="/upload" style={{ color: '#4af' }}>+ Загрузить трек</a>
      {tracks.map(t => (
        <div key={t.id} style={{ background: '#1a1a1a', borderRadius: 12, padding: 15, margin: '10px 0', display: 'flex', alignItems: 'center', gap: 15 }}>
          <button onClick={() => { setQueue(tracks); setCurrentTrack(t); }} style={{ background: '#4af', border: 'none', borderRadius: '50%', width: 48, height: 48, fontSize: 20, cursor: 'pointer' }}>▶</button>
          <div style={{ flex: 1 }}><div style={{ fontWeight: 600 }}>{t.title}</div><div style={{ color: '#aaa' }}>{t.artist}</div></div>
          <button onClick={() => { likeTrack(t.id); load(); }} style={{ background: 'none', border: 'none', color: '#ff4d6a', fontSize: 18, cursor: 'pointer' }}>♥ {t.likes_count}</button>
          <button onClick={() => { repostTrack(t.id); load(); }} style={{ background: 'none', border: 'none', color: '#4af', fontSize: 18, cursor: 'pointer' }}>↻ {t.reposts_count}</button>
        </div>
      ))}
    </div>
  );
}