
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getAnimeNews } from '@/utils/jikanApi';
import NewsTypeToggle from './news/NewsTypeToggle';
import NewsCard from './news/NewsCard';
import NewsCardSkeleton from './news/NewsCardSkeleton';
import type { AnimeNews } from '@/types/news';

const NewsSection = () => {
  const [newsType, setNewsType] = useState<'latest' | 'upcoming'>('latest');
  
  const { data, isLoading, error } = useQuery({
    queryKey: ['animeNews', newsType],
    queryFn: async () => {
      const response = await getAnimeNews();
      return response.data;
    },
  });

  // Transform Jikan news data to match our AnimeNews type
  const transformedNews: AnimeNews[] = data ? data.slice(0, 3).map(item => ({
    id: item.mal_id.toString(),
    title: item.title,
    description: item.excerpt,
    imageUrl: item.images.jpg.image_url,
    publishDate: item.date,
    source: item.author_username,
    url: item.url
  })) : [];
  
  return (
    <section className="container mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold">Anime News & Updates</h2>
        <NewsTypeToggle newsType={newsType} onNewsTypeChange={setNewsType} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          // Show skeletons while loading
          Array(3).fill(0).map((_, index) => (
            <NewsCardSkeleton key={index} />
          ))
        ) : error ? (
          // Show error state
          <div className="col-span-3 text-center py-12">
            <p className="text-gray-400">Could not load news. Please try again later.</p>
          </div>
        ) : (
          // Show news items
          transformedNews.map((item) => (
            <NewsCard key={item.id} news={item} />
          ))
        )}
      </div>
    </section>
  );
};

export default NewsSection;
