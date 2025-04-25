
import { Card } from '@/components/ui/card';

const NewsCardSkeleton = () => {
  return (
    <Card className="p-4 animate-pulse bg-anime-dark-lighter">
      <div className="h-40 bg-anime-dark rounded mb-4" />
      <div className="h-6 bg-anime-dark rounded w-3/4 mb-2" />
      <div className="h-4 bg-anime-dark rounded w-1/2" />
    </Card>
  );
};

export default NewsCardSkeleton;
