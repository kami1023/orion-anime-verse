
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { getTopAnime, getSeasonalAnime, searchAnime } from "@/utils/jikanApi";
import HeroSection from "@/components/HeroSection";
import AnimeCard from "@/components/AnimeCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NewsSection from "@/components/NewsSection";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Anime } from "@/types/anime";

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  
  // Transform Jikan anime data to match our Anime type
  const transformJikanData = (data: any[]): Anime[] => {
    return data.map(anime => ({
      id: anime.mal_id.toString(),
      title: anime.title,
      description: anime.synopsis || "No description available",
      image: anime.images.jpg.image_url,
      episodes: anime.episodes || 0,
      year: anime.year || new Date().getFullYear(),
      rating: anime.score || 0,
      genres: anime.genres.map((genre: any) => genre.name)
    }));
  };

  // Fetch top rated anime
  const { data: topAnimeData, isLoading: topAnimeLoading } = useQuery({
    queryKey: ['topAnime'],
    queryFn: async () => {
      const response = await getTopAnime();
      return transformJikanData(response.data.slice(0, 4));
    }
  });

  // Fetch seasonal anime
  const { data: seasonalAnimeData, isLoading: seasonalAnimeLoading } = useQuery({
    queryKey: ['seasonalAnime'],
    queryFn: async () => {
      const response = await getSeasonalAnime();
      return transformJikanData(response.data.slice(0, 8));
    }
  });

  // Fetch search results when query changes
  const { data: searchResults, isLoading: searchLoading } = useQuery({
    queryKey: ['searchAnime', searchQuery],
    queryFn: async () => {
      if (!searchQuery.trim()) return [];
      const response = await searchAnime(searchQuery);
      return transformJikanData(response.data);
    },
    enabled: searchQuery.trim().length > 0
  });

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  // Get a random genre from the available anime for the featured section
  const getRandomGenre = () => {
    const allGenres = seasonalAnimeData ? [...new Set(seasonalAnimeData.flatMap(anime => anime.genres))] : [];
    return allGenres[Math.floor(Math.random() * allGenres.length)] || "Action";
  };

  const randomGenre = getRandomGenre();
  
  // Filter anime by the random genre
  const genreAnime = seasonalAnimeData ? 
    seasonalAnimeData.filter(anime => anime.genres.includes(randomGenre)).slice(0, 4) : 
    [];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-16">
        <HeroSection onSearch={handleSearch} />
        
        {searchQuery ? (
          // Search Results Section
          <section className="container mx-auto px-4 py-12">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold">
                Search Results: {searchResults?.length || 0}
              </h2>
            </div>
            
            {searchLoading ? (
              <div className="flex justify-center py-12">
                <p>Loading search results...</p>
              </div>
            ) : searchResults && searchResults.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {searchResults.map(anime => (
                  <AnimeCard key={anime.id} anime={anime} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-lg text-gray-400">No anime found matching "{searchQuery}"</p>
              </div>
            )}
          </section>
        ) : (
          // Homepage Content
          <>
            <NewsSection />
            
            {/* Top Rated Section */}
            <section className="container mx-auto px-4 py-12">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-gradient">Top Rated Anime</h2>
                <Link to="/trending">
                  <Button variant="ghost" className="text-primary hover:bg-primary/10 group glow-effect">
                    View All
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              </div>
              
              {topAnimeLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                  {Array(4).fill(0).map((_, i) => (
                    <div key={i} className="bg-card rounded-xl h-64 animate-pulse glow-effect"></div>
                  ))}
                </div>
              ) : topAnimeData && (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                  {topAnimeData.map(anime => (
                    <AnimeCard key={anime.id} anime={anime} />
                  ))}
                </div>
              )}
            </section>
            
            {/* Newest Releases Section */}
            <section className="bg-muted/30 py-12 relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5"></div>
              <div className="container mx-auto px-4 relative z-10">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-2xl font-bold text-gradient">Latest Season Anime</h2>
                  <Button variant="ghost" className="text-primary hover:bg-primary/10 group glow-effect">
                    View All
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </div>
                
                {seasonalAnimeLoading ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {Array(8).fill(0).map((_, i) => (
                      <div key={i} className="bg-card rounded-xl h-64 animate-pulse glow-effect"></div>
                    ))}
                  </div>
                ) : seasonalAnimeData && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {seasonalAnimeData.map(anime => (
                      <AnimeCard key={anime.id} anime={anime} />
                    ))}
                  </div>
                )}
              </div>
            </section>
            
            {/* Featured Genre Section */}
            <section className="container mx-auto px-4 py-12">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold">
                  <span className="text-gradient">{randomGenre}</span> Anime
                </h2>
                <Button variant="ghost" className="text-primary hover:bg-primary/10 group glow-effect">
                  View All
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
              
              {seasonalAnimeLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                  {Array(4).fill(0).map((_, i) => (
                    <div key={i} className="bg-card rounded-xl h-64 animate-pulse glow-effect"></div>
                  ))}
                </div>
              ) : genreAnime.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                  {genreAnime.map(anime => (
                    <AnimeCard key={anime.id} anime={anime} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-400">No anime found for this genre. Try refreshing.</p>
                </div>
              )}
            </section>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Index;
