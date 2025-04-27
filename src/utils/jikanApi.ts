
const JIKAN_BASE_URL = 'https://api.jikan.moe/v4';

export interface JikanAnimeResponse {
  data: {
    mal_id: number;
    title: string;
    episodes: number;
    synopsis: string;
    year: number;
    score: number;
    images: {
      jpg: {
        image_url: string;
      };
    };
    genres: Array<{
      name: string;
    }>;
  };
}

export const searchAnime = async (query: string): Promise<JikanAnimeResponse> => {
  const response = await fetch(`${JIKAN_BASE_URL}/anime?q=${encodeURIComponent(query)}`);
  return response.json();
};

export const getAnimeById = async (id: number): Promise<JikanAnimeResponse> => {
  const response = await fetch(`${JIKAN_BASE_URL}/anime/${id}`);
  return response.json();
};
