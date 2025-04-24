
import { Link } from "react-router-dom";
import { Anime } from "@/types/anime";

interface AnimeCardProps {
  anime: Anime;
}

const AnimeCard: React.FC<AnimeCardProps> = ({ anime }) => {
  return (
    <Link to={`/anime/${anime.id}`} className="anime-card block h-full">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={anime.image} 
          alt={anime.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 right-2 bg-anime-primary text-white text-xs px-2 py-1 rounded-md">
          {anime.rating.toFixed(1)}
        </div>
      </div>
      <div className="p-3">
        <h3 className="anime-card-title">{anime.title}</h3>
        <p className="anime-card-description">{anime.description}</p>
        <div className="mt-2 flex justify-between items-center">
          <span className="text-xs text-gray-400">{anime.year}</span>
          <span className="text-xs text-gray-400">{anime.episodes} episodes</span>
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          {anime.genres.slice(0, 2).map((genre, index) => (
            <span key={index} className="text-xs bg-anime-dark px-2 py-1 rounded text-gray-300">
              {genre}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
};

export default AnimeCard;
