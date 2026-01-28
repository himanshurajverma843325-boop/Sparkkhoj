import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// --- Imports Check Karein (Inhi paths ki wajah se blank page aata hai) ---
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { VideoUpload } from '@/components/upload/VideoUpload';
import { AnalysisProgress } from '@/components/upload/AnalysisProgress';
import { AnalysisResult } from '@/components/upload/AnalysisResult';
import { AthleteStats } from '@/components/dashboard/AthleteStats';
import { Sport } from '@/types/athlete';

interface HistoryItem {
  id: number;
  name: string;
  score: number;
  sport_type: string;
  timestamp: string;
  feedback?: string;
}

type Step = 'upload' | 'analyzing' | 'result';

const UploadPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>('upload');
  const [selectedSport, setSelectedSport] = useState<Sport>('sprint');
  const [analysisData, setAnalysisData] = useState<{
    id?: number;
    videoUrl: string;
    score: number;
    feedback?: string;
    kneeAngles?: number[];
  } | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isHistoryLoading, setIsHistoryLoading] = useState(false);

  const fetchHistory = async () => {
    setIsHistoryLoading(true);
    const userData = localStorage.getItem('user');
    if (userData) {
      const parsedUser = JSON.parse(userData);
      const userName = parsedUser.username || 'Athlete';

      try {
        const response = await fetch(`http://localhost:5000/dashboard/${userName}`);
        if (response.ok) {
          const dataList = await response.json();
          setHistory(dataList);
        }
      } catch (error) {
        console.error("Failed to fetch history:", error);
      }
    }
    setIsHistoryLoading(false);
  };

  // 1. AUTH GUARD
  useEffect(() => {
    const userSession = localStorage.getItem('user'); 
    if (!userSession) {
      console.log("User not found, redirecting to /auth");
      navigate('/auth'); 
    }
  }, [navigate]);

  const handleAnalysisStart = async (sport: Sport, fitnessFile: File, sportFile: File, athleteName: string) => {
    setSelectedSport(sport);
    setStep('analyzing');

    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const formData = new FormData();
    formData.append('video', sportFile); // Use the sports video for analysis
    formData.append('sport_type', sport);
    formData.append('name', user.username || athleteName);
    formData.append('state', user.state || 'Unknown');
    formData.append('district', user.district || 'Unknown');

    try {
      const response = await fetch('http://localhost:5000/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.status === "Success") {
        setAnalysisData({
          id: data.id,
          videoUrl: `http://localhost:5000/${data.video_url}`,
          score: data.score,
          feedback: data.feedback || "AI Analysis Complete!",
          kneeAngles: data.knee_angles
        });
        setStep('result');
        sessionStorage.setItem('hasUploaded', 'true');
        // Fetch updated history for dashboard stats
        fetchHistory();
      } else {
        alert("Analysis failed: " + data.message);
        setStep('upload');
      }
    } catch (error) {
      console.error("Connection failed:", error);
      alert("Flask server is not running!");
      setStep('upload');
    }
  };

  const handleReset = () => {
    setAnalysisData(null);
    setStep('upload');
  };

  // DEBUG RENDER: Agar imports sahi hain toh ye dikhega
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
                {step === 'upload' && 'Analyze Your Performance'}
                {step === 'analyzing' && 'AI Processing...'}
                {step === 'result' && 'Analysis Results'}
              </h1>
            </div>

            <div className="bg-card rounded-2xl shadow-card p-6 md:p-8 border border-border">
              {step === 'upload' && <VideoUpload onAnalysisStart={handleAnalysisStart} />}
              {step === 'analyzing' && <AnalysisProgress onComplete={() => {}} />}
              {step === 'result' && analysisData && (
                <>
                  <AnalysisResult 
                    id={analysisData.id}
                    sport={selectedSport} 
                    videoUrl={analysisData.videoUrl}
                    score={analysisData.score}
                    feedback={analysisData.feedback}
                    onReset={handleReset}
                  />
                  
                  {/* Knee Angle Visualization Graph */}
                  {analysisData.kneeAngles && analysisData.kneeAngles.length > 0 && (
                    <div className="mt-8 p-6 bg-secondary/10 rounded-xl border border-border">
                      <h3 className="text-lg font-display font-semibold mb-4 text-foreground">Knee Angle Analysis (Range of Motion)</h3>
                      <div className="w-full h-48 flex items-end gap-1 overflow-hidden relative">
                        {/* Simple SVG Line Chart */}
                        <svg className="w-full h-full overflow-visible" preserveAspectRatio="none">
                          <polyline
                            fill="none"
                            stroke="hsl(var(--accent))"
                            strokeWidth="2"
                            points={analysisData.kneeAngles.map((angle, i) => {
                              const x = (i / (analysisData.kneeAngles!.length - 1)) * 100;
                              const y = 100 - ((angle / 180) * 100); // Normalize 0-180 deg to 0-100% height
                              return `${x}%,${y}%`;
                            }).join(' ')}
                          />
                        </svg>
                        {/* Y-Axis Labels */}
                        <div className="absolute top-0 left-0 text-xs text-muted-foreground">180° (Extension)</div>
                        <div className="absolute bottom-0 left-0 text-xs text-muted-foreground">0° (Flexion)</div>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2 text-center">Frame-by-frame knee angle progression</p>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default UploadPage;