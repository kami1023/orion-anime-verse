
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Bookmark, Star, Play } from "lucide-react";
import { getAnimeById, getAnimeRecommendations } from "@/utils/jikanApi";
import { useAuth } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const AnimeDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  
  // Fetch anime details from Jikan API
  const { data: animeData, isLoading, error } = useQuery({
    queryKey: ['animeDetails', id],
    queryFn: async () => {
      if (!id) return null;
      try {
        const response = await getAnimeById(parseInt(id));
        console.log("Anime data response:", response);
        return response.data;
      } catch (error) {
        console.error("Error fetching anime data:", error);
        throw error;
      }
    },
    enabled: !!id,
  });
  
  // Fetch recommended anime
  const { data: recommendations } = useQuery({
    queryKey: ['animeRecommendations', id],
    queryFn: async () => {
      if (!id) return null;
      try {
        const response = await getAnimeRecommendations(parseInt(id));
        return response.data?.slice(0, 3);
      } catch (error) {
        console.error("Error fetching recommendations:", error);
        return [];
      }
    },
    enabled: !!id,
  });
  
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
        <h1 className="text-2xl mb-4">Anime not found</h1>
        <p className="text-gray-400 mb-4">
          We couldn't find the anime with ID: {id}
        </p>
        <Button onClick={() => navigate("/")}>Go Home</Button>
      </div>
    );
  }
  
  const isInWatchlist = user?.watchlist.includes(id || '');
  const isInFavorites = user?.favorites.includes(id || '');
  
  // Extract genres from Jikan data
  const genres = animeData.genres.map(g => g.name);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-16">
        {/* Hero Section */}
        <div className="relative h-[70vh]">
          <div
            className="absolute inset-0 bg-cover bg-center blur-sm"
            style={{ backgroundImage: `url(${animeData.images.jpg.large_image_url || animeData.images.jpg.image_url})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-anime-dark via-anime-dark/80 to-anime-dark/40"></div>
          </div>
          
          <div className="container mx-auto px-4 h-full flex flex-col md:flex-row items-center justify-center md:justify-start relative z-10 pt-12">
            <div className="w-48 md:w-64 flex-shrink-0 mb-6 md:mb-0 md:mr-8">
              <img
                src={animeData.images.jpg.large_image_url || animeData.images.jpg.image_url}
                alt={animeData.title}
                className="w-full h-auto rounded-lg shadow-2xl animate-scale-in"
              />
            </div>
            
            <div className="text-center md:text-left max-w-2xl">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 animate-fade-in">{animeData.title}</h1>
              
              <div className="flex items-center justify-center md:justify-start space-x-4 mb-4 animate-fade-in" style={{ animationDelay: "0.2s" }}>
                <div className="flex items-center">
                  <Star className="h-5 w-5 text-yellow-400 mr-1" />
                  <span>{animeData.score.toFixed(1)}</span>
                </div>
                <div className="text-gray-400">|</div>
                <div>{animeData.year || 'Unknown'}</div>
                <div className="text-gray-400">|</div>
                <div>{animeData.episodes || 'Unknown'} episodes</div>
              </div>
              
              <div className="mb-6 animate-fade-in" style={{ animationDelay: "0.3s" }}>
                <p className="text-gray-300">{animeData.synopsis}</p>
              </div>
              
              <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-6 animate-fade-in" style={{ animationDelay: "0.4s" }}>
                {genres.map((genre, index) => (
                  <span key={index} className="bg-anime-dark-lighter px-3 py-1 rounded-full text-sm text-gray-300">
                    {genre}
                  </span>
                ))}
              </div>
              
              <div className="flex flex-wrap gap-4 justify-center md:justify-start animate-fade-in" style={{ animationDelay: "0.5s" }}>
                <Button 
                  className="bg-anime-primary hover:bg-anime-primary/90 gap-2"
                  onClick={() => navigate(`/anime/${id}/watch/1`)}
                >
                  <Play className="h-4 w-4" /> Watch Now
                </Button>
                {isAuthenticated && (
                  <Button variant="outline" className="border-anime-primary/70 text-white hover:bg-anime-primary/20 gap-2">
                    <Bookmark className="h-4 w-4" /> {isInWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
        
        {/* Details Section */}
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <h2 className="text-2xl font-bold mb-6">Synopsis</h2>
              <p className="text-gray-300 leading-relaxed mb-8">{animeData.synopsis}</p>
              
              <h2 className="text-2xl font-bold mb-6">Episodes</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {Array.from({ length: Math.min(6, animeData.episodes || 1) }, (_, i) => (
                  <div 
                    key={i} 
                    className="bg-anime-dark-lighter border border-anime-dark-border rounded-lg p-4 flex items-center cursor-pointer hover:bg-anime-dark-lighter/80 transition-colors"
                    onClick={() => navigate(`/anime/${id}/watch/${i + 1}`)}
                  >
                    <div className="w-16 h-12 bg-anime-dark rounded flex items-center justify-center mr-4">
                      <Play className="h-5 w-5 text-anime-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium">Episode {i + 1}</h4>
                      <p className="text-sm text-gray-400">Episode Title</p>
                    </div>
                  </div>
                ))}
              </div>
              {(animeData.episodes || 0) > 6 && (
                <div className="mt-4 text-center">
                  <Button 
                    variant="outline" 
                    className="border-anime-primary/70 text-white hover:bg-anime-primary/20"
                    onClick={() => navigate(`/anime/${id}/watch/1`)}
                  >
                    View All Episodes
                  </Button>
                </div>
              )}
            </div>
            
            <div>
              <h2 className="text-2xl font-bold mb-6">Information</h2>
              <div className="bg-anime-dark-lighter border border-anime-dark-border rounded-lg p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm text-gray-400">Title</h3>
                    <p>{animeData.title}</p>
                  </div>
                  {animeData.title_english && animeData.title_english !== animeData.title && (
                    <div>
                      <h3 className="text-sm text-gray-400">English Title</h3>
                      <p>{animeData.title_english}</p>
                    </div>
                  )}
                  <div>
                    <h3 className="text-sm text-gray-400">Episodes</h3>
                    <p>{animeData.episodes || 'Unknown'}</p>
                  </div>
                  <div>
                    <h3 className="text-sm text-gray-400">Release Year</h3>
                    <p>{animeData.year || 'Unknown'}</p>
                  </div>
                  <div>
                    <h3 className="text-sm text-gray-400">Rating</h3>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 mr-1" />
                      <span>{animeData.score.toFixed(1)} / 10</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm text-gray-400">Genres</h3>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {genres.map((genre, index) => (
                        <span key={index} className="bg-anime-dark px-2 py-1 rounded text-xs">
                          {genre}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Related Anime would go here */}
              <h2 className="text-2xl font-bold mb-6 mt-8">Related Anime</h2>
              <div className="space-y-4">
                {recommendations ? (
                  recommendations.map((rec: any) => (
                    <div 
                      key={rec.entry.mal_id} 
                      className="bg-anime-dark-lighter border border-anime-dark-border rounded-lg p-3 flex items-center cursor-pointer hover:bg-anime-dark-lighter/80 transition-colors"
                      onClick={() => navigate(`/anime/${rec.entry.mal_id}`)}
                    >
                      <img 
                        src={rec.entry.images.jpg.image_url} 
                        alt={rec.entry.title} 
                        className="w-16 h-20 object-cover rounded mr-3" 
                      />
                      <div>
                        <h4 className="font-medium line-clamp-1">{rec.entry.title}</h4>
                        <p className="text-sm text-gray-400">Recommendation</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="bg-anime-dark p-4 rounded-lg text-center">
                    <p className="text-gray-400">No recommendations available</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AnimeDetails;
