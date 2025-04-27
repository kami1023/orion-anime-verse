
import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getAnimeSchedule } from "@/utils/jikanApi";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";
import { Anime } from "@/types/anime";

const Schedule = () => {
  const [selectedDay, setSelectedDay] = useState("Monday");
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  
  // Transform Jikan anime data to match our Anime type
  const transformJikanData = (data: any[]): (Anime & { time: string })[] => {
    return data.map(anime => ({
      id: anime.mal_id.toString(),
      title: anime.title,
      description: anime.synopsis || "No description available",
      image: anime.images.jpg.image_url,
      episodes: anime.episodes || 0,
      year: anime.year || new Date().getFullYear(),
      rating: anime.score || 0,
      genres: anime.genres.map((genre: any) => genre.name),
      time: `${Math.floor(Math.random() * 12 + 1)}:${Math.floor(Math.random() * 6)}${Math.floor(Math.random() * 10)} ${Math.random() > 0.5 ? "AM" : "PM"}`, // Placeholder time
    }));
  };

  // Fetch schedule data
  const { data, isLoading, error } = useQuery({
    queryKey: ['scheduleAnime', selectedDay],
    queryFn: async () => {
      const response = await getAnimeSchedule(selectedDay);
      return transformJikanData(response.data.slice(0, 10));
    }
  });
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-24 container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Anime Schedule</h1>
          <p className="text-gray-400">Find out when new episodes are airing</p>
        </div>

        <div className="flex overflow-x-auto scrollbar-none mb-8 pb-2">
          <div className="inline-flex bg-anime-dark-lighter rounded-lg p-1 gap-1">
            {days.map(day => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  selectedDay === day
                    ? "bg-anime-primary text-white"
                    : "text-gray-400 hover:text-white hover:bg-anime-primary/10"
                }`}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-anime-dark-lighter rounded-lg border border-anime-dark-border overflow-hidden">
          <div className="p-4 border-b border-anime-dark-border flex items-center justify-between">
            <div className="flex items-center">
              <Calendar className="h-5 w-5 text-anime-primary mr-2" />
              <h2 className="text-lg font-semibold">{selectedDay}'s Schedule</h2>
            </div>
            <Button 
              variant="outline" 
              className="border-anime-dark-border text-white hover:bg-anime-primary/10"
            >
              Calendar View
            </Button>
          </div>

          {isLoading ? (
            <div className="p-8">
              <div className="flex justify-center">
                <p>Loading schedule data...</p>
              </div>
            </div>
          ) : error ? (
            <div className="p-8 text-center">
              <p className="text-anime-text-secondary">Error loading schedule. Please try again later.</p>
            </div>
          ) : data && data.length > 0 ? (
            <div className="divide-y divide-anime-dark-border">
              {data.map(anime => (
                <Link 
                  key={anime.id} 
                  to={`/anime/${anime.id}`}
                  className="flex p-4 hover:bg-anime-primary/5 transition-colors"
                >
                  <div className="w-20 h-20 mr-4 flex-shrink-0">
                    <img 
                      src={anime.image} 
                      alt={anime.title} 
                      className="w-full h-full object-cover rounded-md"
                    />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-medium text-white">{anime.title}</h3>
                    <p className="text-sm text-anime-text-secondary mt-1">
                      {anime.episodes ? `Episode ${Math.floor(Math.random() * anime.episodes) + 1} of ${anime.episodes}` : 'New Episode'}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      {anime.genres.slice(0, 2).map((genre, idx) => (
                        <span key={idx} className="text-xs bg-anime-dark px-2 py-1 rounded text-anime-text-secondary">
                          {genre}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="ml-4 text-right">
                    <div className="text-anime-primary font-medium">{anime.time}</div>
                    <button className="mt-2 text-xs bg-anime-primary/20 text-anime-primary px-2 py-1 rounded hover:bg-anime-primary/30 transition-colors">
                      Set Reminder
                    </button>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center">
              <p className="text-anime-text-secondary">No anime scheduled for {selectedDay}</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Schedule;
