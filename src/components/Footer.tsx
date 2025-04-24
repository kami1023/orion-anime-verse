
import { Link } from "react-router-dom";
import { Film } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-anime-dark-lighter border-t border-anime-dark-border py-8 mt-16">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div className="flex items-center space-x-2 mb-6 md:mb-0">
            <Film className="h-6 w-6 text-anime-primary" />
            <span className="text-xl font-bold text-gradient">Orion Anime</span>
          </div>
          
          <div className="flex space-x-8">
            <Link to="/" className="text-gray-400 hover:text-anime-primary transition-colors">
              Home
            </Link>
            <Link to="/login" className="text-gray-400 hover:text-anime-primary transition-colors">
              Login
            </Link>
            <Link to="/watchlist" className="text-gray-400 hover:text-anime-primary transition-colors">
              Watchlist
            </Link>
          </div>
        </div>
        
        <div className="border-t border-anime-dark-border pt-6 text-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Orion Anime Streaming. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs mt-2">
            Disclaimer: This is a demo project for educational purposes only.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
