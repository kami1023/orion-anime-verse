
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Button } from "@/components/ui/button";
import { Home, Film, Bookmark, User as UserIcon } from "lucide-react";

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <nav className="fixed top-0 w-full bg-anime-dark-lighter/80 backdrop-blur-sm z-50 border-b border-anime-dark-border">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <Film className="h-6 w-6 text-anime-primary" />
          <span className="text-xl font-bold text-gradient">Orion Anime</span>
        </Link>
        
        <div className="hidden md:flex space-x-6">
          <Link to="/" className="flex items-center space-x-1 text-gray-300 hover:text-anime-primary transition-colors">
            <Home className="h-4 w-4" />
            <span>Home</span>
          </Link>
          {isAuthenticated && (
            <>
              <Link to="/watchlist" className="flex items-center space-x-1 text-gray-300 hover:text-anime-primary transition-colors">
                <Bookmark className="h-4 w-4" />
                <span>Watchlist</span>
              </Link>
              <Link to="/profile" className="flex items-center space-x-1 text-gray-300 hover:text-anime-primary transition-colors">
                <UserIcon className="h-4 w-4" />
                <span>Profile</span>
              </Link>
            </>
          )}
        </div>
        
        <div className="flex items-center space-x-4">
          {isAuthenticated ? (
            <div className="flex items-center gap-4">
              <Link to="/profile">
                <img 
                  src={user?.avatar} 
                  alt={user?.username} 
                  className="w-8 h-8 rounded-full border-2 border-anime-primary"
                />
              </Link>
              <Button 
                variant="ghost" 
                onClick={logout} 
                className="text-gray-300 hover:text-white hover:bg-anime-primary/20"
              >
                Logout
              </Button>
            </div>
          ) : (
            <Link to="/login">
              <Button className="bg-anime-primary hover:bg-anime-primary/90 text-white">
                Login
              </Button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
