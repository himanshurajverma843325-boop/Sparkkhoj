import { BarChart3, TrendingUp, Trophy, Video, Target, Award } from 'lucide-react';
import { cn } from '@/lib/utils';

const stats = [
  {
    label: 'Total Uploads',
    value: '12',
    change: '+3 this week',
    icon: Video,
    trend: 'up',
  },
  {
    label: 'Best Score',
    value: '85',
    change: 'Sprint',
    icon: Trophy,
    trend: 'stable',
  },
  {
    label: 'Current Rank',
    value: '#24',
    change: 'State Level',
    icon: Award,
    trend: 'up',
  },
  {
    label: 'Avg. Improvement',
    value: '+8%',
    change: 'Last 30 days',
    icon: TrendingUp,
    trend: 'up',
  },
];

export function AthleteStats() {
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
