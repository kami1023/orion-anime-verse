
const JIKAN_BASE_URL = 'https://api.jikan.moe/v4';

// Common interfaces
export interface JikanPagination {
  last_visible_page: number;
  has_next_page: boolean;
  items: {
    count: number;
    total: number;
    per_page: number;
  };
}

export interface JikanImage {
  jpg: {
    image_url: string;
    small_image_url?: string;
    large_image_url?: string;
  };
  webp?: {
    image_url: string;
    small_image_url?: string;
    large_image_url?: string;
  };
}

export interface JikanAnimeBase {
  mal_id: number;
  url: string;
  title: string;
  title_english?: string;
  title_japanese?: string;
  episodes: number;
  status: string;
  synopsis: string;
  year: number | null;
  score: number;
  scored_by?: number;
  rank?: number;
  popularity?: number;
  members?: number;
  favorites?: number;
  images: JikanImage;
  genres: Array<{
    mal_id: number;
    name: string;
  }>;
}

export interface JikanAnimeResponse {
  data: JikanAnimeBase;
}

export interface JikanAnimeListResponse {
  pagination: JikanPagination;
  data: JikanAnimeBase[];
}

export interface JikanScheduleResponse {
  pagination: JikanPagination;
  data: JikanAnimeBase[];
}

export interface JikanNewsItem {
  mal_id: number;
  url: string;
  title: string;
  date: string;
  author_username: string;
  author_url: string;
  forum_url: string;
  images: {
    jpg: {
      image_url: string;
    };
  };
  comments: number;
  excerpt: string;
}

export interface JikanNewsResponse {
  pagination: JikanPagination;
  data: JikanNewsItem[];
}

// Search anime by name
export const searchAnime = async (query: string, page = 1): Promise<JikanAnimeListResponse> => {
  const response = await fetch(`${JIKAN_BASE_URL}/anime?q=${encodeURIComponent(query)}&page=${page}`);
  if (!response.ok) {
    throw new Error(`Failed to search anime: ${response.status} ${response.statusText}`);
  }
  return response.json();
};

// Get anime details by ID
export const getAnimeById = async (id: number): Promise<JikanAnimeResponse> => {
  const response = await fetch(`${JIKAN_BASE_URL}/anime/${id}`);
  if (!response.ok) {
    console.error(`Failed to get anime with ID ${id}: ${response.status} ${response.statusText}`);
    throw new Error(`Failed to get anime: ${response.status} ${response.statusText}`);
  }
  return response.json();
};

// Get top anime
export const getTopAnime = async (page = 1, type?: string): Promise<JikanAnimeListResponse> => {
  let url = `${JIKAN_BASE_URL}/top/anime?page=${page}`;
  if (type) {
    url += `&type=${type}`;
  }
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to get top anime: ${response.status} ${response.statusText}`);
  }
  return response.json();
};

// Get seasonal anime
export const getSeasonalAnime = async (
  year = new Date().getFullYear(),
  season = getCurrentSeason()
): Promise<JikanAnimeListResponse> => {
  const response = await fetch(`${JIKAN_BASE_URL}/seasons/${year}/${season}`);
  if (!response.ok) {
    throw new Error(`Failed to get seasonal anime: ${response.status} ${response.statusText}`);
  }
  return response.json();
};

// Get schedule for current day/week
export const getAnimeSchedule = async (
  day?: string
): Promise<JikanScheduleResponse> => {
  let url = `${JIKAN_BASE_URL}/schedules`;
  if (day) {
    url += `?filter=${day.toLowerCase()}`;
  }
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to get anime schedule: ${response.status} ${response.statusText}`);
  }
  return response.json();
};

// Get anime news
export const getAnimeNews = async (page = 1): Promise<JikanNewsResponse> => {
  const response = await fetch(`${JIKAN_BASE_URL}/anime/1/news?page=${page}`);
  if (!response.ok) {
    throw new Error(`Failed to get anime news: ${response.status} ${response.statusText}`);
  }
  return response.json();
};

// Get random anime
export const getRandomAnime = async (): Promise<JikanAnimeResponse> => {
  const response = await fetch(`${JIKAN_BASE_URL}/random/anime`);
  if (!response.ok) {
    throw new Error(`Failed to get random anime: ${response.status} ${response.statusText}`);
  }
  return response.json();
};

// Get anime recommendations
export const getAnimeRecommendations = async (id: number): Promise<any> => {
  const response = await fetch(`${JIKAN_BASE_URL}/anime/${id}/recommendations`);
  if (!response.ok) {
    console.error(`Failed to get recommendations for anime with ID ${id}: ${response.status} ${response.statusText}`);
    return { data: [] };
  }
  return response.json();
};

// Helper function to determine current season
function getCurrentSeason(): string {
  const month = new Date().getMonth();
  if (month >= 0 && month <= 2) return 'winter';
  if (month >= 3 && month <= 5) return 'spring';
  if (month >= 6 && month <= 8) return 'summer';
  return 'fall';
}
