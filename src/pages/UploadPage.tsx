import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { VideoUpload } from '@/components/upload/VideoUpload';
import { AnalysisProgress } from '@/components/upload/AnalysisProgress';
import { AnalysisResult } from '@/components/upload/AnalysisResult';
import { Sport } from '@/types/athlete';

type Step = 'upload' | 'analyzing' | 'result';

const UploadPage = () => {
  const [step, setStep] = useState<Step>('upload');
  const [selectedSport, setSelectedSport] = useState<Sport>('sprint');

  const handleAnalysisStart = (sport: Sport, file: File) => {
    setSelectedSport(sport);
    setStep('analyzing');
  };

  const handleAnalysisComplete = () => {
    setStep('result');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            {/* Page Header */}
            <div className="text-center mb-10">
              <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
                {step === 'upload' && 'Upload Your Performance'}
                {step === 'analyzing' && 'Analyzing Your Performance'}
                {step === 'result' && 'Your Analysis Results'}
              </h1>
              <p className="text-muted-foreground">
                {step === 'upload' && 'Record or upload your video for AI-powered analysis'}
                {step === 'analyzing' && 'Our AI is processing your video...'}
                {step === 'result' && 'Here\'s how you performed'}
              </p>
            </div>

            {/* Content */}
            <div className="bg-card rounded-2xl shadow-card p-6 md:p-8 border border-border">
              {step === 'upload' && (
                <VideoUpload onAnalysisStart={handleAnalysisStart} />
              )}
              {step === 'analyzing' && (
                <AnalysisProgress onComplete={handleAnalysisComplete} />
              )}
              {step === 'result' && (
                <AnalysisResult sport={selectedSport} />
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
