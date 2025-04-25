
import { Card } from '@/components/ui/card';
import { AnimeNews } from '@/types/news';

interface NewsCardProps {
  news: AnimeNews;
}

const NewsCard = ({ news }: NewsCardProps) => {
  return (
    <a
      href={news.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block"
    >
      <Card className="p-4 hover:bg-anime-dark-lighter transition-colors">
        {news.imageUrl && (
          <img
            src={news.imageUrl}
            alt={news.title}
            className="w-full h-40 object-cover rounded-lg mb-4"
          />
        )}
        <h3 className="font-semibold mb-2 line-clamp-2">{news.title}</h3>
        <p className="text-sm text-gray-400 mb-2 line-clamp-2">
          {news.description}
        </p>
        <div className="flex justify-between items-center text-xs text-gray-500">
          <span>{news.source}</span>
          <span>{news.publishDate}</span>
        </div>
      </Card>
    </a>
  );
};

export default NewsCard;
