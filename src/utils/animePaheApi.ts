// AnimePahe API integration for real video streaming
const ANIMEPAHE_BASE = 'https://animepahe.com';

export interface AnimePaheEpisode {
  id: string;
  episode: number;
  title: string;
  snapshot: string;
  embedUrl: string;
}

// Generate AnimePahe embed URLs for episodes
export const getAnimePaheEmbeds = (animeSlug: string, episodes: number[]): AnimePaheEpisode[] => {
  return episodes.map(episodeNum => ({
    id: `${animeSlug}-ep-${episodeNum}`,
    episode: episodeNum,
    title: `Episode ${episodeNum}`,
    snapshot: `${ANIMEPAHE_BASE}/play/${animeSlug}/${episodeNum}/snapshot.jpg`,
    embedUrl: `${ANIMEPAHE_BASE}/play/${animeSlug}/${episodeNum}`
  }));
};

// Convert anime title to AnimePahe slug format
export const createAnimePaheSlug = (title: string): string => {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
};

// Get direct embed iframe for AnimePahe
export const getAnimePaheEmbedCode = (animeSlug: string, episode: number): string => {
  const embedUrl = `${ANIMEPAHE_BASE}/play/${animeSlug}/${episode}`;
  return `<iframe src="${embedUrl}" width="100%" height="100%" frameborder="0" allowfullscreen></iframe>`;
};

// Enhanced video sources with real AnimePahe embeds
export const generateRealVideoSources = (animeTitle: string, totalEpisodes: number) => {
  const slug = createAnimePaheSlug(animeTitle);
  
  return Array.from({ length: totalEpisodes }, (_, index) => {
    const episodeNumber = index + 1;
    return {
      episode: episodeNumber,
      title: `Episode ${episodeNumber}`,
      sources: [
        {
          url: `${ANIMEPAHE_BASE}/play/${slug}/${episodeNumber}`,
          isM3U8: false,
          quality: "1080p",
          provider: "AnimePahe"
        }
      ],
      embedUrl: `${ANIMEPAHE_BASE}/play/${slug}/${episodeNumber}`,
      thumbnail: `${ANIMEPAHE_BASE}/play/${slug}/${episodeNumber}/snapshot.jpg`
    };
  });
};