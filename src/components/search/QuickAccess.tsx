
import React from 'react';
import { Button } from '@/components/ui/button';
import { Play, Clock, BookOpen, TrendingUp, History } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface QuickAccessProps {
  onClose: () => void;
}

const QuickAccess = ({ onClose }: QuickAccessProps) => {
  const navigate = useNavigate();
  
  const quickAccessItems = [
    {
      name: "Continue Watching",
      icon: Play,
      color: "text-green-500",
      action: () => {
        // In a real app, this would navigate to the last watched anime
        navigate("/anime/1/watch/1");
        onClose();
      }
    },
    {
      name: "New Episodes",
      icon: Clock,
      color: "text-blue-500",
      action: () => {
        navigate("/recent");
        onClose();
      }
    },
    {
      name: "Trending",
      icon: TrendingUp,
      color: "text-pink-500",
      action: () => {
        navigate("/trending");
        onClose();
      }
    },
    {
      name: "My History",
      icon: History,
      color: "text-orange-500",
      action: () => {
        navigate("/profile");
        onClose();
      }
    },
    {
      name: "My List",
      icon: BookOpen,
      color: "text-purple-500",
      action: () => {
        navigate("/watchlist");
        onClose();
      }
    }
  ];

  return (
    <div className="py-4">
      <h2 className="text-sm font-medium text-gray-400 mb-3 px-2">Quick Access</h2>
      <div className="grid grid-cols-5 gap-2">
        {quickAccessItems.map((item) => (
          <Button
            key={item.name}
            variant="ghost"
            className="flex flex-col items-center justify-center h-auto p-3 space-y-2 hover:bg-anime-primary/20"
            onClick={item.action}
          >
            <div className={`p-2 rounded-full bg-anime-dark ${item.color}`}>
              <item.icon className="h-5 w-5" />
            </div>
            <span className="text-xs text-center">{item.name}</span>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default QuickAccess;
