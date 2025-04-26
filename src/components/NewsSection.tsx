
import { useState } from 'react';
import { AnimeNews } from '@/types/news';
import NewsTypeToggle from './news/NewsTypeToggle';
import NewsCard from './news/NewsCard';
import NewsCardSkeleton from './news/NewsCardSkeleton';

const placeholderNews: AnimeNews[] = [
  {
    id: "1",
    title: "Attack on Titan Final Season Part 3 Announcement",
    description: "The epic conclusion to the groundbreaking series is approaching. Get ready for the most intense episodes yet!",
    imageUrl: "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?q=80&w=1171&auto=format&fit=crop",
    publishDate: "2025-04-20",
    source: "AnimeNews",
    url: "#"
  },
  {
    id: "2",
    title: "One Piece Reaches Episode 1500",
    description: "The longest-running anime series achieves another milestone with its 1500th episode.",
    imageUrl: "https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=1170&auto=format&fit=crop",
    publishDate: "2025-04-18",
    source: "AnimeDaily",
    url: "#"
  },
  {
    id: "3",
    title: "New Studio Ghibli Film Announced",
    description: "The legendary animation studio reveals their next magical project, set to release next year.",
    imageUrl: "https://images.unsplash.com/photo-1615653051904-57cf8ce859e2?q=80&w=1170&auto=format&fit=crop",
    publishDate: "2025-04-15",
    source: "AnimeInsider",
    url: "#"
  }
];

const NewsSection = () => {
  const [newsType, setNewsType] = useState<'latest' | 'upcoming'>('latest');
  
  return (
    <section className="container mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold">Anime News & Updates</h2>
        <NewsTypeToggle newsType={newsType} onNewsTypeChange={setNewsType} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {placeholderNews.map((item) => (
          <NewsCard key={item.id} news={item} />
        ))}
      </div>
    </section>
  );
};

export default NewsSection;
