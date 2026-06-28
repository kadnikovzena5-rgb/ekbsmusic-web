export interface Track {
  id: string;
  title: string;
  artist: string;
  genre: string | null;
  tags: string[];
  file_url: string;
  cover_url: string | null;
  duration: number;
  plays: number;
  likes_count: number;
  reposts_count: number;
  created_at: string;
}
