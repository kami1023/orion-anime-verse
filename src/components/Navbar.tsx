
import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Button } from "@/components/ui/button";
import { Menu, Film, User as UserIcon, Search } from "lucide-react";
import SideMenu from "./SideMenu";
import { ThemeToggle } from "./ThemeToggle";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { SearchDialog } from "./SearchDialog";

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const [sideMenuOpen, setSideMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  const toggleSideMenu = () => {
    setSideMenuOpen(!sideMenuOpen);
  };

  const closeSideMenu = () => {
    setSideMenuOpen(false);
  };

  const toggleSearch = () => {
    setSearchOpen(!searchOpen);
  };

  return (
    <>
      <nav className="fixed top-0 w-full bg-anime-dark-lighter/80 backdrop-blur-sm z-40 border-b border-anime-dark-border">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center">
            {!isDesktop && (
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleSideMenu}
                className="mr-2 text-white hover:bg-anime-primary/20"
              >
                <Menu className="h-5 w-5" />
              </Button>
            )}
            
            <Link to="/" className="flex items-center space-x-2">
              <Film className="h-6 w-6 text-anime-primary" />
              <span className="text-xl font-bold text-gradient">Orion Anime</span>
            </Link>
          </div>
          
          {isDesktop && (
            <div className="hidden md:flex space-x-6">
              <Link to="/" className="flex items-center space-x-1 text-gray-300 hover:text-anime-primary transition-colors">
                <span>Home</span>
              </Link>
              <Link to="/trending" className="flex items-center space-x-1 text-gray-300 hover:text-anime-primary transition-colors">
                <span>Trending</span>
              </Link>
              <Link to="/schedule" className="flex items-center space-x-1 text-gray-300 hover:text-anime-primary transition-colors">
                <span>Schedule</span>
              </Link>
            </div>
          )}
          
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleSearch}
              className="text-white hover:bg-anime-primary/20"
            >
              <Search className="h-5 w-5" />
            </Button>

            {!isDesktop && <ThemeToggle />}
            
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
                  <UserIcon className="mr-2 h-4 w-4" />
                  Login
                </Button>
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Only render SideMenu when it's open */}
      {sideMenuOpen && (
        <SideMenu isOpen={sideMenuOpen} onClose={closeSideMenu} />
      )}
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
};

export default Navbar;
