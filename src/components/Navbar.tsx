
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
      <nav className="fixed top-0 left-0 right-0 w-full navbar-glow z-40">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleSideMenu}
              className="mr-2 text-foreground hover:bg-primary/20 glow-effect"
            >
              <Menu className="h-5 w-5" />
            </Button>
            
            <Link to="/" className="flex items-center space-x-2 glow-effect">
              <Film className="h-6 w-6 text-primary animate-float" />
              <span className="text-xl font-bold text-gradient">Orion Anime</span>
            </Link>
          </div>
          
          {isDesktop && (
            <div className="hidden md:flex space-x-6">
              <Link to="/" className="flex items-center space-x-1 text-muted-foreground hover:text-primary transition-all duration-300 glow-effect px-3 py-2 rounded-lg">
                <span>Home</span>
              </Link>
              <Link to="/trending" className="flex items-center space-x-1 text-muted-foreground hover:text-primary transition-all duration-300 glow-effect px-3 py-2 rounded-lg">
                <span>Trending</span>
              </Link>
              <Link to="/schedule" className="flex items-center space-x-1 text-muted-foreground hover:text-primary transition-all duration-300 glow-effect px-3 py-2 rounded-lg">
                <span>Schedule</span>
              </Link>
            </div>
          )}
          
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleSearch}
              className="text-foreground hover:bg-primary/20 glow-effect"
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
                  className="text-muted-foreground hover:text-foreground hover:bg-primary/20 glow-effect"
                >
                  Logout
                </Button>
              </div>
            ) : (
              <Link to="/login">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground button-glow glow-effect">
                  <UserIcon className="mr-2 h-4 w-4" />
                  Login
                </Button>
              </Link>
            )}
          </div>
        </div>
      </nav>

      <SideMenu isOpen={sideMenuOpen} onClose={closeSideMenu} />
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
};

export default Navbar;
