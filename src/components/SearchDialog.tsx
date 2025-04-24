
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from '@/components/ui/button';
import { Search, X } from 'lucide-react';
import { animeData } from '@/data/animeData';
import { Anime } from '@/types/anime';

interface SearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const SearchDialog: React.FC<SearchDialogProps> = ({ open, onOpenChange }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [results, setResults] = useState<Anime[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (searchQuery) {
      const filtered = animeData.filter(anime => 
        anime.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        anime.genres.some(genre => genre.toLowerCase().includes(searchQuery.toLowerCase()))
      ).slice(0, 5);
      setResults(filtered);
    } else {
      setResults([]);
    }
  }, [searchQuery]);

  const handleAnimeClick = (animeId: string) => {
    navigate(`/anime/${animeId}`);
    onOpenChange(false);
    setSearchQuery("");
  };

  const clearSearch = () => {
    setSearchQuery("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] bg-anime-dark-lighter border-anime-dark-border">
        <div className="relative mb-4">
          <Input
            type="text"
            placeholder="Search anime by title or genre..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-anime-dark text-white pl-10 pr-10 h-12 border-anime-dark-border focus:border-anime-primary"
            autoFocus
          />
          <Search className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-anime-text-secondary" />
          {searchQuery && (
            <Button 
              variant="ghost" 
              size="icon"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8 w-8 p-1 hover:bg-anime-primary/10"
              onClick={clearSearch}
            >
              <X className="h-4 w-4 text-anime-text-secondary" />
            </Button>
          )}
        </div>

        <div className="space-y-4">
          {results.length > 0 ? (
            <div className="space-y-2">
              {results.map(anime => (
                <div 
                  key={anime.id}
                  onClick={() => handleAnimeClick(anime.id)}
                  className="flex items-center gap-3 p-2 rounded-md cursor-pointer hover:bg-anime-primary/10 transition-colors"
                >
                  <img 
                    src={anime.image} 
                    alt={anime.title} 
                    className="w-12 h-16 object-cover rounded"
                  />
                  <div className="flex-1">
                    <h3 className="text-white font-medium">{anime.title}</h3>
                    <div className="flex items-center gap-2 text-xs text-anime-text-secondary mt-1">
                      <span>{anime.year}</span>
                      <span>•</span>
                      <span>{anime.episodes} episodes</span>
                      <span>•</span>
                      <span>{anime.rating.toFixed(1)}</span>
                    </div>
                    <div className="flex gap-2 mt-1">
                      {anime.genres.slice(0, 2).map((genre, idx) => (
                        <span 
                          key={idx} 
                          className="text-xs px-2 py-0.5 bg-anime-dark rounded-full text-anime-text-secondary"
                        >
                          {genre}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : searchQuery ? (
            <div className="text-center py-8 text-anime-text-secondary">
              No anime found matching "{searchQuery}"
            </div>
          ) : (
            <div className="text-center py-8 text-anime-text-secondary">
              Type to search for anime
            </div>
          )}
        </div>
        
        {searchQuery && results.length > 0 && (
          <div className="text-center mt-2">
            <Button 
              variant="ghost" 
              className="text-anime-primary hover:bg-anime-primary/10 w-full"
              onClick={() => {
                navigate(`/search?q=${searchQuery}`);
                onOpenChange(false);
              }}
            >
              View all results for "{searchQuery}"
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
