
import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Search, X } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { animeData } from "@/data/animeData";
import { Anime } from "@/types/anime";
import QuickAccess from "./search/QuickAccess";

interface SearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState<Anime[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (searchTerm.length > 0) {
      const filtered = animeData.filter(
        (anime) =>
          anime.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          anime.genres.some((genre) =>
            genre.toLowerCase().includes(searchTerm.toLowerCase())
          )
      );
      setResults(filtered.slice(0, 5)); // Limit to 5 results
    } else {
      setResults([]);
    }
  }, [searchTerm]);

  const handleAnimeSelect = (animeId: string) => {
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
        </DialogHeader>
        <form onSubmit={handleSearch} className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
          <Input
            type="search"
            placeholder="Search for anime, genres..."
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

        {results.length > 0 && (
          <div className="mt-2 space-y-1">
            <h3 className="text-sm font-medium text-gray-400 px-1">
              Search Results
            </h3>
            <ul className="divide-y divide-anime-dark-border">
              {results.map((anime) => (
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
      </DialogContent>
    </Dialog>
  );
}
