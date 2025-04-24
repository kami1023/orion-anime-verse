
import { useState, ChangeEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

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
          <span className="text-gradient">Discover</span> Anime
        </h1>
        
        <p className="text-lg md:text-xl text-gray-300 mb-8 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          Explore a vast collection of anime series and movies. Track your watchlist and discover your next favorite anime.
        </p>
        
        <div className="relative max-w-md mx-auto animate-fade-in" style={{ animationDelay: "0.4s" }}>
          <Input
            type="text"
            placeholder="Search anime..."
            className="bg-black/30 text-white border-anime-dark-border pl-10"
            value={searchQuery}
            onChange={handleSearchChange}
          />
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
        </div>
        
        <div className="mt-6 flex flex-wrap gap-4 justify-center animate-fade-in" style={{ animationDelay: "0.6s" }}>
          <Button className="bg-anime-primary hover:bg-anime-primary/90">
            Popular Now
          </Button>
          <Button variant="outline" className="border-anime-primary/70 text-white hover:bg-anime-primary/20">
            New Releases
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
