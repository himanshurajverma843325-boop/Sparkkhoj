import { useState, useEffect } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { LeaderboardTable } from '@/components/leaderboard/LeaderboardTable';
import { Trophy, TrendingUp, Users, Filter } from 'lucide-react';

const LeaderboardPage = () => {
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filters state
  const [filterLevel, setFilterLevel] = useState('national'); // national, state, district
  const [region, setRegion] = useState('');

  useEffect(() => {
    const fetchLeaderboard = async () => {
      setLoading(true);
      try {
        // Build query URL based on filters
        let url = 'http://127.0.0.1:5000/leaderboard?level=' + filterLevel;
        if (region) {
          url += `&region=${encodeURIComponent(region)}`;
        }

        const response = await fetch(url);
        const data = await response.json();
        setLeaders(data);
      } catch (error) {
        console.error("Error fetching leaderboard:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, [filterLevel, region]); // Re-fetch when filters change

  const stats = [
    { label: 'Total Athletes', value: leaders.length > 0 ? `10,${234 + leaders.length}` : '10,234', icon: Users },
    { label: 'States Covered', value: '28', icon: TrendingUp },
    { label: 'Sports Events', value: '3', icon: Trophy },
  ];

  // Helper to handle filter clicks
  const handleFilterChange = (level: string) => {
    setFilterLevel(level);
    if (level === 'national') {
      setRegion('');
    } else {
      // For demo, prompting user. In real app, use a dropdown or user's profile location
      const input = prompt(`Enter ${level} name (e.g., Bihar, Patna):`);
      if (input) setRegion(input);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Page Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/20 rounded-full mb-4">
              <Trophy className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-accent">Live Rankings</span>
            </div>
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              National Leaderboard
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Real-time rankings of athletes across India. Filter by sport, district, state, 
              or national level to see where you stand.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 max-w-xl mx-auto mb-10">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <stat.icon className="w-5 h-5 text-accent" />
                  <span className="font-display text-2xl font-bold text-foreground">
                    {stat.value}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Filter Controls */}
          <div className="flex justify-center gap-4 mb-8">
            <button 
              onClick={() => handleFilterChange('national')}
              className={`px-4 py-2 rounded-full border ${filterLevel === 'national' ? 'bg-accent text-white' : 'bg-card'}`}
            >
              National
            </button>
            <button 
              onClick={() => handleFilterChange('state')}
              className={`px-4 py-2 rounded-full border ${filterLevel === 'state' ? 'bg-accent text-white' : 'bg-card'}`}
            >
              State Level
            </button>
            <button 
              onClick={() => handleFilterChange('district')}
              className={`px-4 py-2 rounded-full border ${filterLevel === 'district' ? 'bg-accent text-white' : 'bg-card'}`}
            >
              District Level
            </button>
          </div>
          {region && <p className="text-center mb-4 text-accent">Showing results for: {region}</p>}

          {/* Leaderboard Table - Passing real data as props */}
          <div className="bg-card rounded-2xl border border-border shadow-xl overflow-hidden">
            {loading ? (
              <div className="p-20 text-center flex flex-col items-center gap-4">
                <div className="w-10 h-10 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
                <p className="text-muted-foreground">Fetching latest rankings...</p>
              </div>
            ) : (
              <LeaderboardTable data={leaders} />
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default LeaderboardPage;