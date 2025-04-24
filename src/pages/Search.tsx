
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { animeData } from "@/data/animeData";
import AnimeCard from "@/components/AnimeCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Anime } from "@/types/anime";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  Search as SearchIcon, 
  Filter,
  ChevronDown
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [searchQuery, setSearchQuery] = useState(query);
  const [filteredAnime, setFilteredAnime] = useState<Anime[]>([]);
  const [selectedGenre, setSelectedGenre] = useState<string>("All");
  const [sortBy, setSortBy] = useState<string>("relevance");

  // Get all unique genres from the anime data
  const allGenres = ["All", ...new Set(animeData.flatMap(anime => anime.genres))].sort();

  useEffect(() => {
    filterAnime(query, selectedGenre, sortBy);
  }, [query, selectedGenre, sortBy]);

  const filterAnime = (query: string, genre: string, sort: string) => {
    let filtered = animeData;
    
    // Filter by search query
    if (query) {
      filtered = filtered.filter(anime => 
        anime.title.toLowerCase().includes(query.toLowerCase()) || 
        anime.description.toLowerCase().includes(query.toLowerCase()) ||
        anime.genres.some(g => g.toLowerCase().includes(query.toLowerCase()))
      );
    }
    
    // Filter by genre
    if (genre !== "All") {
      filtered = filtered.filter(anime => anime.genres.includes(genre));
    }
    
    // Sort the results
    switch (sort) {
      case "rating":
        filtered = [...filtered].sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        filtered = [...filtered].sort((a, b) => b.year - a.year);
        break;
      case "oldest":
        filtered = [...filtered].sort((a, b) => a.year - b.year);
        break;
      case "alphabetical":
        filtered = [...filtered].sort((a, b) => a.title.localeCompare(b.title));
        break;
      default:
        // Default sort by relevance (no change to order)
        break;
    }
    
    setFilteredAnime(filtered);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams({ q: searchQuery });
  };

  const handleSortChange = (sort: string) => {
    setSortBy(sort);
  };

  const handleGenreChange = (genre: string) => {
    setSelectedGenre(genre);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-24 container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">
            {query ? `Search Results: "${query}"` : "Search Anime"}
          </h1>
          <form onSubmit={handleSearch} className="relative mb-6">
            <Input
              type="text"
              placeholder="Search anime by title, description, or genre..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-anime-dark-lighter text-white pl-10 h-12 border-anime-dark-border focus:border-anime-primary"
            />
            <SearchIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-anime-text-secondary" />
            <Button 
              type="submit"
              className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-anime-primary hover:bg-anime-primary/90"
            >
              Search
            </Button>
          </form>

          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex items-center">
              <span className="text-sm text-anime-text-secondary mr-2">Genre:</span>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="border-anime-dark-border bg-anime-dark-lighter text-white hover:bg-anime-primary/10">
                    {selectedGenre} <ChevronDown className="h-4 w-4 ml-2" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-anime-dark-lighter border-anime-dark-border">
                  {allGenres.map(genre => (
                    <DropdownMenuItem 
                      key={genre} 
                      onClick={() => handleGenreChange(genre)}
                      className={selectedGenre === genre ? "bg-anime-primary/20 text-anime-primary" : "text-white hover:bg-anime-primary/10"}
                    >
                      {genre}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            
            <div className="flex items-center">
              <span className="text-sm text-anime-text-secondary mr-2">Sort by:</span>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="border-anime-dark-border bg-anime-dark-lighter text-white hover:bg-anime-primary/10">
                    <Filter className="h-4 w-4 mr-2" />
                    {sortBy === "relevance" ? "Relevance" : 
                     sortBy === "rating" ? "Rating" : 
                     sortBy === "newest" ? "Newest" : 
                     sortBy === "oldest" ? "Oldest" : 
                     "A-Z"}
                    <ChevronDown className="h-4 w-4 ml-2" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-anime-dark-lighter border-anime-dark-border">
                  <DropdownMenuItem 
                    onClick={() => handleSortChange("relevance")}
                    className={sortBy === "relevance" ? "bg-anime-primary/20 text-anime-primary" : "text-white hover:bg-anime-primary/10"}
                  >
                    Relevance
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    onClick={() => handleSortChange("rating")}
                    className={sortBy === "rating" ? "bg-anime-primary/20 text-anime-primary" : "text-white hover:bg-anime-primary/10"}
                  >
                    Rating
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    onClick={() => handleSortChange("newest")}
                    className={sortBy === "newest" ? "bg-anime-primary/20 text-anime-primary" : "text-white hover:bg-anime-primary/10"}
                  >
                    Newest
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    onClick={() => handleSortChange("oldest")}
                    className={sortBy === "oldest" ? "bg-anime-primary/20 text-anime-primary" : "text-white hover:bg-anime-primary/10"}
                  >
                    Oldest
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    onClick={() => handleSortChange("alphabetical")}
                    className={sortBy === "alphabetical" ? "bg-anime-primary/20 text-anime-primary" : "text-white hover:bg-anime-primary/10"}
                  >
                    A-Z
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {filteredAnime.length > 0 ? (
            <>
              <p className="text-anime-text-secondary mb-4">{filteredAnime.length} anime found</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredAnime.map(anime => (
                  <AnimeCard key={anime.id} anime={anime} />
                ))}
              </div>
            </>
          ) : (
            <div className="bg-anime-dark-lighter rounded-lg p-8 text-center">
              <h3 className="text-xl font-semibold mb-4">No anime found</h3>
              <p className="text-anime-text-secondary mb-4">
                Try a different search term or remove some filters
              </p>
              <Button 
                onClick={() => {
                  setSearchParams({});
                  setSelectedGenre("All");
                  setSortBy("relevance");
                  setSearchQuery("");
                }}
                className="bg-anime-primary hover:bg-anime-primary/90"
              >
                Clear search
              </Button>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Search;
