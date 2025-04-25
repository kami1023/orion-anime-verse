
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { AnimeNews } from '@/types/news';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { newspaper, calendar } from 'lucide-react';
import { cn } from '@/lib/utils';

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
        <div className="flex gap-2">
          <Button
            variant="ghost"
            onClick={() => setNewsType('latest')}
            className={cn(
              "gap-2",
              newsType === 'latest' && "text-anime-primary"
            )}
          >
            <newspaper className="h-4 w-4" />
            Latest News
          </Button>
          <Button
            variant="ghost"
            onClick={() => setNewsType('upcoming')}
            className={cn(
              "gap-2",
              newsType === 'upcoming' && "text-anime-primary"
            )}
          >
            <calendar className="h-4 w-4" />
            Upcoming Releases
          </Button>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="p-4 animate-pulse bg-anime-dark-lighter">
              <div className="h-40 bg-anime-dark rounded mb-4" />
              <div className="h-6 bg-anime-dark rounded w-3/4 mb-2" />
              <div className="h-4 bg-anime-dark rounded w-1/2" />
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {news?.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <Card className="p-4 hover:bg-anime-dark-lighter transition-colors">
                {item.imageUrl && (
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-40 object-cover rounded-lg mb-4"
                  />
                )}
                <h3 className="font-semibold mb-2 line-clamp-2">{item.title}</h3>
                <p className="text-sm text-gray-400 mb-2 line-clamp-2">
                  {item.description}
                </p>
                <div className="flex justify-between items-center text-xs text-gray-500">
                  <span>{item.source}</span>
                  <span>{item.publishDate}</span>
                </div>
              </Card>
            </a>
          ))}
        </div>
      )}
    </section>
  );
};

export default NewsSection;
