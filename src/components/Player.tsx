import { useRef, useEffect } from 'react';
import { useStore } from '../store';
import { playTrack } from '../api';

export function Player() {
  const { currentTrack, isPlaying, togglePlay, playNext } = useStore();
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (!audioRef.current || !currentTrack) return;
    audioRef.current.src = currentTrack.file_url;
    audioRef.current.play();
    playTrack(currentTrack.id);
  }, [currentTrack]);

  useEffect(() => {
    if (!audioRef.current) return;
    isPlaying ? audioRef.current.play() : audioRef.current.pause();
  }, [isPlaying]);

  if (!currentTrack) return null;

  return (
    <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: '#111', padding: 12, display: 'flex', alignItems: 'center', gap: 15 }}>
      <audio ref={audioRef} onEnded={playNext} />
      <button onClick={togglePlay} style={{ background: '#4af', border: 'none', borderRadius: '50%', width: 44, height: 44, fontSize: 18, cursor: 'pointer' }}>{isPlaying ? '⏸' : '▶'}</button>
      <div><div style={{ fontWeight: 600 }}>{currentTrack.title}</div><div style={{ color: '#aaa', fontSize: 12 }}>{currentTrack.artist}</div></div>
    </div>
  );
}