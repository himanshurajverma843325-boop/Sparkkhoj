import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { AthleteStats } from '@/components/dashboard/AthleteStats';
import { PerformanceHistory } from '@/components/dashboard/PerformanceHistory';
import { Button } from '@/components/ui/button';
import { Video, Trophy, User, Settings, MapPin, Calendar } from 'lucide-react';

interface HistoryItem {
  id: number;
  name: string;
  score: number;
  sport_type: string;
  timestamp: string;
  feedback?: string;
  // other fields
}

const DashboardPage = () => {
  // --- Dynamic User Logic (Rajesh Kumar ko hatane ke liye) ---
  const [athlete, setAthlete] = useState({
    name: 'Athlete',
    location: 'Loading...',
    sports: ['Sprint'],
    joinDate: new Date().toISOString(),
  });
  const [history, setHistory] = useState<HistoryItem[]>([]); // Store past performance
  const [dashboardStats, setDashboardStats] = useState<{video_count: number, rank: number | null} | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchAthleteData = async () => {
      const userData = localStorage.getItem('user');
      const parsedUser = userData ? JSON.parse(userData) : {};
      const userName = parsedUser.username || 'Athlete';

      try {
        // 1. Fetch latest profile data (using dashboard route which returns list by name)
        const response = await fetch(`http://localhost:5000/dashboard/${userName}`);
        if (response.ok) {
          const data = await response.json();

          if (data.history.length > 0) {
            const latest = data.history[0]; // First item is latest due to ORDER BY id DESC
            setAthlete({
                name: latest.name || 'Athlete',
                location: `${latest.district || 'Unknown'}, ${latest.state || 'Unknown'}`,
                sports: [latest.sport_type || 'Sprint'],
                joinDate: latest.timestamp || new Date().toISOString(),
            });
            setHistory(data.history); // Save full history
          }
          setDashboardStats(data.stats);
        }
      } catch (error) {
        console.error("Failed to fetch athlete data:", error);
      }
      setIsLoading(false);
    };

    fetchAthleteData();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Profile Header */}
          <div className="bg-gradient-hero rounded-2xl p-6 md:p-8 mb-8 border border-white/10 shadow-xl">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="w-20 h-20 md:w-24 md:h-24 bg-gradient-sport rounded-2xl flex items-center justify-center shadow-2xl">
                <span className="font-display text-3xl md:text-4xl font-bold text-accent-foreground">
                  {athlete.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="flex-1">
                <h1 className="font-display text-2xl md:text-3xl font-bold text-primary-foreground mb-2">
                  {athlete.name}
                </h1>
                <div className="flex flex-wrap gap-4 text-primary-foreground/70 text-sm">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {athlete.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    Joined {new Date(athlete.joinDate).toLocaleDateString('en-IN', { 
                      month: 'short', 
                      year: 'numeric' 
                    })}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                  {athlete.sports.map((sport) => (
                    <span 
                      key={sport}
                      className="px-3 py-1 bg-primary-foreground/10 text-primary-foreground text-sm rounded-full border border-white/5"
                    >
                      {sport}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex gap-3">
                <Link to="/upload">
                  <Button variant="hero" className="gap-2 bg-white text-black hover:bg-white/90">
                    <Video className="w-4 h-4" />
                    New Upload
                  </Button>
                </Link>
                <Button variant="outline" className="text-white border-white/20 hover:bg-white/10">
                  <Settings className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="mb-8">
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              Your Real-time Performance
            </h2>
            <AthleteStats history={history} dashboardStats={dashboardStats} />
          </div>

          {/* Quick Actions & History */}
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                Analysis History
              </h2>
              
              {/* Score Progress Graph */}
              {history.length > 1 && (
                <div className="bg-card rounded-xl border border-border p-6 mb-6">
                  <h3 className="text-sm font-semibold text-muted-foreground mb-4">Score Progression</h3>
                  <div className="w-full h-48 flex items-end gap-2 overflow-hidden relative px-2">
                    <svg className="w-full h-full overflow-visible" preserveAspectRatio="none">
                      {/* Grid Lines */}
                      <line x1="0" y1="0%" x2="100%" y2="0%" stroke="currentColor" strokeOpacity="0.1" strokeDasharray="4" />
                      <line x1="0" y1="50%" x2="100%" y2="50%" stroke="currentColor" strokeOpacity="0.1" strokeDasharray="4" />
                      <line x1="0" y1="100%" x2="100%" y2="100%" stroke="currentColor" strokeOpacity="0.1" />
                      
                      {/* Trend Line */}
                      <polyline
                        fill="none"
                        stroke="hsl(var(--accent))"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        points={[...history].reverse().map((item: HistoryItem, i, arr) => {
                          const x = (i / (arr.length - 1)) * 100;
                          const y = 100 - item.score; // Invert because SVG 0 is top
                          return `${x}%,${y}%`;
                        }).join(' ')}
                      />
                    </svg>
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground mt-2">
                    <span>First Upload</span>
                    <span>Latest</span>
                  </div>
                </div>
              )}

              {/* Pass real history data to component or render list here */}
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                {history.length === 0 ? (
                  <p className="p-6 text-muted-foreground">No analysis history found.</p>
                ) : (
                  <div className="divide-y divide-border">
                    {history.map((item: HistoryItem, idx) => (
                      <div key={idx} className="p-4 flex justify-between items-center hover:bg-secondary/20">
                        <div>
                          <p className="font-bold">{item.sport_type}</p>
                          <p className="text-xs text-muted-foreground">{new Date(item.timestamp).toLocaleDateString()}</p>
                          {item.feedback && (
                            <p className="text-xs text-accent mt-1 italic">"{item.feedback}"</p>
                          )}
                        </div>
                        <div className="text-accent font-bold text-xl">{item.score}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                Quick Actions
              </h2>
              <div className="space-y-3">
                <Link to="/upload" className="block">
                  <Button variant="outline" className="w-full justify-start gap-3 h-auto py-4 bg-card/50 hover:bg-accent/5 transition-all border-border/50">
                    <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                      <Video className="w-5 h-5 text-accent" />
                    </div>
                    <div className="text-left">
                      <p className="font-medium">Upload New Video</p>
                      <p className="text-sm text-muted-foreground">AI Motion Analysis</p>
                    </div>
                  </Button>
                </Link>
                <Link to="/leaderboard" className="block">
                  <Button variant="outline" className="w-full justify-start gap-3 h-auto py-4 bg-card/50 hover:bg-accent/5 transition-all border-border/50">
                    <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                      <Trophy className="w-5 h-5 text-accent" />
                    </div>
                    <div className="text-left">
                      <p className="font-medium">View Leaderboard</p>
                      <p className="text-sm text-muted-foreground">Check your ranking</p>
                    </div>
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default DashboardPage;