import { useState } from "react";
import { animeData } from "@/data/animeData";
import HeroSection from "@/components/HeroSection";
import AnimeCard from "@/components/AnimeCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NewsSection from "@/components/NewsSection";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredAnime, setFilteredAnime] = useState(animeData);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    
    if (!query.trim()) {
      setFilteredAnime(animeData);
      return;
    }
    
    const filtered = animeData.filter(anime => 
      anime.title.toLowerCase().includes(query.toLowerCase()) || 
      anime.genres.some(genre => genre.toLowerCase().includes(query.toLowerCase()))
    );
    setFilteredAnime(filtered);
  };

  // Get top rated anime
  const topRatedAnime = [...animeData]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  // Get newest anime (based on year)
  const newestAnime = [...animeData]
    .sort((a, b) => b.year - a.year)
    .slice(0, 8);

  // Get random genres for featured sections
  const allGenres = [...new Set(animeData.flatMap(anime => anime.genres))];
  const randomGenre = allGenres[Math.floor(Math.random() * allGenres.length)];
  const genreAnime = animeData
    .filter(anime => anime.genres.includes(randomGenre))
    .slice(0, 4);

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
                Search Results: {filteredAnime.length}
              </h2>
            </div>
            
            {filteredAnime.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredAnime.map(anime => (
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
                <h2 className="text-2xl font-bold">Top Rated Anime</h2>
                <Link to="/trending">
                  <Button variant="ghost" className="text-anime-primary hover:bg-anime-primary/10 group">
                    View All
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                {topRatedAnime.map(anime => (
                  <AnimeCard key={anime.id} anime={anime} />
                ))}
              </div>
            </section>
            
            {/* Newest Releases Section */}
            <section className="bg-anime-dark-lighter py-12">
              <div className="container mx-auto px-4">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-2xl font-bold">Newest Releases</h2>
                  <Button variant="ghost" className="text-anime-primary hover:bg-anime-primary/10 group">
                    View All
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {newestAnime.map(anime => (
                    <AnimeCard key={anime.id} anime={anime} />
                  ))}
                </div>
              </div>
            </section>
            
            {/* Featured Genre Section */}
            <section className="container mx-auto px-4 py-12">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold">
                  <span className="text-gradient">{randomGenre}</span> Anime
                </h2>
                <Button variant="ghost" className="text-anime-primary hover:bg-anime-primary/10 group">
                  View All
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                {genreAnime.map(anime => (
                  <AnimeCard key={anime.id} anime={anime} />
                ))}
              </div>
            </section>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Index;
