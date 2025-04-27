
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
  // Add a slight delay to avoid rate limiting
  await new Promise(resolve => setTimeout(resolve, 300));
  
  const response = await fetch(`${JIKAN_BASE_URL}/anime?q=${encodeURIComponent(query)}&page=${page}`);
  if (!response.ok) {
    console.error(`Failed to search anime: ${response.status} ${response.statusText}`);
    throw new Error(`Failed to search anime: ${response.status} ${response.statusText}`);
  }
  return response.json();
};

// Get anime details by ID
export const getAnimeById = async (id: number): Promise<JikanAnimeResponse> => {
  try {
    // Add a slight delay to avoid rate limiting
    await new Promise(resolve => setTimeout(resolve, 300));
    
    console.log(`Fetching anime with ID: ${id}`);
    
    const response = await fetch(`${JIKAN_BASE_URL}/anime/${id}`);
    if (!response.ok) {
      console.error(`Failed to get anime with ID ${id}: ${response.status} ${response.statusText}`);
      throw new Error(`Failed to get anime: ${response.status} ${response.statusText}`);
    }
    
    const data = await response.json();
    console.log(`Successfully fetched anime data for ID ${id}:`, data);
    return data;
  } catch (error) {
    console.error(`Error in getAnimeById for ID ${id}:`, error);
    throw error;
  }
};

// Get top anime
export const getTopAnime = async (page = 1, type?: string): Promise<JikanAnimeListResponse> => {
  // Add a slight delay to avoid rate limiting
  await new Promise(resolve => setTimeout(resolve, 300));
  
  let url = `${JIKAN_BASE_URL}/top/anime?page=${page}`;
  if (type) {
    url += `&type=${type}`;
  }
  const response = await fetch(url);
  if (!response.ok) {
    console.error(`Failed to get top anime: ${response.status} ${response.statusText}`);
    throw new Error(`Failed to get top anime: ${response.status} ${response.statusText}`);
  }
  return response.json();
};

// Get seasonal anime
export const getSeasonalAnime = async (
  year = new Date().getFullYear(),
  season = getCurrentSeason()
): Promise<JikanAnimeListResponse> => {
  // Add a slight delay to avoid rate limiting
  await new Promise(resolve => setTimeout(resolve, 300));
  
  const response = await fetch(`${JIKAN_BASE_URL}/seasons/${year}/${season}`);
  if (!response.ok) {
    console.error(`Failed to get seasonal anime: ${response.status} ${response.statusText}`);
    throw new Error(`Failed to get seasonal anime: ${response.status} ${response.statusText}`);
  }
  return response.json();
};

// Get schedule for current day/week
export const getAnimeSchedule = async (
  day?: string
): Promise<JikanScheduleResponse> => {
  // Add a slight delay to avoid rate limiting
  await new Promise(resolve => setTimeout(resolve, 300));
  
  let url = `${JIKAN_BASE_URL}/schedules`;
  if (day) {
    url += `?filter=${day.toLowerCase()}`;
  }
  const response = await fetch(url);
  if (!response.ok) {
    console.error(`Failed to get anime schedule: ${response.status} ${response.statusText}`);
    throw new Error(`Failed to get anime schedule: ${response.status} ${response.statusText}`);
  }
  return response.json();
};

// Get anime news
export const getAnimeNews = async (page = 1): Promise<JikanNewsResponse> => {
  // Add a slight delay to avoid rate limiting
  await new Promise(resolve => setTimeout(resolve, 300));
  
  const response = await fetch(`${JIKAN_BASE_URL}/anime/1/news?page=${page}`);
  if (!response.ok) {
    console.error(`Failed to get anime news: ${response.status} ${response.statusText}`);
    throw new Error(`Failed to get anime news: ${response.status} ${response.statusText}`);
  }
  return response.json();
};

// Get random anime
export const getRandomAnime = async (): Promise<JikanAnimeResponse> => {
  // Add a slight delay to avoid rate limiting
  await new Promise(resolve => setTimeout(resolve, 300));
  
  const response = await fetch(`${JIKAN_BASE_URL}/random/anime`);
  if (!response.ok) {
    console.error(`Failed to get random anime: ${response.status} ${response.statusText}`);
    throw new Error(`Failed to get random anime: ${response.status} ${response.statusText}`);
  }
  return response.json();
};

// Get anime recommendations
export const getAnimeRecommendations = async (id: number): Promise<any> => {
  try {
    // Add a slight delay to avoid rate limiting
    await new Promise(resolve => setTimeout(resolve, 300));
    
    console.log(`Fetching recommendations for anime ID: ${id}`);
    
    const response = await fetch(`${JIKAN_BASE_URL}/anime/${id}/recommendations`);
    if (!response.ok) {
      console.error(`Failed to get recommendations for anime with ID ${id}: ${response.status} ${response.statusText}`);
      return { data: [] };
    }
    
    const data = await response.json();
    console.log(`Successfully fetched recommendations for anime ID ${id}:`, data);
    return data;
  } catch (error) {
    console.error(`Error in getAnimeRecommendations for ID ${id}:`, error);
    return { data: [] };
  }
};

// Helper function to determine current season
function getCurrentSeason(): string {
  const month = new Date().getMonth();
  if (month >= 0 && month <= 2) return 'winter';
  if (month >= 3 && month <= 5) return 'spring';
  if (month >= 6 && month <= 8) return 'summer';
  return 'fall';
}
