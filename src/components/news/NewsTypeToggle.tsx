
import { Button } from '@/components/ui/button';
import { Newspaper, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NewsTypeToggleProps {
  newsType: 'latest' | 'upcoming';
  onNewsTypeChange: (type: 'latest' | 'upcoming') => void;
}

const NewsTypeToggle = ({ newsType, onNewsTypeChange }: NewsTypeToggleProps) => {
  return (
    <div className="flex gap-2">
      <Button
        variant="ghost"
        onClick={() => onNewsTypeChange('latest')}
        className={cn(
          "gap-2",
          newsType === 'latest' && "text-anime-primary"
        )}
      >
        <Newspaper className="h-4 w-4" />
        Latest News
      </Button>
      <Button
        variant="ghost"
        onClick={() => onNewsTypeChange('upcoming')}
        className={cn(
          "gap-2",
          newsType === 'upcoming' && "text-anime-primary"
        )}
      >
        <Calendar className="h-4 w-4" />
        Upcoming Releases
      </Button>
    </div>
  );
};

export default NewsTypeToggle;
