
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { animeData } from "@/data/animeData";
import AnimeCard from "@/components/AnimeCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Watchlist = () => {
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

  const watchlistAnime = animeData.filter(anime => 
    user.watchlist.includes(anime.id)
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-24 container mx-auto px-4">
        <div className="mb-10">
          <h1 className="text-3xl font-bold mb-2">Your Watchlist</h1>
          <p className="text-gray-400">Keep track of what you want to watch</p>
        </div>

        {watchlistAnime.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {watchlistAnime.map(anime => (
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
            <h3 className="text-xl font-semibold mb-4">Your watchlist is empty</h3>
            <p className="text-gray-300 mb-6">
              Start adding anime to your watchlist to keep track of what you want to watch.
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

export default Watchlist;
