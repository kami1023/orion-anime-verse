
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import AnimeCard from "@/components/AnimeCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { searchAnime, JikanAnimeBase } from "@/utils/jikanApi";
import { Anime } from "@/types/anime";
import { 
  Search as SearchIcon, 
  Filter,
  ChevronDown,
  Loader2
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
  const [selectedGenre, setSelectedGenre] = useState<string>("All");
  const [sortBy, setSortBy] = useState<string>("relevance");
  const [page, setPage] = useState(1);

  // Transform Jikan data to match our Anime type
  const transformJikanData = (data: JikanAnimeBase[]): Anime[] => {
    return data.map(anime => ({
      id: anime.mal_id.toString(),
      title: anime.title,
      description: anime.synopsis || "No description available",
      image: anime.images.jpg.image_url,
      episodes: anime.episodes || 0,
      year: anime.year || new Date().getFullYear(),
      rating: anime.score || 0,
      genres: anime.genres.map(genre => genre.name)
    }));
  };

  // Fetch anime from Jikan API
  const { data, isLoading, error } = useQuery({
    queryKey: ['searchAnime', query, page],
    queryFn: async () => {
      if (!query.trim()) return { results: [], allGenres: [] };
      
      const response = await searchAnime(query, page);
      const animeData = transformJikanData(response.data);
      
      // Extract all unique genres
      const allGenres = ["All", ...new Set(animeData.flatMap(anime => anime.genres))].sort();
      
      return { 
        results: animeData,
        allGenres
      };
    },
    enabled: query.trim().length > 0
  });

  // Filter results by genre
  const filteredAnime = data?.results ? data.results.filter(anime => {
    if (selectedGenre === "All") return true;
    return anime.genres.includes(selectedGenre);
  }) : [];

  // Sort results
  const sortedAnime = [...(filteredAnime || [])].sort((a, b) => {
    switch (sortBy) {
      case "rating":
        return b.rating - a.rating;
      case "newest":
        return b.year - a.year;
      case "oldest":
        return a.year - b.year;
      case "alphabetical":
        return a.title.localeCompare(b.title);
      default:
        return 0; // Default sort by relevance (API order)
    }
  });

  // Get all unique genres
  const allGenres = data?.allGenres || ["All"];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSelectedGenre("All"); // Reset genre filter
    setSortBy("relevance"); // Reset sort
    setPage(1); // Reset page
    setSearchParams({ q: searchQuery });
  };

  const handleSortChange = (sort: string) => {
    setSortBy(sort);
  };

  const handleGenreChange = (genre: string) => {
    setSelectedGenre(genre);
  };

  const loadMore = () => {
    setPage(prevPage => prevPage + 1);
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
              placeholder="Search anime by title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-anime-dark-lighter text-white pl-10 h-12 border-anime-dark-border focus:border-anime-primary"
            />
            <SearchIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-anime-text-secondary" />
            <Button 
              type="submit"
              className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-anime-primary hover:bg-anime-primary/90"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Searching...
                </>
              ) : (
                "Search"
              )}
            </Button>
          </form>

          {query && (
            <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex items-center">
                <span className="text-sm text-anime-text-secondary mr-2">Genre:</span>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="border-anime-dark-border bg-anime-dark-lighter text-white hover:bg-anime-primary/10">
                      {selectedGenre} <ChevronDown className="h-4 w-4 ml-2" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="bg-anime-dark-lighter border-anime-dark-border max-h-60 overflow-y-auto">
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
          )}

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {Array(8).fill(0).map((_, i) => (
                <div key={i} className="bg-anime-dark-lighter rounded-lg h-64 animate-pulse"></div>
              ))}
            </div>
          ) : error ? (
            <div className="bg-anime-dark-lighter rounded-lg p-8 text-center">
              <h3 className="text-xl font-semibold mb-4">Error loading results</h3>
              <p className="text-anime-text-secondary mb-4">
                There was a problem loading search results. Please try again later.
              </p>
              <Button 
                onClick={() => window.location.reload()}
                className="bg-anime-primary hover:bg-anime-primary/90"
              >
                Try again
              </Button>
            </div>
          ) : sortedAnime.length > 0 ? (
            <>
              <p className="text-anime-text-secondary mb-4">{sortedAnime.length} anime found</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {sortedAnime.map(anime => (
                  <AnimeCard key={anime.id} anime={anime} />
                ))}
              </div>
              {query && data?.results?.length && data.results.length >= 25 && (
                <div className="flex justify-center mt-8">
                  <Button 
                    onClick={loadMore}
                    className="bg-anime-primary hover:bg-anime-primary/90"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Loading...
                      </>
                    ) : (
                      "Load More"
                    )}
                  </Button>
                </div>
              )}
            </>
          ) : query ? (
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
          ) : (
            <div className="bg-anime-dark-lighter rounded-lg p-8 text-center">
              <h3 className="text-xl font-semibold mb-4">Search for anime</h3>
              <p className="text-anime-text-secondary mb-4">
                Enter a search term to find your favorite anime
              </p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Search;
