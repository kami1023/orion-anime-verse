import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { AnimeNews } from '@/types/news';
import NewsTypeToggle from './news/NewsTypeToggle';
import NewsCard from './news/NewsCard';
import NewsCardSkeleton from './news/NewsCardSkeleton';

const fetchAnimeNews = async (): Promise<AnimeNews[]> => {
  // We're using the Jikan API which is free and legitimate
  const response = await fetch('https://api.jikan.moe/v4/anime/news');
  const data = await response.json();
  
  return data.data.map((item: any) => ({
    id: item.mal_id,
    title: item.title,
    description: item.excerpt,
    imageUrl: item.images?.jpg?.image_url,
    publishDate: new Date(item.date).toLocaleDateString(),
    source: 'MyAnimeList',
    url: item.url
  }));
};

const NewsSection = () => {
  const [newsType, setNewsType] = useState<'latest' | 'upcoming'>('latest');
  
  const { data: news, isLoading, error } = useQuery({
    queryKey: ['anime-news', newsType],
    queryFn: fetchAnimeNews,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  if (error) {
    console.error('Error fetching news:', error);
    return null;
  }

  return (
    <section className="container mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold">Anime News & Updates</h2>
        <NewsTypeToggle newsType={newsType} onNewsTypeChange={setNewsType} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading
          ? Array(3).fill(0).map((_, i) => <NewsCardSkeleton key={i} />)
          : news?.map((item) => <NewsCard key={item.id} news={item} />)
        }
      </div>
    </section>
  );
};

export default NewsSection;
