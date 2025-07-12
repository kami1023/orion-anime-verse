// Multiple anime source API integration
import { searchAnimeFromJikan, fetchAnimeFromJikan, fetchAnimeDetailsFromJikan } from './jikanApi.js';

export interface AnimeSource {
  id: string;
  title: string;
  image: string;
  cover?: string;
  description: string;
  status: string;
  releaseDate: string;
  genres: string[];
  rating: string;
  type: string;
  episodes?: number;
  duration?: string;
}

// Main search function that combines multiple sources
export const searchAnime = async (query: string, page = 1): Promise<AnimeSource[]> => {
  try {
    // For now, we'll use Jikan as the primary source
    // You can add more sources here like MyAnimeList, AniList, etc.
    const jikanResults = await searchAnimeFromJikan(query, page);
    
    // Future: Add more sources
    // const anilistResults = await searchAnimeFromAniList(query, page);
    // const malResults = await searchAnimeFromMAL(query, page);
    
    // Combine and deduplicate results
    const allResults = [...jikanResults];
    
    // Sort by rating/popularity
    return allResults.sort((a, b) => {
      const ratingA = parseFloat(a.rating) || 0;
      const ratingB = parseFloat(b.rating) || 0;
      return ratingB - ratingA;
    });
  } catch (error) {
    console.error('Error searching anime:', error);
    return [];
  }
};

// Get popular/trending anime
export const getTrendingAnime = async (page = 1): Promise<AnimeSource[]> => {
  try {
    return await fetchAnimeFromJikan(page);
  } catch (error) {
    console.error('Error fetching trending anime:', error);
    return [];
  }
};

// Get anime details from any source
export const getAnimeDetails = async (id: string): Promise<AnimeSource | null> => {
  try {
    // Check which source the ID belongs to and fetch accordingly
    if (id.startsWith('jikan_')) {
      return await fetchAnimeDetailsFromJikan(id);
    }
    
    // Future: Add more source checks
    // if (id.startsWith('anilist_')) {
    //   return await fetchAnimeDetailsFromAniList(id);
    // }
    
    return null;
  } catch (error) {
    console.error('Error fetching anime details:', error);
    return null;
  }
};

// Available streaming sources from the awesome-anime-sources list
export const STREAMING_SOURCES = [
  { name: '9anime', url: 'https://www2.9anime.to/', status: 'active' },
  { name: 'AnimePahe', url: 'https://animepahe.com/', status: 'active' },
  { name: 'AniWatch', url: 'https://aniwatch.to/', status: 'active' },
  { name: 'Crunchyroll', url: 'https://www.crunchyroll.com/', status: 'official' },
  { name: 'AnimeFLV', url: 'https://animeflv.net/', status: 'active' },
  { name: 'AnimeDao', url: 'https://animedao.to/', status: 'active' }
];

// Mock function to get streaming links (in real app, you'd integrate with actual APIs)
export const getStreamingLinks = async (animeId: string, episode: number) => {
  // This is a mock implementation
  // In a real app, you would integrate with streaming APIs or scrapers
  return STREAMING_SOURCES.map(source => ({
    source: source.name,
    url: `${source.url}/watch/${animeId}/episode-${episode}`,
    quality: '1080p',
    isOfficial: source.status === 'official'
  }));
};