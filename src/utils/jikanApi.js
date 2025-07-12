// src/services/jikanAPI.js - New file for Jikan API integration

import axios from 'axios';

const JIKAN_BASE_URL = 'https://api.jikan.moe/v4';

// Add delay between requests to avoid rate limiting
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const fetchAnimeFromJikan = async (page = 1, limit = 20) => {
  try {
    const response = await axios.get(`${JIKAN_BASE_URL}/anime`, {
      params: {
        page,
        limit,
        status: 'airing',
        order_by: 'popularity',
        sort: 'asc'
      }
    });
    
    // Wait to avoid rate limiting
    await delay(500);
    
    return response.data.data.map(anime => ({
      id: `jikan_${anime.mal_id}`,
      title: anime.title,
      image: anime.images.jpg.large_image_url || anime.images.jpg.image_url,
      cover: anime.images.jpg.large_image_url || anime.images.jpg.image_url,
      description: anime.synopsis,
      status: anime.status,
      releaseDate: anime.aired.from ? new Date(anime.aired.from).getFullYear().toString() : "Unknown",
      genres: anime.genres.map(genre => genre.name),
      rating: anime.score ? anime.score.toString() : "N/A",
      type: "jikan",
      episodes: anime.episodes || 0,
      duration: anime.duration || "Unknown"
    }));
  } catch (error) {
    console.error('Error fetching anime from Jikan:', error);
    return [];
  }
};

export const fetchAnimeDetailsFromJikan = async (malId) => {
  try {
    // Extract the actual MAL ID by removing the "jikan_" prefix
    const id = malId.startsWith('jikan_') ? malId.substring(6) : malId;
    
    const response = await axios.get(`${JIKAN_BASE_URL}/anime/${id}/full`);
    
    // Wait to avoid rate limiting
    await delay(500);
    
    const anime = response.data.data;
    
    return {
      id: `jikan_${anime.mal_id}`,
      title: anime.title,
      image: anime.images.jpg.large_image_url || anime.images.jpg.image_url,
      cover: anime.trailer?.images?.maximum_image_url || anime.images.jpg.large_image_url,
      description: anime.synopsis,
      status: anime.status,
      releaseDate: anime.aired.from ? new Date(anime.aired.from).getFullYear().toString() : "Unknown",
      genres: anime.genres.map(genre => genre.name),
      rating: anime.score ? anime.score.toString() : "N/A",
      type: "jikan",
      episodes: anime.episodes || 0,
      duration: anime.duration || "Unknown",
      popularity: anime.popularity,
      studios: anime.studios?.map(studio => studio.name) || [],
      trailer: anime.trailer?.url || null,
      // We'll need to generate or map video sources since Jikan doesn't provide them
      videoSources: generateVideoSourcesForJikan(anime)
    };
  } catch (error) {
    console.error('Error fetching anime details from Jikan:', error);
    return null;
  }
};

// This function generates mock video sources based on the anime's episodes
// In a real app, you would map this to your actual video provider
function generateVideoSourcesForJikan(anime) {
  const episodeCount = anime.episodes || 13; // Default to 13 if unknown
  
  return Array.from({ length: episodeCount }, (_, index) => {
    const episodeNumber = index + 1;
    return {
      episode: episodeNumber,
      title: `Episode ${episodeNumber}`,
      // Here you would replace with actual video sources
      // For now, we'll use a fallback pattern that could be replaced later
      sources: [
        {
          url: `https://example.com/anime/${anime.mal_id}/episode-${episodeNumber}.mp4`,
          isM3U8: false,
          quality: "1080p"
        }
      ]
    };
  });
}

export const searchAnimeFromJikan = async (query, page = 1, limit = 20) => {
  try {
    const response = await axios.get(`${JIKAN_BASE_URL}/anime`, {
      params: {
        q: query,
        page,
        limit,
        order_by: 'popularity'
      }
    });
    
    // Wait to avoid rate limiting
    await delay(500);
    
    return response.data.data.map(anime => ({
      id: `jikan_${anime.mal_id}`,
      title: anime.title,
      image: anime.images.jpg.large_image_url || anime.images.jpg.image_url,
      description: anime.synopsis,
      status: anime.status,
      releaseDate: anime.aired.from ? new Date(anime.aired.from).getFullYear().toString() : "Unknown",
      genres: anime.genres.map(genre => genre.name),
      rating: anime.score ? anime.score.toString() : "N/A",
      type: "jikan"
    }));
  } catch (error) {
    console.error('Error searching anime from Jikan:', error);
    return [];
  }
};

export const fetchJikanAnimeEpisodes = async (malId) => {
  try {
    // Extract the actual MAL ID by removing the "jikan_" prefix
    const id = malId.startsWith('jikan_') ? malId.substring(6) : malId;
    
    const response = await axios.get(`${JIKAN_BASE_URL}/anime/${id}/episodes`);
    
    // Wait to avoid rate limiting
    await delay(500);
    
    return response.data.data.map((episode, index) => ({
      id: `jikan_${id}_ep_${episode.mal_id || index + 1}`,
      number: episode.mal_id || index + 1,
      title: episode.title || `Episode ${index + 1}`,
      image: "", // Jikan doesn't provide episode thumbnails
      // Here you would replace with actual video sources
      sources: [
        {
          url: `https://example.com/anime/${id}/episode-${episode.mal_id || index + 1}.mp4`,
          isM3U8: false,
          quality: "1080p"
        }
      ]
    }));
  } catch (error) {
    console.error('Error fetching episodes from Jikan:', error);
    return [];
  }
};

// Fetch anime news from Jikan API
export const getAnimeNews = async (page = 1) => {
  try {
    const response = await axios.get(`${JIKAN_BASE_URL}/news`, {
      params: {
        page
      }
    });
    
    await delay(500);
    
    return response.data.data.map(news => ({
      id: news.mal_id,
      title: news.title,
      excerpt: news.excerpt,
      image: news.images?.jpg?.image_url || "",
      url: news.url,
      date: news.date,
      author: news.author_username || "Unknown"
    }));
  } catch (error) {
    console.error('Error fetching anime news:', error);
    return [];
  }
};
