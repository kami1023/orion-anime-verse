
import { useState } from "react";
import { animeData } from "@/data/animeData";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimeCard from "@/components/AnimeCard";

const Trending = () => {
  const [filter, setFilter] = useState("week");
  
  // Sort anime data by rating (descending)
  const trendingAnime = [...animeData].sort((a, b) => b.rating - a.rating);
  
  // Get different trending lists based on filter
  const getTrendingList = () => {
    switch(filter) {
      case "day":
        return trendingAnime.slice(0, 8);
      case "week":
        return trendingAnime.slice(0, 16);
      case "month":
        return trendingAnime.slice(0, 24);
      case "year":
        return trendingAnime.slice(0, 32);
      default:
        return trendingAnime.slice(0, 16);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-24 container mx-auto px-4">
        <div className="mb-10">
          <h1 className="text-3xl font-bold mb-2">Trending Anime</h1>
          <p className="text-gray-400">Most popular anime based on viewer ratings and activity</p>
        </div>

        <div className="flex overflow-x-auto scrollbar-none mb-8 pb-2">
          <div className="inline-flex bg-anime-dark-lighter rounded-lg p-1 gap-1">
            <button
              onClick={() => setFilter("day")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                filter === "day"
                  ? "bg-anime-primary text-white"
                  : "text-gray-400 hover:text-white hover:bg-anime-primary/10"
              }`}
            >
              Today
            </button>
            <button
              onClick={() => setFilter("week")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                filter === "week"
                  ? "bg-anime-primary text-white"
                  : "text-gray-400 hover:text-white hover:bg-anime-primary/10"
              }`}
            >
              This Week
            </button>
            <button
              onClick={() => setFilter("month")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                filter === "month"
                  ? "bg-anime-primary text-white"
                  : "text-gray-400 hover:text-white hover:bg-anime-primary/10"
              }`}
            >
              This Month
            </button>
            <button
              onClick={() => setFilter("year")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                filter === "year"
                  ? "bg-anime-primary text-white"
                  : "text-gray-400 hover:text-white hover:bg-anime-primary/10"
              }`}
            >
              This Year
            </button>
          </div>
        </div>

        {/* Top anime with special styling */}
        {filter === "week" && (
          <div className="mb-12">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <span className="bg-anime-primary/20 text-anime-primary px-2 py-1 rounded-md text-sm mr-3">#1</span>
              Top Trending Right Now
            </h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-anime-dark-lighter rounded-lg overflow-hidden border border-anime-dark-border">
                <div className="relative">
                  <img 
                    src={trendingAnime[0].image} 
                    alt={trendingAnime[0].title} 
                    className="w-full h-64 object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-anime-dark to-transparent opacity-70"></div>
                  <div className="absolute bottom-0 left-0 p-4">
                    <span className="bg-anime-primary text-white text-xs px-2 py-1 rounded-md mb-2 inline-block">
                      {trendingAnime[0].rating.toFixed(1)} Rating
                    </span>
                    <h3 className="text-2xl font-bold text-white">{trendingAnime[0].title}</h3>
                    <div className="flex gap-2 mt-2">
                      {trendingAnime[0].genres.slice(0, 3).map((genre, idx) => (
                        <span key={idx} className="text-xs bg-anime-dark px-2 py-1 rounded text-anime-text-secondary">
                          {genre}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-anime-text-secondary">{trendingAnime[0].description}</p>
                  <div className="flex justify-between items-center mt-4">
                    <div className="flex items-center text-anime-text-secondary">
                      <span className="mr-4">{trendingAnime[0].year}</span>
                      <span>{trendingAnime[0].episodes} episodes</span>
                    </div>
                    <button className="bg-anime-primary hover:bg-anime-primary/90 text-white px-4 py-2 rounded-md">View Details</button>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {trendingAnime.slice(1, 5).map((anime, idx) => (
                  <div key={anime.id} className="bg-anime-dark-lighter rounded-lg overflow-hidden border border-anime-dark-border flex flex-col">
                    <div className="relative h-28">
                      <img 
                        src={anime.image} 
                        alt={anime.title} 
                        className="w-full h-full object-cover object-center"
                      />
                      <div className="absolute top-2 left-2 bg-anime-primary text-white text-xs px-2 py-1 rounded-md">
                        #{idx + 2}
                      </div>
                    </div>
                    <div className="p-3 flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-medium text-white truncate">{anime.title}</h4>
                        <div className="flex items-center text-xs text-anime-text-secondary mt-1">
                          <span>{anime.year}</span>
                          <span className="mx-2">•</span>
                          <span>{anime.episodes} eps</span>
                          <span className="mx-2">•</span>
                          <span>{anime.rating.toFixed(1)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {getTrendingList().slice(filter === "week" ? 5 : 0).map(anime => (
            <AnimeCard key={anime.id} anime={anime} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Trending;
