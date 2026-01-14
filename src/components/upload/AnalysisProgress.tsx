import { useEffect, useState } from 'react';
import { AnalysisProgress as AnalysisProgressType } from '@/types/athlete';
import { Progress } from '@/components/ui/progress';
import { Cpu, Scan, BarChart3, CheckCircle, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const stages = [
  { id: 'uploading', label: 'Uploading Video', icon: Loader2 },
  { id: 'detecting', label: 'Detecting Pose', icon: Scan },
  { id: 'analyzing', label: 'Analyzing Metrics', icon: Cpu },
  { id: 'scoring', label: 'Generating Score', icon: BarChart3 },
  { id: 'complete', label: 'Analysis Complete', icon: CheckCircle },
];

interface AnalysisProgressProps {
  onComplete: () => void;
}

export function AnalysisProgress({ onComplete }: AnalysisProgressProps) {
  const [currentStage, setCurrentStage] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          if (currentStage < stages.length - 1) {
            setCurrentStage((s) => s + 1);
            return 0;
          } else {
            clearInterval(interval);
            setTimeout(onComplete, 500);
            return 100;
          }
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 300);

    return () => clearInterval(interval);
  }, [currentStage, onComplete]);

  return (
    <div className="max-w-lg mx-auto space-y-8 text-center">
      {/* Animation */}
      <div className="relative w-32 h-32 mx-auto">
        <div className="absolute inset-0 bg-accent/20 rounded-full animate-ping" />
        <div className="absolute inset-2 bg-accent/30 rounded-full animate-pulse" />
        <div className="absolute inset-4 bg-gradient-sport rounded-full flex items-center justify-center">
          {(() => {
            const StageIcon = stages[currentStage].icon;
            return (
              <StageIcon 
                className={cn(
                  "w-12 h-12 text-accent-foreground",
                  currentStage < stages.length - 1 && "animate-spin"
                )} 
              />
            );
          })()}
        </div>
      </div>

      {/* Stage Info */}
      <div>
        <h3 className="font-display text-2xl font-bold text-foreground mb-2">
          {stages[currentStage].label}
        </h3>
        <p className="text-muted-foreground">
          {currentStage === 0 && "Securely uploading your video..."}
          {currentStage === 1 && "AI is detecting body joints and posture..."}
          {currentStage === 2 && "Calculating speed, distance, and angles..."}
          {currentStage === 3 && "Generating your performance score..."}
          {currentStage === 4 && "Your analysis is ready!"}
        </p>
      </div>

      {/* Progress Bar */}
      <div className="space-y-2">
        <Progress value={Math.min(progress, 100)} className="h-3" />
        <p className="text-sm text-muted-foreground">
          Stage {currentStage + 1} of {stages.length}
        </p>
      </div>

      {/* Stage Steps */}
      <div className="flex justify-center gap-2">
        {stages.map((stage, index) => (
          <div
            key={stage.id}
            className={cn(
              "w-3 h-3 rounded-full transition-all duration-300",
              index < currentStage
                ? "bg-success"
                : index === currentStage
                ? "bg-accent scale-125"
                : "bg-border"
            )}
          />
        ))}
      </div>
    </div>
  );
}
