import { Sport } from '@/types/athlete';
import { Button } from '@/components/ui/button';
import { 
  CheckCircle, 
  AlertTriangle, 
  Lightbulb, 
  Trophy, 
  Share2, 
  Download,
  ArrowRight,
  Timer,
  Ruler,
  ArrowUpRight,
  RefreshCw
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

// Props ko update kiya taaki real data aa sake
interface AnalysisResultProps {
  sport: Sport;
  videoUrl?: string; // Backend se aayi video ka URL
  score?: number;    // AI ka diya hua real score
  onReset?: () => void;
}

const mockResults = {
  sprint: {
    metrics: [
      { label: 'Speed', value: '8.77 m/s', icon: Timer },
      { label: 'Stride Freq', value: '4.3 Hz', icon: Timer },
      { label: 'Acceleration', value: '7.9 m/s²', icon: Timer },
    ],
    strengths: ['Strong starting acceleration', 'Good arm swing technique'],
    improvements: ['Hip drive can be more powerful', 'Slight forward lean detected'],
    tips: ['Practice block starts', 'Focus on breathing rhythm'],
  },
  // ... baaki sports ka mock data yahan rahega tips ke liye
};

export function AnalysisResult({ sport, videoUrl, score, onReset }: AnalysisResultProps) {
  // Agar backend se score aaya hai toh wo use karein, nahi toh mock
  const finalScore = score || 0;
  const result = mockResults[sport as keyof typeof mockResults] || mockResults.sprint;

  const getScoreColor = (s: number) => {
    if (s >= 85) return 'text-success';
    if (s >= 70) return 'text-accent';
    if (s >= 50) return 'text-warning';
    return 'text-destructive';
  };

  const getScoreBg = (s: number) => {
    if (s >= 85) return 'from-green-500 to-emerald-500';
    if (s >= 70) return 'from-orange-500 to-amber-500';
    if (s >= 50) return 'from-yellow-500 to-amber-500';
    return 'from-red-500 to-rose-500';
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Real AI Video Display */}
      <div className="relative aspect-video rounded-2xl overflow-hidden bg-black border-4 border-accent/20 shadow-2xl group">
        {videoUrl ? (
          <video 
            src={videoUrl} 
            controls 
            autoPlay 
            loop 
            className="w-full h-full object-contain"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            Video not found
          </div>
        )}
        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
          <p className="text-xs text-white/70 uppercase tracking-widest">AI Analysis Live</p>
        </div>
      </div>

      {/* Score Header */}
      <div className="text-center">
        <div className="inline-block">
          <div className={cn(
            "w-36 h-36 mx-auto rounded-full bg-gradient-to-br flex items-center justify-center shadow-xl p-1",
            getScoreBg(finalScore)
          )}>
            <div className="w-full h-full bg-card rounded-full flex items-center justify-center">
              <div>
                <span className={cn("font-display text-5xl font-bold", getScoreColor(finalScore))}>
                  {finalScore}
                </span>
                <p className="text-xs text-muted-foreground">/ 100</p>
              </div>
            </div>
          </div>
        </div>
        <h3 className="font-display text-2xl font-bold text-foreground mt-4">
          AI Performance Score
        </h3>
      </div>

      {/* Real Metrics + Mock Details */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-success/5 border border-success/20 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle className="w-5 h-5 text-success" />
            <h4 className="font-display font-semibold">Strengths</h4>
          </div>
          <ul className="space-y-2">
            {result.strengths.map((item, i) => (
              <li key={i} className="text-sm text-muted-foreground flex gap-2">
                <span className="text-success">•</span> {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-warning/5 border border-warning/20 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-warning" />
            <h4 className="font-display font-semibold">To Improve</h4>
          </div>
          <ul className="space-y-2">
            {result.improvements.map((item, i) => (
              <li key={i} className="text-sm text-muted-foreground flex gap-2">
                <span className="text-warning">•</span> {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-accent/5 border border-accent/20 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb className="w-5 h-5 text-accent" />
            <h4 className="font-display font-semibold">AI Pro Tips</h4>
          </div>
          <ul className="space-y-2">
            {result.tips.map((item, i) => (
              <li key={i} className="text-sm text-muted-foreground flex gap-2">
                <span className="text-accent">•</span> {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
        <Button onClick={onReset} variant="outline" size="lg" className="gap-2">
          <RefreshCw className="w-5 h-5" /> Try Again
        </Button>
        <Link to="/leaderboard">
          <Button variant="hero" size="lg" className="gap-2">
            <Trophy className="w-5 h-5" /> Leaderboard <ArrowRight className="w-5 h-5" />
          </Button>
        </Link>
        <Button variant="outline" size="lg" className="gap-2">
          <Share2 className="w-5 h-5" /> Share
        </Button>
      </div>
    </div>
  );
}