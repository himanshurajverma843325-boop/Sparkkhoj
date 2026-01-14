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
  ArrowUpRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

interface AnalysisResultProps {
  sport: Sport;
}

const mockResults = {
  sprint: {
    score: 82,
    metrics: [
      { label: 'Time', value: '11.4s', icon: Timer },
      { label: 'Speed', value: '8.77 m/s', icon: Timer },
      { label: 'Stride Freq', value: '4.3 Hz', icon: Timer },
      { label: 'Acceleration', value: '7.9 m/s²', icon: Timer },
    ],
    strengths: [
      'Strong starting acceleration',
      'Consistent stride length',
      'Good arm swing technique',
    ],
    improvements: [
      'Work on maintaining speed in final 30m',
      'Hip drive can be more powerful',
      'Slight forward lean detected',
    ],
    tips: [
      'Practice block starts for faster reaction time',
      'Include hill sprints for power development',
      'Focus on breathing rhythm during race',
    ],
  },
  'long-jump': {
    score: 78,
    metrics: [
      { label: 'Distance', value: '5.6m', icon: Ruler },
      { label: 'Approach Speed', value: '9.1 m/s', icon: Timer },
      { label: 'Take-off Angle', value: '21°', icon: ArrowUpRight },
      { label: 'Landing', value: 'Good', icon: CheckCircle },
    ],
    strengths: [
      'Excellent approach run speed',
      'Good height achieved in jump',
      'Strong penultimate step',
    ],
    improvements: [
      'Take-off angle is slightly low (ideal: 22-24°)',
      'Work on hang technique in flight',
      'Landing could be more forward-reaching',
    ],
    tips: [
      'Practice take-off drills on a low box',
      'Strengthen hip flexors for better leg drive',
      'Video analysis from front angle also helps',
    ],
  },
  'high-jump': {
    score: 75,
    metrics: [
      { label: 'Height', value: '1.65m', icon: ArrowUpRight },
      { label: 'Clearance', value: 'Good', icon: CheckCircle },
      { label: 'Body Angle', value: '38°', icon: ArrowUpRight },
      { label: 'Status', value: 'Cleared', icon: Trophy },
    ],
    strengths: [
      'Good curved approach run',
      'Strong take-off from correct foot',
      'Excellent back arch during clearance',
    ],
    improvements: [
      'Approach speed can be increased',
      'Trail leg clearance needs work',
      'Landing position could be safer',
    ],
    tips: [
      'Practice Fosbury Flop drills',
      'Work on core strength for better arch',
      'Study elite jumpers for technique cues',
    ],
  },
};

export function AnalysisResult({ sport }: AnalysisResultProps) {
  const result = mockResults[sport];

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-success';
    if (score >= 70) return 'text-accent';
    if (score >= 50) return 'text-warning';
    return 'text-destructive';
  };

  const getScoreBg = (score: number) => {
    if (score >= 85) return 'from-green-500 to-emerald-500';
    if (score >= 70) return 'from-orange-500 to-amber-500';
    if (score >= 50) return 'from-yellow-500 to-amber-500';
    return 'from-red-500 to-rose-500';
  };

  return (
    <div className="space-y-8">
      {/* Score Header */}
      <div className="text-center">
        <div className="inline-block">
          <div className={cn(
            "w-40 h-40 mx-auto rounded-full bg-gradient-to-br flex items-center justify-center shadow-xl",
            getScoreBg(result.score)
          )}>
            <div className="w-32 h-32 bg-card rounded-full flex items-center justify-center">
              <div>
                <span className={cn("font-display text-5xl font-bold", getScoreColor(result.score))}>
                  {result.score}
                </span>
                <p className="text-sm text-muted-foreground">/ 100</p>
              </div>
            </div>
          </div>
        </div>
        <h3 className="font-display text-2xl font-bold text-foreground mt-6">
          Performance Score
        </h3>
        <p className="text-muted-foreground">
          Based on AI analysis of your {sport.replace('-', ' ')} technique
        </p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {result.metrics.map((metric, index) => (
          <div key={index} className="bg-card rounded-xl p-4 border border-border text-center">
            <metric.icon className="w-6 h-6 text-accent mx-auto mb-2" />
            <p className="font-display text-xl font-bold text-foreground">{metric.value}</p>
            <p className="text-sm text-muted-foreground">{metric.label}</p>
          </div>
        ))}
      </div>

      {/* Feedback Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Strengths */}
        <div className="bg-success/5 border border-success/20 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle className="w-5 h-5 text-success" />
            <h4 className="font-display font-semibold text-foreground">Strengths</h4>
          </div>
          <ul className="space-y-2">
            {result.strengths.map((item, index) => (
              <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                <span className="text-success">•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Improvements */}
        <div className="bg-warning/5 border border-warning/20 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-warning" />
            <h4 className="font-display font-semibold text-foreground">To Improve</h4>
          </div>
          <ul className="space-y-2">
            {result.improvements.map((item, index) => (
              <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                <span className="text-warning">•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Tips */}
        <div className="bg-accent/5 border border-accent/20 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb className="w-5 h-5 text-accent" />
            <h4 className="font-display font-semibold text-foreground">Pro Tips</h4>
          </div>
          <ul className="space-y-2">
            {result.tips.map((item, index) => (
              <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                <span className="text-accent">•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link to="/leaderboard">
          <Button variant="hero" size="lg" className="gap-2">
            <Trophy className="w-5 h-5" />
            View Leaderboard
            <ArrowRight className="w-5 h-5" />
          </Button>
        </Link>
        <Button variant="outline" size="lg" className="gap-2">
          <Share2 className="w-5 h-5" />
          Share Result
        </Button>
        <Button variant="outline" size="lg" className="gap-2">
          <Download className="w-5 h-5" />
          Download Report
        </Button>
      </div>
    </div>
  );
}
