import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// --- Imports Check Karein (Inhi paths ki wajah se blank page aata hai) ---
import { Header } from '@/components/layout/Header'; 
import { Footer } from '@/components/layout/Footer';
import { VideoUpload } from '@/components/upload/VideoUpload';
import { AnalysisProgress } from '@/components/upload/AnalysisProgress';
import { AnalysisResult } from '@/components/upload/AnalysisResult';
import { Sport } from '@/types/athlete';

type Step = 'upload' | 'analyzing' | 'result';

const UploadPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>('upload');
  const [selectedSport, setSelectedSport] = useState<Sport>('sprint');
  const [analysisData, setAnalysisData] = useState<{
    videoUrl: string;
    score: number;
    feedback?: string;
  } | null>(null);

  // 1. AUTH GUARD
  useEffect(() => {
    const userSession = localStorage.getItem('user'); 
    if (!userSession) {
      console.log("User not found, redirecting to /auth");
      navigate('/auth'); 
    }
  }, [navigate]);

  const handleAnalysisStart = async (sport: Sport, file: File) => {
    setSelectedSport(sport);
    setStep('analyzing');

    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const formData = new FormData();
    formData.append('video', file);
    formData.append('sport_type', sport);
    formData.append('name', user.name || 'Anonymous Athlete');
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
          videoUrl: `http://localhost:5000/${data.video_url}`, 
          score: data.score,
          feedback: data.feedback || "AI Analysis Complete!"
        });
        setStep('result');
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
                <AnalysisResult 
                  sport={selectedSport} 
                  videoUrl={analysisData.videoUrl}
                  score={analysisData.score}
                  onReset={handleReset}
                />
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