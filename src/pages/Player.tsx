import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import VideoPlayer from '@/components/player/VideoPlayer';
import EpisodeSelector from '@/components/player/EpisodeSelector';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Bookmark, Star, Share, Play as PlayIcon } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { animeData } from '@/data/animeData';
import { Card } from '@/components/ui/card';
import { toast } from '@/hooks/use-toast';
import { getAnimeById } from '@/utils/jikanApi';

// Map of source domains to try (actual URLs hidden from users)
const sourceDomains = [
  "https://aniwatchtv.to/embed/",
  "https://ww5.gogoanime.co.cz/embed/",
  "https://animess.to/embed/",
  "https://animepoynt.com/embed/",
  "https://s3taku.one/watch/?play="
];

const Player = () => {
  const { id, episodeNumber = "1" } = useParams<{ id: string, episodeNumber: string }>();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  
  const [currentEpisode, setCurrentEpisode] = useState(parseInt(episodeNumber));
  const [currentSource, setCurrentSource] = useState(0);
  
  const anime = animeData.find(a => a.id === id);
  
  const { data: jikanData } = useQuery({
    queryKey: ['anime', anime?.title],
    queryFn: async () => {
      if (!anime?.title) return null;
      const response = await getAnimeById(parseInt(id || '1'));
      return response.data;
    },
    enabled: !!anime?.title,
  });

  useEffect(() => {
    // Update the URL when episode changes without reloading the page
    if (id) {
      navigate(`/anime/${id}/watch/${currentEpisode}`, { replace: true });
    }
  }, [currentEpisode, id, navigate]);
  
  if (!anime) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-2xl mb-4">Anime not found</h1>
        <Button onClick={() => navigate("/")}>Go Home</Button>
      </div>
    );
  }

  const sourceUrl = `${sourceDomains[currentSource]}${id}/${currentEpisode}`;
  
  const handleNextEpisode = () => {
    if (currentEpisode < anime.episodes) {
      setCurrentEpisode(currentEpisode + 1);
      toast({
        title: "Episode changed",
        description: `Now watching episode ${currentEpisode + 1}`,
      });
    }
  };
  
  const handlePreviousEpisode = () => {
    if (currentEpisode > 1) {
      setCurrentEpisode(currentEpisode - 1);
      toast({
        title: "Episode changed",
        description: `Now watching episode ${currentEpisode - 1}`,
      });
    }
  };
  
  const handleSelectEpisode = (episode: number) => {
    setCurrentEpisode(episode);
    toast({
      title: "Episode changed",
      description: `Now watching episode ${episode}`,
    });
  };
  
  const handleChangeSource = () => {
    const nextSource = (currentSource + 1) % sourceDomains.length;
    setCurrentSource(nextSource);
    toast({
      title: "Source changed",
      description: `Trying Source ${nextSource + 1}`,
      variant: "default",
    });
  };
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-16 container mx-auto px-4 py-8">
        <div className="mb-4">
          <Button 
            variant="ghost" 
            onClick={() => navigate(`/anime/${id}`)}
            className="mb-4 hover:bg-anime-primary/10"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Details
          </Button>
          
          <h1 className="text-2xl md:text-3xl font-bold mb-2">{anime.title}</h1>
          <p className="text-gray-400">Episode {currentEpisode} of {anime.episodes}</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <VideoPlayer 
              animeId={anime.id}
              episodeNumber={currentEpisode}
              sourceUrl={sourceUrl}
              onNextEpisode={handleNextEpisode}
              onPreviousEpisode={handlePreviousEpisode}
            />
            
            <div className="flex justify-between items-center mt-4 mb-6">
              <div className="flex gap-2">
                {isAuthenticated && (
                  <>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="bg-anime-dark-lighter border-anime-dark-border text-white hover:bg-anime-primary/20"
                    >
                      <Bookmark className="h-4 w-4 mr-2" /> Add to Watchlist
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="bg-anime-dark-lighter border-anime-dark-border text-white hover:bg-anime-primary/20"
                    >
                      <Star className="h-4 w-4 mr-2" /> Favorite
                    </Button>
                  </>
                )}
              </div>
              
              <Button 
                variant="outline" 
                size="sm"
                onClick={handleChangeSource}
                className="bg-anime-dark-lighter border-anime-dark-border text-white hover:bg-anime-primary/20"
              >
                Change Source
              </Button>
            </div>
            
            <EpisodeSelector 
              totalEpisodes={anime.episodes}
              currentEpisode={currentEpisode}
              onSelectEpisode={handleSelectEpisode}
            />
          </div>
          
          <div>
            <Card className="bg-anime-dark-lighter border-anime-dark-border p-4">
              <div className="mb-4">
                <h3 className="text-lg font-medium mb-2">About This Episode</h3>
                <p className="text-gray-300">
                  {jikanData?.title || anime.title} - Episode {currentEpisode}
                </p>
                {jikanData?.synopsis && (
                  <p className="text-sm text-gray-400 mt-2">{jikanData.synopsis}</p>
                )}
              </div>
              
              <div className="mb-4">
                <h3 className="text-sm text-gray-400">Current Source</h3>
                <p className="text-sm">Source {currentSource + 1}</p>
              </div>
              
              <div className="bg-anime-dark p-3 rounded-md text-sm">
                <p className="text-yellow-400 mb-2">⚠️ Note</p>
                <p className="text-gray-300">
                  External videos are embedded for educational purposes. Content availability depends on third-party sources.
                </p>
              </div>
            </Card>
            
            <div className="mt-6">
              <h3 className="text-lg font-medium mb-4">Up Next</h3>
              <div className="space-y-3">
                {Array.from({ length: 3 }, (_, i) => currentEpisode + i + 1)
                  .filter(ep => ep <= anime.episodes)
                  .map(ep => (
                    <Button 
                      key={ep}
                      variant="outline"
                      className="w-full justify-start bg-anime-dark-lighter border-anime-dark-border hover:bg-anime-primary/20"
                      onClick={() => setCurrentEpisode(ep)}
                    >
                      <PlayIcon className="h-4 w-4 mr-2 text-anime-primary" />
                      Episode {ep}
                    </Button>
                  ))
                }
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Player;
