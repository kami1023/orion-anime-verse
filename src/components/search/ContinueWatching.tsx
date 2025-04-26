
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Play } from 'lucide-react';
import { animeData } from '@/data/animeData';

interface ContinueWatchingProps {
  onClose: () => void;
}

const ContinueWatching = ({ onClose }: ContinueWatchingProps) => {
  const navigate = useNavigate();
  
  // For now, we'll just show the first 3 anime as "continue watching"
  // Later this will be replaced with actual watch history from the database
  const recentAnime = animeData.slice(0, 3);

  return (
    <div className="py-4">
      <h2 className="text-sm font-medium text-gray-400 mb-3 px-2">Continue Watching</h2>
      <div className="space-y-2">
        {recentAnime.map((anime) => (
          <Button
            key={anime.id}
            variant="ghost"
            className="w-full justify-start bg-anime-dark hover:bg-anime-primary/10"
            onClick={() => {
              navigate(`/anime/${anime.id}/watch/1`);
              onClose();
            }}
          >
            <div className="flex items-center w-full">
              <div className="relative h-14 w-24 mr-3 rounded overflow-hidden">
                <img
                  src={anime.image}
                  alt={anime.title}
                  className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                  <Play className="h-6 w-6 text-white" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{anime.title}</p>
                <p className="text-xs text-gray-400">Episode 1</p>
              </div>
            </div>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default ContinueWatching;
