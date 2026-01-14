import { Timer, Ruler, ArrowUpRight, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';

const history = [
  {
    id: 1,
    sport: 'Sprint',
    score: 85,
    date: '2024-06-10',
    trial: 'Trial 1',
    icon: Timer,
  },
  {
    id: 2,
    sport: 'Long Jump',
    score: 78,
    date: '2024-06-08',
    trial: 'Trial 2',
    icon: Ruler,
  },
  {
    id: 3,
    sport: 'Sprint',
    score: 82,
    date: '2024-06-05',
    trial: 'Trial 3',
    icon: Timer,
  },
  {
    id: 4,
    sport: 'High Jump',
    score: 75,
    date: '2024-06-01',
    trial: 'Trial 1',
    icon: ArrowUpRight,
  },
];

export function PerformanceHistory() {
  return (
    <div className="bg-card rounded-xl border border-border shadow-card">
      <div className="p-5 border-b border-border">
        <h3 className="font-display text-lg font-semibold text-foreground">
          Recent Performances
        </h3>
      </div>
      <div className="divide-y divide-border">
        {history.map((item) => (
          <div
            key={item.id}
            className="p-4 flex items-center gap-4 hover:bg-secondary/30 transition-colors"
          >
            <div className={cn(
              "w-10 h-10 rounded-lg flex items-center justify-center",
              item.score >= 80 ? "bg-success/10" : "bg-accent/10"
            )}>
              <item.icon className={cn(
                "w-5 h-5",
                item.score >= 80 ? "text-success" : "text-accent"
              )} />
            </div>
            <div className="flex-1">
              <p className="font-medium text-foreground">{item.sport}</p>
              <p className="text-sm text-muted-foreground">{item.trial}</p>
            </div>
            <div className="text-right">
              <p className={cn(
                "font-display font-bold",
                item.score >= 80 ? "text-success" : "text-accent"
              )}>
                {item.score}
              </p>
              <p className="text-xs text-muted-foreground flex items-center gap-1 justify-end">
                <Calendar className="w-3 h-3" />
                {new Date(item.date).toLocaleDateString('en-IN', { 
                  day: 'numeric', 
                  month: 'short' 
                })}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
