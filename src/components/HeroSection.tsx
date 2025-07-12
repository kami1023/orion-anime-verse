
import { useState, ChangeEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, TrendingUp, Calendar, PlayCircle } from "lucide-react";
import { Link } from "react-router-dom";

interface HeroSectionProps {
  onSearch: (query: string) => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onSearch }) => {
  const [searchQuery, setSearchQuery] = useState("");
  
  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    onSearch(value);
  };

  return (
    <div className="hero-gradient py-24 px-4 sm:px-6 md:px-8 flex flex-col items-center text-center relative">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?q=80&w=1171&auto=format&fit=crop')] opacity-10 bg-cover bg-center"></div>
      
      <div className="relative z-10 max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fade-in">
          <span className="text-gradient">Discover</span> Your Next Favorite Anime
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground mb-8 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          Explore a vast collection of anime series and movies. Track your watchlist and discover your next favorite anime.
        </p>
        
        <div className="relative max-w-md mx-auto animate-fade-in glow-effect" style={{ animationDelay: "0.4s" }}>
          <Input
            type="text"
            placeholder="Search anime..."
            className="bg-background/50 text-foreground border-border pl-10 h-12 backdrop-blur-sm"
            value={searchQuery}
            onChange={handleSearchChange}
          />
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
        </div>
        
        <div className="mt-8 flex flex-wrap gap-4 justify-center animate-fade-in" style={{ animationDelay: "0.6s" }}>
          <Link to="/trending">
            <Button className="bg-primary hover:bg-primary/90 space-x-2 button-glow glow-effect">
              <TrendingUp className="h-4 w-4" />
              <span>Trending Now</span>
            </Button>
          </Link>
          <Link to="/schedule">
            <Button variant="outline" className="border-primary/50 text-foreground hover:bg-primary/20 space-x-2 glow-effect">
              <Calendar className="h-4 w-4" />
              <span>Airing Schedule</span>
            </Button>
          </Link>
          <Button variant="outline" className="border-accent/50 text-foreground hover:bg-accent/20 space-x-2 glow-effect">
            <PlayCircle className="h-4 w-4" />
            <span>Random Anime</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
