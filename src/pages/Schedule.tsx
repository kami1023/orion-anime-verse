
import { useState } from "react";
import { Link } from "react-router-dom";
import { animeData } from "@/data/animeData";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";

// Utility function to get random days for anime episodes
const getRandomDayOfWeek = () => {
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  return days[Math.floor(Math.random() * days.length)];
};

// Create schedule data (for demo purposes)
const scheduleData = animeData.map(anime => ({
  ...anime,
  day: getRandomDayOfWeek(),
  time: `${Math.floor(Math.random() * 12 + 1)}:${Math.floor(Math.random() * 6)}${Math.floor(Math.random() * 10)} ${Math.random() > 0.5 ? "AM" : "PM"}`,
  episode: Math.floor(Math.random() * anime.episodes) + 1
}));

const Schedule = () => {
  const [selectedDay, setSelectedDay] = useState("Monday");
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  
  // Filter anime by selected day
  const todaysAnime = scheduleData.filter(anime => anime.day === selectedDay);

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

          {todaysAnime.length > 0 ? (
            <div className="divide-y divide-anime-dark-border">
              {todaysAnime.map(anime => (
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
                    <p className="text-sm text-anime-text-secondary mt-1">Episode {anime.episode} of {anime.episodes}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-xs bg-anime-dark px-2 py-1 rounded text-anime-text-secondary">
                        {anime.genres[0]}
                      </span>
                      {anime.genres.length > 1 && (
                        <span className="text-xs bg-anime-dark px-2 py-1 rounded text-anime-text-secondary">
                          {anime.genres[1]}
                        </span>
                      )}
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
