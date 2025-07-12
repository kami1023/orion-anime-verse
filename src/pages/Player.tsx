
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
import { Card } from '@/components/ui/card';
import { toast } from '@/hooks/use-toast';
import { getAnimeById } from '@/utils/jikanApi';

const Player = () => {
  const { id, episodeNumber = "1" } = useParams<{ id: string, episodeNumber: string }>();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  
  const [currentEpisode, setCurrentEpisode] = useState(parseInt(episodeNumber));
  
  // Ensure id is a valid number
  const animeId = id ? parseInt(id) : 0;
  
  console.log("Player: Anime ID:", animeId, "Episode:", currentEpisode);
  
  // Fetch anime data from Jikan API
  const { data: animeData, isLoading, error } = useQuery({
    queryKey: ['anime', animeId],
    queryFn: async () => {
      if (!animeId) {
        console.error("Invalid anime ID:", animeId);
        return null;
      }
      
      try {
        console.log("Fetching anime data for player, ID:", animeId);
        const response = await getAnimeById(animeId);
        console.log("Player anime data response:", response);
        return response.data;
      } catch (error) {
        console.error("Error fetching anime data for player:", error);
        toast({
          title: "Error",
          description: "Failed to load anime data. Please try again later.",
          variant: "destructive",
        });
        throw error;
      }
    },
    enabled: !!animeId,
    retry: 1,
  });

  useEffect(() => {
    // Update the URL when episode changes without reloading the page
    if (id) {
      navigate(`/anime/${id}/watch/${currentEpisode}`, { replace: true });
    }
  }, [currentEpisode, id, navigate]);
  
  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow pt-16 container mx-auto px-4 py-8">
          <div className="flex items-center justify-center h-64">
            <p className="text-lg">Loading anime details...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !animeData) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-2xl mb-4">Anime not found or error occurred</h1>
        <p className="text-gray-400 mb-4">
          We couldn't find the anime with ID: {id}
        </p>
        <Button onClick={() => navigate("/")}>Go Home</Button>
      </div>
    );
  }

  // Generate AnimePahe embed URL
  const sourceUrl = `https://animepahe.com/play/${animeData?.title ? animeData.title.toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, '-') : 'anime'}/${currentEpisode}`;
  
  const handleNextEpisode = () => {
    if (currentEpisode < animeData.episodes) {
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
          
          <h1 className="text-2xl md:text-3xl font-bold mb-2">{animeData.title}</h1>
          <p className="text-gray-400">Episode {currentEpisode} of {animeData.episodes || '?'}</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <VideoPlayer 
              animeId={id || '1'}
              episodeNumber={currentEpisode}
              sourceUrl={sourceUrl}
              animeTitle={animeData.title}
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
            </div>
            
            <EpisodeSelector 
              totalEpisodes={animeData.episodes || 1}
              currentEpisode={currentEpisode}
              onSelectEpisode={handleSelectEpisode}
            />
          </div>
          
          <div>
            <Card className="bg-anime-dark-lighter border-anime-dark-border p-4">
              <div className="mb-4">
                <h3 className="text-lg font-medium mb-2">About This Episode</h3>
                <p className="text-gray-300">
                  {animeData.title} - Episode {currentEpisode}
                </p>
                {animeData.synopsis && (
                  <p className="text-sm text-gray-400 mt-2">{animeData.synopsis}</p>
                )}
              </div>
              
              <div className="bg-background/10 p-3 rounded-md text-sm border border-primary/20">
                <p className="text-primary mb-2">🎬 Real Streaming</p>
                <p className="text-foreground/80">
                  Now powered by AnimePahe embeds for real anime streaming!
                </p>
              </div>
            </Card>
            
            <div className="mt-6">
              <h3 className="text-lg font-medium mb-4">Up Next</h3>
              <div className="space-y-3">
                {Array.from({ length: 3 }, (_, i) => currentEpisode + i + 1)
                  .filter(ep => ep <= (animeData.episodes || 1))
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
