
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ChevronLeft, ChevronRight, SkipBack, SkipForward, Maximize, Volume2 } from 'lucide-react';
import { createAnimePaheSlug } from '@/utils/animePaheApi';

interface VideoPlayerProps {
  animeId: string;
  episodeNumber: number;
  sourceUrl: string;
  animeTitle?: string;
  onNextEpisode?: () => void;
  onPreviousEpisode?: () => void;
}

const VideoPlayer = ({
  animeId,
  episodeNumber,
  sourceUrl,
  animeTitle,
  onNextEpisode,
  onPreviousEpisode
}: VideoPlayerProps) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [loadingError, setLoadingError] = useState(false);

  // Generate AnimePahe embed URL
  const getAnimePaheUrl = () => {
    if (animeTitle) {
      const slug = createAnimePaheSlug(animeTitle);
      return `https://animepahe.com/play/${slug}/${episodeNumber}`;
    }
    return sourceUrl;
  };

  const handleFullscreen = () => {
    const playerContainer = document.getElementById('player-container');
    if (!playerContainer) return;

    if (!document.fullscreenElement) {
      playerContainer.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const handleIframeError = () => {
    setLoadingError(true);
  };

  return (
    <div className="w-full">
      <Card className="overflow-hidden bg-anime-dark border-anime-dark-border">
        <div id="player-container" className="relative w-full">
          {loadingError ? (
            <div className="w-full aspect-video flex items-center justify-center bg-anime-dark">
              <div className="text-center p-4">
                <p className="text-red-400 mb-2">Video source failed to load or was blocked</p>
                <p className="text-gray-400 text-sm">Please try another source using the "Change Source" button below</p>
              </div>
            </div>
          ) : (
            <iframe
              src={getAnimePaheUrl()}
              className="w-full aspect-video"
              allowFullScreen
              sandbox="allow-scripts allow-same-origin allow-forms"
              title={`${animeTitle || 'Anime'} - Episode ${episodeNumber}`}
              onError={handleIframeError}
            ></iframe>
          )}
          
          {/* Player Controls */}
          <div className="p-4 bg-anime-dark-lighter flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={onPreviousEpisode}
                disabled={episodeNumber <= 1}
                className="bg-anime-dark-lighter border-anime-dark-border text-white hover:bg-anime-primary/20"
              >
                <ChevronLeft className="h-4 w-4 mr-1" /> Previous
              </Button>
              
              <Button 
                variant="outline" 
                size="sm"
                onClick={onNextEpisode}
                className="bg-anime-dark-lighter border-anime-dark-border text-white hover:bg-anime-primary/20"
              >
                Next <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
            
            <div className="text-sm font-medium text-center flex-grow md:flex-grow-0">
              Episode {episodeNumber}
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleFullscreen}
                className="hover:bg-anime-primary/20"
              >
                <Maximize className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default VideoPlayer;
