
import { Link } from "react-router-dom";
import { Anime } from "@/types/anime";

interface AnimeCardProps {
  anime: Anime;
}

const AnimeCard: React.FC<AnimeCardProps> = ({ anime }) => {
  return (
    <Link to={`/anime/${anime.id}`} className="anime-card group">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={anime.image} 
          alt={anime.title} 
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute top-2 right-2 bg-anime-primary text-white text-xs px-2 py-1 rounded-md">
          {anime.rating > 0 ? anime.rating.toFixed(1) : 'N/A'}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-anime-dark to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="p-4">
        <h3 className="anime-card-title line-clamp-1">{anime.title}</h3>
        <p className="anime-card-description mt-1 line-clamp-2">{anime.description}</p>
        <div className="mt-2 flex justify-between items-center">
          <span className="text-xs text-anime-text-muted">{anime.year}</span>
          <span className="text-xs text-anime-text-muted">{anime.episodes} episodes</span>
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          {anime.genres.slice(0, 2).map((genre, index) => (
            <span key={index} className="text-xs bg-anime-dark px-2 py-1 rounded text-anime-text-secondary">
              {genre}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
};

export default AnimeCard;
