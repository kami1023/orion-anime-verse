
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Home,
  Film,
  Bookmark,
  User,
  Settings,
  Star,
  Calendar,
  X,
  Clock,
  TrendingUp,
  Search
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Sheet, SheetContent } from "@/components/ui/sheet";

interface SideMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const SideMenu: React.FC<SideMenuProps> = ({ isOpen, onClose }) => {
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="left" className="w-64 p-0 bg-anime-dark border-r border-anime-dark-border">
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-4 border-b border-anime-dark-border">
            <Link to="/" className="flex items-center space-x-2" onClick={onClose}>
              <Film className="h-6 w-6 text-anime-primary" />
              <span className="text-xl font-bold text-gradient">Orion Anime</span>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="lg:hidden text-white"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          <nav className="flex-1 overflow-y-auto p-4">
            <div className="mb-8">
              <h3 className="text-xs uppercase text-anime-text-secondary font-semibold mb-2 ml-3">
                Browse
              </h3>
              <ul className="space-y-1">
                <li>
                  <Link
                    to="/"
                    onClick={onClose}
                    className={`sidebar-link group ${isActive("/") ? "active" : ""}`}
                  >
                    <Home className="sidebar-link-icon" />
                    <span>Home</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/trending"
                    onClick={onClose}
                    className={`sidebar-link group ${isActive("/trending") ? "active" : ""}`}
                  >
                    <TrendingUp className="sidebar-link-icon" />
                    <span>Trending</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/recent"
                    onClick={onClose}
                    className={`sidebar-link group ${isActive("/recent") ? "active" : ""}`}
                  >
                    <Clock className="sidebar-link-icon" />
                    <span>Recent</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/schedule"
                    onClick={onClose}
                    className={`sidebar-link group ${isActive("/schedule") ? "active" : ""}`}
                  >
                    <Calendar className="sidebar-link-icon" />
                    <span>Schedule</span>
                  </Link>
                </li>
              </ul>
            </div>

            {isAuthenticated && (
              <div className="mb-8">
                <h3 className="text-xs uppercase text-anime-text-secondary font-semibold mb-2 ml-3">
                  Library
                </h3>
                <ul className="space-y-1">
                  <li>
                    <Link
                      to="/watchlist"
                      onClick={onClose}
                      className={`sidebar-link group ${isActive("/watchlist") ? "active" : ""}`}
                    >
                      <Bookmark className="sidebar-link-icon" />
                      <span>Watchlist</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/favorites"
                      onClick={onClose}
                      className={`sidebar-link group ${isActive("/favorites") ? "active" : ""}`}
                    >
                      <Star className="sidebar-link-icon" />
                      <span>Favorites</span>
                    </Link>
                  </li>
                </ul>
              </div>
            )}

            <div className="mb-8">
              <h3 className="text-xs uppercase text-anime-text-secondary font-semibold mb-2 ml-3">
                Account
              </h3>
              <ul className="space-y-1">
                {isAuthenticated ? (
                  <>
                    <li>
                      <Link
                        to="/profile"
                        onClick={onClose}
                        className={`sidebar-link group ${isActive("/profile") ? "active" : ""}`}
                      >
                        <User className="sidebar-link-icon" />
                        <span>Profile</span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/settings"
                        onClick={onClose}
                        className={`sidebar-link group ${isActive("/settings") ? "active" : ""}`}
                      >
                        <Settings className="sidebar-link-icon" />
                        <span>Settings</span>
                      </Link>
                    </li>
                  </>
                ) : (
                  <li>
                    <Link
                      to="/login"
                      onClick={onClose}
                      className="sidebar-link group"
                    >
                      <User className="sidebar-link-icon" />
                      <span>Login / Register</span>
                    </Link>
                  </li>
                )}
              </ul>
            </div>
          </nav>

          <div className="p-4 border-t border-anime-dark-border">
            <ThemeToggle />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default SideMenu;
