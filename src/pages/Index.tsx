
import { useState } from "react";
import { animeData } from "@/data/animeData";
import HeroSection from "@/components/HeroSection";
import AnimeCard from "@/components/AnimeCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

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

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-16">
        <HeroSection onSearch={handleSearch} />
        
        <section className="container mx-auto px-4 py-12">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold">
              {searchQuery ? `Search Results: ${filteredAnime.length}` : "Popular Anime"}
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
      </main>
      <Footer />
    </div>
  );
};

export default Index;
