
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { animeData } from "@/data/animeData";
import AnimeCard from "@/components/AnimeCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Profile = () => {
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
  
  const favoriteAnime = animeData.filter(anime => 
    user.favorites.includes(anime.id)
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-16">
        {/* Profile Header */}
        <div className="relative h-64 md:h-80">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${user.backgroundImage || "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?q=80&w=1171&auto=format&fit=crop"})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-anime-dark to-transparent"></div>
          </div>
          <div className="container mx-auto px-4 h-full flex items-end pb-8">
            <div className="flex flex-col md:flex-row items-center md:items-end space-y-4 md:space-y-0 md:space-x-6 relative z-10">
              <img
                src={user.avatar}
                alt={user.username}
                className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-anime-primary object-cover"
              />
              <div className="text-center md:text-left">
                <h1 className="text-3xl font-bold text-white">{user.username}</h1>
                <p className="text-gray-300">Anime Enthusiast</p>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Content */}
        <div className="container mx-auto px-4 py-8">
          {/* Favorites Section */}
          <section className="mb-12">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Favorites</h2>
              <Button variant="link" className="text-anime-primary">
                View All
              </Button>
            </div>
            {favoriteAnime.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {favoriteAnime.map(anime => (
                  <AnimeCard key={anime.id} anime={anime} />
                ))}
              </div>
            ) : (
              <div className="bg-anime-dark-lighter p-8 rounded-lg text-center">
                <p className="text-gray-300">No favorites added yet.</p>
              </div>
            )}
          </section>

          {/* Watchlist Section */}
          <section>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Watchlist</h2>
              <Button variant="link" className="text-anime-primary" onClick={() => navigate("/watchlist")}>
                Manage Watchlist
              </Button>
            </div>
            {watchlistAnime.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {watchlistAnime.map(anime => (
                  <AnimeCard key={anime.id} anime={anime} />
                ))}
              </div>
            ) : (
              <div className="bg-anime-dark-lighter p-8 rounded-lg text-center">
                <p className="text-gray-300">Your watchlist is empty.</p>
                <Button className="mt-4 bg-anime-primary hover:bg-anime-primary/90" onClick={() => navigate("/")}>
                  Discover Anime
                </Button>
              </div>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Profile;
