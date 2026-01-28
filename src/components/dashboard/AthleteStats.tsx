import { BarChart3, TrendingUp, Trophy, Video, Target, Award } from 'lucide-react';
import { cn } from '@/lib/utils';

interface HistoryItem {
  id: number;
  name: string;
  score: number;
  sport_type: string;
  timestamp: string;
  // other fields if needed
}

interface AthleteStatsProps {
  history: HistoryItem[];
  dashboardStats?: { video_count: number; rank: number | null };
}

export function AthleteStats({ history, dashboardStats }: AthleteStatsProps) {
  if (history.length === 0) {
    return (
      <div className="bg-card rounded-xl p-6 border border-border shadow-card text-center">
        <Video className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-foreground mb-2">No Performance Data Yet</h3>
        <p className="text-muted-foreground mb-4">Upload your first video to see your performance stats and track your progress.</p>
        <a href="/upload" className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90">
          <Video className="w-4 h-4" />
          Upload Video
        </a>
      </div>
    );
  }

  const totalUploads = dashboardStats?.video_count || history.length;
  const bestScore = Math.max(...history.map(item => item.score));
  const bestScoreItem = history.find(item => item.score === bestScore);
  const bestScoreSport = bestScoreItem?.sport_type || 'N/A';

  const currentRank = dashboardStats?.rank ? `#${dashboardStats.rank}` : '#N/A';
  const rankChange = 'Global';

  // Calculate avg improvement if more than 1 entry
  let avgImprovement = 'N/A';
  if (history.length > 1) {
    const sorted = history.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
    const improvements = [];
    for (let i = 1; i < sorted.length; i++) {
      improvements.push(sorted[i].score - sorted[i-1].score);
    }
    const avgImp = improvements.reduce((a, b) => a + b, 0) / improvements.length;
    avgImprovement = `${avgImp > 0 ? '+' : ''}${avgImp.toFixed(1)}`;
  }

  const stats = [
    {
      label: 'Total Uploads',
      value: totalUploads.toString(),
      change: 'All time',
      icon: Video,
      trend: 'up',
    },
    {
      label: 'Best Score',
      value: bestScore.toString(),
      change: bestScoreSport,
      icon: Trophy,
      trend: 'stable',
    },
    {
      label: 'Current Rank',
      value: currentRank,
      change: rankChange,
      icon: Award,
      trend: 'up',
    },
    {
      label: 'Avg. Improvement',
      value: avgImprovement,
      change: 'Per upload',
      icon: TrendingUp,
      trend: 'up',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <div
          key={stat.label}
          className="bg-card rounded-xl p-5 border border-border shadow-card"
        >
          <div className="flex items-start justify-between mb-4">
            <div className={cn(
              "w-10 h-10 rounded-lg flex items-center justify-center",
              stat.trend === 'up' ? "bg-success/10" : "bg-accent/10"
            )}>
              <stat.icon className={cn(
                "w-5 h-5",
                stat.trend === 'up' ? "text-success" : "text-accent"
              )} />
            </div>
            {stat.trend === 'up' && (
              <TrendingUp className="w-4 h-4 text-success" />
            )}
          </div>
          <p className="font-display text-2xl font-bold text-foreground mb-1">
            {stat.value}
          </p>
          <p className="text-sm text-muted-foreground">{stat.label}</p>
          <p className="text-xs text-accent mt-1">{stat.change}</p>
        </div>
      ))}
    </div>
  );
}
