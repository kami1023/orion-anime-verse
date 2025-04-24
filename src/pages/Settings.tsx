
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ThemeToggle } from "@/components/ThemeToggle";
import { toast } from "sonner";

const Settings = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const [displayName, setDisplayName] = useState(user?.username || "");
  const [email, setEmail] = useState(user?.email || "user@example.com");
  const [malUsername, setMalUsername] = useState("");
  const [notifications, setNotifications] = useState({
    newEpisodes: true,
    recommendations: false,
    comments: true,
    updates: true
  });

  const handleSaveProfile = () => {
    toast.success("Profile settings saved!", {
      description: "Your profile information has been updated."
    });
  };

  const handleSaveNotifications = () => {
    toast.success("Notification settings saved!", {
      description: "Your notification preferences have been updated."
    });
  };

  const handleSaveMAL = () => {
    if (malUsername) {
      toast.success("MyAnimeList account linked!", {
        description: "Your MAL watchlist will sync with your Orion Anime account."
      });
    } else {
      toast.error("Please enter a MyAnimeList username");
    }
  };

  const handleDeleteAccount = () => {
    const confirmation = window.confirm("Are you sure you want to delete your account? This action cannot be undone.");
    if (confirmation) {
      toast.success("Account deleted", {
        description: "Your account has been successfully deleted."
      });
      logout();
      navigate("/");
    }
  };

  if (!isAuthenticated) {
    navigate("/login");
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-24 container mx-auto px-4">
        <div className="mb-10">
          <h1 className="text-3xl font-bold mb-2">Settings</h1>
          <p className="text-gray-400">Manage your account and preferences</p>
        </div>

        <div className="bg-anime-dark-lighter rounded-lg overflow-hidden">
          <Tabs defaultValue="profile">
            <div className="border-b border-anime-dark-border">
              <TabsList className="bg-transparent">
                <TabsTrigger 
                  value="profile"
                  className="data-[state=active]:bg-anime-primary/20 data-[state=active]:text-anime-primary"
                >
                  Profile
                </TabsTrigger>
                <TabsTrigger 
                  value="account"
                  className="data-[state=active]:bg-anime-primary/20 data-[state=active]:text-anime-primary"
                >
                  Account
                </TabsTrigger>
                <TabsTrigger 
                  value="notifications"
                  className="data-[state=active]:bg-anime-primary/20 data-[state=active]:text-anime-primary"
                >
                  Notifications
                </TabsTrigger>
                <TabsTrigger 
                  value="integrations"
                  className="data-[state=active]:bg-anime-primary/20 data-[state=active]:text-anime-primary"
                >
                  Integrations
                </TabsTrigger>
                <TabsTrigger 
                  value="appearance"
                  className="data-[state=active]:bg-anime-primary/20 data-[state=active]:text-anime-primary"
                >
                  Appearance
                </TabsTrigger>
              </TabsList>
            </div>

            <div className="p-6">
              <TabsContent value="profile">
                <h2 className="text-2xl font-bold mb-4">Profile Settings</h2>
                <div className="space-y-6">
                  <div className="flex flex-col md:flex-row gap-6 items-start">
                    <div className="w-32 flex flex-col items-center">
                      <img 
                        src={user?.avatar} 
                        alt={user?.username} 
                        className="w-32 h-32 rounded-full border-2 border-anime-primary object-cover"
                      />
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="mt-2 w-full text-white border-anime-dark-border hover:bg-anime-primary/10"
                      >
                        Change Avatar
                      </Button>
                    </div>

                    <div className="flex-1 space-y-4">
                      <div>
                        <label className="text-sm text-anime-text-secondary block mb-2">Display Name</label>
                        <Input 
                          type="text" 
                          value={displayName} 
                          onChange={(e) => setDisplayName(e.target.value)}
                          className="bg-anime-dark border-anime-dark-border focus:border-anime-primary"
                        />
                      </div>

                      <div>
                        <label className="text-sm text-anime-text-secondary block mb-2">Bio</label>
                        <textarea 
                          className="w-full h-32 rounded-md bg-anime-dark p-3 text-white border border-anime-dark-border focus:border-anime-primary outline-none focus:outline-none"
                          placeholder="Tell us about yourself..."
                        />
                      </div>

                      <div>
                        <label className="text-sm text-anime-text-secondary block mb-2">Background Image URL</label>
                        <Input 
                          type="text" 
                          placeholder="https://example.com/your-image.jpg"
                          className="bg-anime-dark border-anime-dark-border focus:border-anime-primary"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-anime-dark-border flex justify-end">
                    <Button 
                      onClick={handleSaveProfile}
                      className="bg-anime-primary hover:bg-anime-primary/90"
                    >
                      Save Changes
                    </Button>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="account">
                <h2 className="text-2xl font-bold mb-4">Account Settings</h2>
                <div className="space-y-6">
                  <div>
                    <label className="text-sm text-anime-text-secondary block mb-2">Email Address</label>
                    <Input 
                      type="email" 
                      value={email} 
                      onChange={(e) => setEmail(e.target.value)}
                      className="bg-anime-dark border-anime-dark-border focus:border-anime-primary"
                    />
                  </div>

                  <div>
                    <label className="text-sm text-anime-text-secondary block mb-2">Change Password</label>
                    <div className="space-y-4">
                      <Input 
                        type="password" 
                        placeholder="Current Password"
                        className="bg-anime-dark border-anime-dark-border focus:border-anime-primary"
                      />
                      <Input 
                        type="password" 
                        placeholder="New Password"
                        className="bg-anime-dark border-anime-dark-border focus:border-anime-primary"
                      />
                      <Input 
                        type="password" 
                        placeholder="Confirm New Password"
                        className="bg-anime-dark border-anime-dark-border focus:border-anime-primary"
                      />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-anime-dark-border flex justify-between">
                    <Button 
                      variant="destructive"
                      onClick={handleDeleteAccount}
                    >
                      Delete Account
                    </Button>
                    <Button 
                      className="bg-anime-primary hover:bg-anime-primary/90"
                      onClick={() => toast.success("Password updated successfully!")}
                    >
                      Update Password
                    </Button>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="notifications">
                <h2 className="text-2xl font-bold mb-4">Notification Settings</h2>
                <div className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">New Episode Alerts</p>
                        <p className="text-sm text-anime-text-secondary">Get notified when new episodes are released for shows on your watchlist</p>
                      </div>
                      <Switch 
                        checked={notifications.newEpisodes} 
                        onCheckedChange={(checked) => setNotifications({...notifications, newEpisodes: checked})}
                        className="data-[state=checked]:bg-anime-primary"
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Anime Recommendations</p>
                        <p className="text-sm text-anime-text-secondary">Receive personalized anime recommendations based on your watch history</p>
                      </div>
                      <Switch 
                        checked={notifications.recommendations} 
                        onCheckedChange={(checked) => setNotifications({...notifications, recommendations: checked})}
                        className="data-[state=checked]:bg-anime-primary"
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Comments and Replies</p>
                        <p className="text-sm text-anime-text-secondary">Get notified when someone replies to your comments</p>
                      </div>
                      <Switch 
                        checked={notifications.comments} 
                        onCheckedChange={(checked) => setNotifications({...notifications, comments: checked})}
                        className="data-[state=checked]:bg-anime-primary"
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Platform Updates</p>
                        <p className="text-sm text-anime-text-secondary">Be the first to know about new features and improvements</p>
                      </div>
                      <Switch 
                        checked={notifications.updates} 
                        onCheckedChange={(checked) => setNotifications({...notifications, updates: checked})}
                        className="data-[state=checked]:bg-anime-primary"
                      />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-anime-dark-border flex justify-end">
                    <Button 
                      onClick={handleSaveNotifications}
                      className="bg-anime-primary hover:bg-anime-primary/90"
                    >
                      Save Preferences
                    </Button>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="integrations">
                <h2 className="text-2xl font-bold mb-4">MyAnimeList Integration</h2>
                <div className="space-y-6">
                  <div>
                    <p className="text-anime-text-secondary mb-4">
                      Link your MyAnimeList account to sync your watchlist and ratings.
                    </p>
                    <div className="flex gap-4">
                      <Input 
                        type="text" 
                        placeholder="Your MAL Username"
                        value={malUsername}
                        onChange={(e) => setMalUsername(e.target.value)}
                        className="bg-anime-dark border-anime-dark-border focus:border-anime-primary"
                      />
                      <Button 
                        onClick={handleSaveMAL}
                        className="bg-anime-primary hover:bg-anime-primary/90"
                      >
                        Link Account
                      </Button>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-anime-dark-border">
                    <h3 className="text-lg font-medium mb-4">Sync Options</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Auto-sync with MAL</p>
                          <p className="text-sm text-anime-text-secondary">Automatically keep your watchlist in sync with MyAnimeList</p>
                        </div>
                        <Switch className="data-[state=checked]:bg-anime-primary" />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Sync Ratings</p>
                          <p className="text-sm text-anime-text-secondary">Sync your anime ratings between platforms</p>
                        </div>
                        <Switch className="data-[state=checked]:bg-anime-primary" />
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="appearance">
                <h2 className="text-2xl font-bold mb-4">Appearance Settings</h2>
                <div className="space-y-6">
                  <div>
                    <p className="font-medium mb-2">Theme</p>
                    <div className="flex items-center gap-4">
                      <ThemeToggle />
                    </div>
                  </div>
                  
                  <div>
                    <p className="font-medium mb-4">Display Preferences</p>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Compact View</p>
                          <p className="text-sm text-anime-text-secondary">Display more anime cards per row</p>
                        </div>
                        <Switch className="data-[state=checked]:bg-anime-primary" />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Show Ratings</p>
                          <p className="text-sm text-anime-text-secondary">Display anime ratings on cards</p>
                        </div>
                        <Switch defaultChecked className="data-[state=checked]:bg-anime-primary" />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Autoplay Trailers</p>
                          <p className="text-sm text-anime-text-secondary">Automatically play anime trailers on the details page</p>
                        </div>
                        <Switch defaultChecked className="data-[state=checked]:bg-anime-primary" />
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Settings;
