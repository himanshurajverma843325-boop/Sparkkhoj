import { useState } from 'react';
import { LeaderboardEntry, Sport } from '@/types/athlete';
import { generateLeaderboard } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { 
  Trophy, 
  Medal,
  TrendingUp, 
  TrendingDown, 
  Minus,
  MapPin,
  ChevronDown
} from 'lucide-react';
import { cn } from '@/lib/utils';

type Level = 'district' | 'state' | 'national';

const sportLabels: Record<Sport, string> = {
  'sprint': 'Sprint (100m/200m)',
  'long-jump': 'Long Jump',
  'high-jump': 'High Jump',
};

const levelLabels: Record<Level, string> = {
  'district': 'District',
  'state': 'State',
  'national': 'National',
};

export function LeaderboardTable() {
  const [sport, setSport] = useState<Sport>('sprint');
  const [level, setLevel] = useState<Level>('national');
  
  const leaderboard = generateLeaderboard(sport, level);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-5 h-5 text-gold" />;
      case 2:
        return <Medal className="w-5 h-5 text-silver" />;
      case 3:
        return <Medal className="w-5 h-5 text-bronze" />;
      default:
        return <span className="text-muted-foreground font-medium">{rank}</span>;
    }
  };

  const getTrendIcon = (trend?: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-success" />;
      case 'down':
        return <TrendingDown className="w-4 h-4 text-destructive" />;
      default:
        return <Minus className="w-4 h-4 text-muted-foreground" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Sport Filter */}
        <div className="flex gap-2 flex-wrap">
          {(Object.keys(sportLabels) as Sport[]).map((s) => (
            <Button
              key={s}
              variant={sport === s ? 'accent' : 'secondary'}
              size="sm"
              onClick={() => setSport(s)}
              className="gap-2"
            >
              {sportLabels[s]}
            </Button>
          ))}
        </div>

        {/* Level Filter */}
        <div className="flex gap-2 sm:ml-auto">
          {(Object.keys(levelLabels) as Level[]).map((l) => (
            <Button
              key={l}
              variant={level === l ? 'default' : 'outline'}
              size="sm"
              onClick={() => setLevel(l)}
            >
              {levelLabels[l]}
            </Button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-card rounded-2xl shadow-card overflow-hidden border border-border">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-secondary/50">
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Rank</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Athlete</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground hidden md:table-cell">Location</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">Score</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">Trend</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((entry, index) => (
                <tr 
                  key={entry.athlete.id}
                  className={cn(
                    "border-t border-border hover:bg-secondary/30 transition-colors",
                    entry.rank <= 3 && "bg-accent/5"
                  )}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center w-10 h-10">
                      {getRankIcon(entry.rank)}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-sport rounded-full flex items-center justify-center text-accent-foreground font-bold">
                        {entry.athlete.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{entry.athlete.name}</p>
                        <p className="text-sm text-muted-foreground">Age: {entry.athlete.age}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 hidden md:table-cell">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">
                        {entry.athlete.location.district}, {entry.athlete.location.state}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={cn(
                      "inline-flex items-center justify-center px-3 py-1 rounded-full font-bold text-sm",
                      entry.score >= 90 ? "bg-success/10 text-success" :
                      entry.score >= 75 ? "bg-accent/10 text-accent" :
                      "bg-secondary text-secondary-foreground"
                    )}>
                      {entry.score}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center">
                      {getTrendIcon(entry.trend)}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
