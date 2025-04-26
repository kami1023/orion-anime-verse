
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play } from 'lucide-react';

interface EpisodeSelectorProps {
  totalEpisodes: number;
  currentEpisode: number;
  onSelectEpisode: (episode: number) => void;
}

const EpisodeSelector = ({
  totalEpisodes,
  currentEpisode,
  onSelectEpisode
}: EpisodeSelectorProps) => {
  return (
    <Card className="bg-anime-dark-lighter border-anime-dark-border">
      <CardContent className="p-4">
        <h3 className="text-lg font-medium mb-4">Episodes</h3>
        <div className="grid grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-2">
          {Array.from({ length: totalEpisodes }, (_, i) => i + 1).map((ep) => (
            <Button
              key={ep}
              variant={ep === currentEpisode ? "default" : "outline"}
              className={ep === currentEpisode 
                ? "bg-anime-primary hover:bg-anime-primary/90" 
                : "bg-anime-dark border-anime-dark-border hover:bg-anime-primary/20"
              }
              onClick={() => onSelectEpisode(ep)}
            >
              {ep}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default EpisodeSelector;
