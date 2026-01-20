import { useState, useEffect } from 'react';
import { Sport } from '@/types/athlete';
import { Button } from '@/components/ui/button';
import { 
  Trophy, 
  Medal,
  MapPin,
  Loader2,
  Filter
} from 'lucide-react';
import { cn } from '@/lib/utils';

const sportLabels: Record<Sport, string> = {
  'sprint': 'Sprint',
  'long-jump': 'Long Jump',
  'high-jump': 'High Jump',
};

export function LeaderboardTable() {
  const [sport, setSport] = useState<Sport>('sprint');
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter States
  const [states, setStates] = useState<string[]>([]);
  const [districts, setDistricts] = useState<string[]>([]);
  const [selectedState, setSelectedState] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');

  // 1. Initial Load: States fetch karna
  useEffect(() => {
    fetch('http://localhost:5000/states')
      .then(res => res.json())
      .then(data => setStates(data))
      .catch(err => console.error("States loading error:", err));
  }, []);

  // 2. State badalne par Districts fetch karna
  useEffect(() => {
    if (selectedState) {
      fetch(`http://localhost:5000/districts/${selectedState}`)
        .then(res => res.json())
        .then(data => setDistricts(data))
        .catch(err => console.error("Districts loading error:", err));
    } else {
      setDistricts([]);
    }
    setSelectedDistrict('');
  }, [selectedState]);

  // 3. Leaderboard Data fetch karna (Filters ke saath)
  useEffect(() => {
    const fetchLeaderboard = async () => {
      setLoading(true);
      try {
        const url = `http://localhost:5000/leaderboard?sport=${sport}&state=${selectedState}&district=${selectedDistrict}`;
        const response = await fetch(url);
        const data = await response.json();
        setLeaderboard(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Leaderboard fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, [sport, selectedState, selectedDistrict]);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Trophy className="w-5 h-5 text-yellow-500" />;
      case 2: return <Medal className="w-5 h-5 text-gray-400" />;
      case 3: return <Medal className="w-5 h-5 text-amber-600" />;
      default: return <span className="text-muted-foreground font-medium">{rank}</span>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Filters Section */}
      <div className="bg-secondary/20 p-6 rounded-2xl border border-border space-y-4">
        <div className="flex items-center gap-2 mb-2 text-accent font-semibold text-sm uppercase tracking-wider">
          <Filter className="w-4 h-4" /> Filter Talent
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <select 
            className="bg-background border border-border p-3 rounded-xl outline-none focus:ring-2 ring-accent"
            value={sport}
            onChange={(e) => setSport(e.target.value as Sport)}
          >
            {Object.entries(sportLabels).map(([id, label]) => (
              <option key={id} value={id}>{label}</option>
            ))}
          </select>

          <select 
            className="bg-background border border-border p-3 rounded-xl outline-none focus:ring-2 ring-accent"
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
          >
            <option value="">All States</option>
            {states.map(s => <option key={s} value={s}>{s}</option>)}
          </select>

          <select 
            disabled={!selectedState}
            className="bg-background border border-border p-3 rounded-xl outline-none focus:ring-2 ring-accent disabled:opacity-50"
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
          >
            <option value="">All Districts</option>
            {districts.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-card rounded-2xl shadow-card overflow-hidden border border-border">
        {loading ? (
          <div className="p-20 text-center flex flex-col items-center justify-center gap-4">
            <Loader2 className="w-10 h-10 text-accent animate-spin" />
            <p className="text-muted-foreground">Searching for top athletes...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-secondary/50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-bold">Rank</th>
                  <th className="px-6 py-4 text-left text-sm font-bold">Athlete</th>
                  <th className="px-6 py-4 text-left text-sm font-bold hidden md:table-cell">Location</th>
                  <th className="px-6 py-4 text-center text-sm font-bold">AI Score</th>
                  <th className="px-6 py-4 text-center text-sm font-bold">Action</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.length > 0 ? (
                  leaderboard.map((athlete, index) => (
                    <tr key={index} className="border-t border-border hover:bg-accent/5 transition-colors">
                      <td className="px-6 py-4 text-center">{getRankIcon(index + 1)}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-white font-bold">
                            {athlete.name?.charAt(0) || "A"}
                          </div>
                          <div>
                            <p className="font-bold text-foreground">{athlete.name}</p>
                            <p className="text-[10px] uppercase text-muted-foreground">{athlete.sport_type}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 hidden md:table-cell text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-accent" />
                          {athlete.district}, {athlete.state}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="bg-accent/10 text-accent font-black px-4 py-1 rounded-full text-sm">
                          {athlete.score}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <Button variant="ghost" size="sm" className="text-accent">View Clip</Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="p-20 text-center text-muted-foreground italic">
                      No athletes found in this location.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}