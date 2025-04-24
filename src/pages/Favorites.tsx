
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { animeData } from "@/data/animeData";
import AnimeCard from "@/components/AnimeCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

const Favorites = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
    }
  }, [isAuthenticated, navigate]);

  if (!user) {
    return null;
  }

  const favoriteAnime = animeData.filter(anime => 
    user.favorites.includes(anime.id)
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-24 container mx-auto px-4">
        <div className="mb-10">
          <h1 className="text-3xl font-bold mb-2">Your Favorites</h1>
          <p className="text-gray-400">Your most-loved anime collection</p>
        </div>

        {favoriteAnime.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {favoriteAnime.map(anime => (
                <AnimeCard key={anime.id} anime={anime} />
              ))}
            </div>
            <div className="mt-8 text-center">
              <Button variant="outline" className="border-anime-primary/70 text-white hover:bg-anime-primary/20" onClick={() => navigate("/")}>
                Discover More Anime
              </Button>
            </div>
          </>
        ) : (
          <div className="bg-anime-dark-lighter p-8 rounded-lg text-center">
            <h3 className="text-xl font-semibold mb-4">No favorites yet</h3>
            <p className="text-gray-300 mb-6">
              Start adding anime to your favorites to build your collection.
            </p>
            <Button className="bg-anime-primary hover:bg-anime-primary/90" onClick={() => navigate("/")}>
              Browse Anime
            </Button>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Favorites;
