
import React, { useState } from "react";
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
  Menu,
  X,
  Clock,
  TrendingUp,
  Search
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { ThemeToggle } from "@/components/ThemeToggle";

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
    <div
      className={`fixed inset-y-0 left-0 z-50 w-64 bg-anime-dark-lighter border-r border-anime-dark-border transform transition-transform duration-300 ease-in-out ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      } lg:translate-x-0 lg:static`}
    >
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between p-4 border-b border-anime-dark-border">
          <Link to="/" className="flex items-center space-x-2">
            <Film className="h-6 w-6 text-anime-primary" />
            <span className="text-xl font-bold text-gradient">Orion Anime</span>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={onClose}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="p-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Quick search..."
              className="w-full bg-anime-dark text-white px-4 py-2 pl-10 rounded-md border border-anime-dark-border focus:border-anime-primary focus:outline-none"
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center">
              <Search className="h-4 w-4 text-anime-text-secondary" />
            </div>
          </div>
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
                  className={`sidebar-link group ${isActive("/") ? "active" : ""}`}
                >
                  <Home className="sidebar-link-icon" />
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/trending"
                  className={`sidebar-link group ${isActive("/trending") ? "active" : ""}`}
                >
                  <TrendingUp className="sidebar-link-icon" />
                  <span>Trending</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/recent"
                  className={`sidebar-link group ${isActive("/recent") ? "active" : ""}`}
                >
                  <Clock className="sidebar-link-icon" />
                  <span>Recent</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/schedule"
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
                    className={`sidebar-link group ${isActive("/watchlist") ? "active" : ""}`}
                  >
                    <Bookmark className="sidebar-link-icon" />
                    <span>Watchlist</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/favorites"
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
                      className={`sidebar-link group ${
                        isActive("/profile") ? "active" : ""
                      }`}
                    >
                      <User className="sidebar-link-icon" />
                      <span>Profile</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/settings"
                      className={`sidebar-link group ${
                        isActive("/settings") ? "active" : ""
                      }`}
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
    </div>
  );
};

export default SideMenu;
