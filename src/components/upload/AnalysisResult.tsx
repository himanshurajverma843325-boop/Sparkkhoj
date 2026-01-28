import { useState, useEffect } from 'react';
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
  RefreshCw,
  User,
  SplitSquareHorizontal
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';
import { CompareAnalysis } from '@/components/layout/CompareAnalysis';

// Props ko update kiya taaki real data aa sake
interface AnalysisResultProps {
  id?: number;
  sport: Sport;
  videoUrl?: string; // Backend se aayi video ka URL
  score?: number;    // AI ka diya hua real score
  feedback?: string; // Existing feedback
  aiAnalysis?: {     // New prop for AI feedback
    strengths: string[];
    improvements: string[];
  };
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

export function AnalysisResult({ id, sport, videoUrl, score, feedback: initialFeedback, aiAnalysis, onReset }: AnalysisResultProps) {
  const finalScore = score || 0;
  const mockData = mockResults[sport as keyof typeof mockResults] || mockResults.sprint;
  const [feedback, setFeedback] = useState(initialFeedback || '');
  const [isSaving, setIsSaving] = useState(false);
  const [showCompare, setShowCompare] = useState(false);
  const [proVideo, setProVideo] = useState<string>('');

  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const isCoach = user.role === 'coach';

  useEffect(() => {
    if (showCompare && !proVideo) {
      fetch(`http://localhost:5000/pro-video/${sport}`)
        .then(res => res.json())
        .then(data => setProVideo(data.video_path || ''))
        .catch(err => console.error(err));
    }
  }, [showCompare, sport, proVideo]);

  const handleShare = async () => {
    const shareUrl = id ? `${window.location.origin}/athlete/${id}` : window.location.href;
    const shareData = {
      title: 'My SparkKhoj Score',
      text: `I just scored ${finalScore}/100 in ${sport} analysis on SparkKhoj! Check it out.`,
      url: shareUrl,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(`${shareData.title}\n${shareData.text}`);
        alert('Score copied to clipboard!');
      }
    } catch (err) {
      console.error('Error sharing:', err);
    }
  };

  const handleDownload = async () => {
    if (!videoUrl) return;
    try {
      // Fetch blob to force download instead of playing
      const response = await fetch(videoUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `sparkkhoj-analysis-${sport}.mp4`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Download failed:', error);
      // Fallback
      window.open(videoUrl, '_blank');
    }
  };

  const saveFeedback = async () => {
    if (!id || !feedback) return;
    setIsSaving(true);
    try {
      await fetch(`http://localhost:5000/feedback/${id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ feedback }),
      });
      alert('Coach feedback saved successfully!');
      setFeedback('');
    } catch (error) {
      console.error('Error saving feedback:', error);
    } finally {
      setIsSaving(false);
    }
  };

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
      {!showCompare ? (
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
      ) : (
        <CompareAnalysis 
          userVideoUrl={videoUrl || ''} 
          // Placeholder for pro video - in production, fetch based on sport
          proVideoUrl={proVideo || "/static/videos/pro_sprint.mp4"} 
        />
      )}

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
            {(aiAnalysis?.strengths || mockData.strengths).map((item, i) => (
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
            {(aiAnalysis?.improvements || mockData.improvements).map((item, i) => (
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
            {mockData.tips.map((item, i) => (
              <li key={i} className="text-sm text-muted-foreground flex gap-2">
                <span className="text-accent">•</span> {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Coach Feedback Section */}
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <User className="w-5 h-5 text-primary" />
          <h4 className="font-display font-semibold text-lg">Coach's Feedback</h4>
        </div>
        
        {isCoach ? (
          <>
            <textarea
              className="w-full p-3 rounded-lg bg-secondary/50 border border-border focus:ring-2 focus:ring-accent outline-none min-h-[100px]"
              placeholder="Enter technical observations or advice for the athlete..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
            />
            <div className="flex justify-end mt-3">
              <Button onClick={saveFeedback} disabled={!feedback || isSaving} size="sm">
                {isSaving ? 'Saving...' : 'Save Feedback'}
              </Button>
            </div>
          </>
        ) : (
          <div className="p-4 bg-secondary/30 rounded-lg min-h-[60px] text-muted-foreground italic">
            {feedback || "No coach feedback yet."}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
        <Link to="/dashboard">
          <Button variant="hero" size="lg" className="gap-2">
            <User className="w-5 h-5" /> View Dashboard <ArrowRight className="w-5 h-5" />
          </Button>
        </Link>
        <Button onClick={() => setShowCompare(!showCompare)} variant="outline" size="lg" className="gap-2">
          <SplitSquareHorizontal className="w-5 h-5" /> {showCompare ? "Close Comparison" : "Compare with Pro"}
        </Button>
        <Link to="/leaderboard">
          <Button variant="outline" size="lg" className="gap-2">
            <Trophy className="w-5 h-5" /> Leaderboard <ArrowRight className="w-5 h-5" />
          </Button>
        </Link>
        <Button onClick={onReset} variant="outline" size="lg" className="gap-2">
          <RefreshCw className="w-5 h-5" /> Try Again
        </Button>
        <Button variant="outline" size="lg" className="gap-2" onClick={handleShare}>
          <Share2 className="w-5 h-5" /> Share Profile
        </Button>
        <Button variant="outline" size="lg" className="gap-2" onClick={handleDownload}>
          <Download className="w-5 h-5" /> Download
        </Button>
      </div>
    </div>
  );
}