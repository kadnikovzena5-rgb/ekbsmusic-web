const API_URL = 'https://ekbsmusic-api.onrender.com';

export async function getTracks(): Promise<any[]> {
  const res = await fetch(`${API_URL}/tracks`);
  return res.json();
}

export async function uploadTrack(formData: FormData): Promise<any> {
  const res = await fetch(`${API_URL}/upload`, { method: 'POST', body: formData });
  return res.json();
}

export async function likeTrack(trackId: string): Promise<any> {
  const res = await fetch(`${API_URL}/tracks/${trackId}/like`, { method: 'POST' });
  return res.json();
}

export async function repostTrack(trackId: string): Promise<any> {
  const res = await fetch(`${API_URL}/tracks/${trackId}/repost`, { method: 'POST' });
  return res.json();
}

export async function playTrack(trackId: string): Promise<any> {
  const res = await fetch(`${API_URL}/tracks/${trackId}/play`, { method: 'POST' });
  return res.json();
}