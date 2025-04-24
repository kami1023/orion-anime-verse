export interface Anime {
  id: string;
  title: string;
  description: string;
  image: string;
  episodes: number;
  year: number;
  rating: number;
  genres: string[];
}

export interface User {
  id: string;
  username: string;
  avatar: string;
  backgroundImage?: string;
  email?: string;
  watchlist: string[];
  favorites: string[];
}
