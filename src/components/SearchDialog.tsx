
import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Search, X, Loader2 } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { searchAnime } from "@/utils/jikanApi";
import { Anime } from "@/types/anime";
import QuickAccess from "./search/QuickAccess";

interface SearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const { data: results, isLoading, error } = useQuery({
    queryKey: ['searchDialogAnime', searchTerm],
    queryFn: async () => {
      if (!searchTerm || searchTerm.length < 3) return [];
      
      try {
        console.log("Searching for anime:", searchTerm);
        const response = await searchAnime(searchTerm);
        console.log("Search response:", response);
        
        // Transform Jikan data to match our Anime type
        const animeResults = response.data.slice(0, 5).map(anime => ({
          id: anime.mal_id.toString(),
          title: anime.title,
          description: anime.synopsis || "",
          image: anime.images.jpg.image_url,
          episodes: anime.episodes || 0,
          year: anime.year || new Date().getFullYear(),
          rating: anime.score || 0,
          genres: anime.genres.map(genre => genre.name)
        }));
        
        console.log("Transformed results:", animeResults);
        return animeResults;
      } catch (error) {
        console.error("Search error:", error);
        return [];
      }
    },
    enabled: searchTerm.length >= 3,
    staleTime: 1000 * 60, // 1 minute
  });

  const handleAnimeSelect = (animeId: string) => {
    console.log("Selected anime ID:", animeId);
    navigate(`/anime/${animeId}`);
    onOpenChange(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-anime-dark-lighter border-anime-dark-border">
        <DialogHeader>
          <DialogTitle className="text-xl">Search anime</DialogTitle>
          <DialogDescription className="text-gray-400">
            Search for your favorite anime from a library of thousands of titles
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSearch} className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
          <Input
            type="search"
            placeholder="Search for anime..."
            className="pl-8 bg-anime-dark border-anime-dark-border focus-visible:ring-anime-primary"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            autoFocus
          />
          {searchTerm && (
            <Button
              type="button"
              variant="ghost"
              className="absolute right-1 top-1 h-7 w-7 rounded-full p-0"
              onClick={() => setSearchTerm("")}
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </form>

        {/* Quick Access Section */}
        <QuickAccess onClose={() => onOpenChange(false)} />

        {isLoading && searchTerm.length >= 3 && (
          <div className="flex items-center justify-center py-4">
            <Loader2 className="h-5 w-5 animate-spin text-anime-primary" />
            <span className="ml-2 text-sm">Searching...</span>
          </div>
        )}
        
        {error && (
          <div className="text-center py-4">
            <p className="text-sm text-red-400">Error searching. Please try again.</p>
          </div>
        )}
        
        {results && results.length > 0 && (
          <div className="mt-2 space-y-1">
            <h3 className="text-sm font-medium text-gray-400 px-1">
              Search Results
            </h3>
            <ul className="divide-y divide-anime-dark-border">
              {results.map((anime: Anime) => (
                <li key={anime.id}>
                  <Button
                    variant="ghost"
                    className="w-full justify-start py-2 px-2 hover:bg-anime-primary/10"
                    onClick={() => handleAnimeSelect(anime.id)}
                  >
                    <div className="flex items-center w-full">
                      <img
                        src={anime.image}
                        alt={anime.title}
                        className="w-10 h-14 object-cover rounded mr-3"
                      />
                      <div className="truncate">
                        <p className="font-medium truncate">{anime.title}</p>
                        <p className="text-xs text-gray-400">
                          {anime.year} • {anime.episodes} episodes
                        </p>
                      </div>
                    </div>
                  </Button>
                </li>
              ))}
            </ul>
            {searchTerm.length > 0 && (
              <Button
                variant="outline"
                className="mt-2 w-full border-anime-dark-border hover:bg-anime-primary/10"
                onClick={handleSearch}
              >
                See all results for "{searchTerm}"
              </Button>
            )}
          </div>
        )}
        
        {searchTerm.length >= 3 && !isLoading && (!results || results.length === 0) && (
          <div className="text-center py-4">
            <p className="text-sm text-gray-400">No results found for "{searchTerm}"</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
