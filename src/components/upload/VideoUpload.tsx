import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Sport } from '@/types/athlete';
import { 
  Upload, Video, Camera, CheckCircle, AlertCircle, Timer, Ruler, 
  ArrowUpRight, Play, X, StopCircle, Dumbbell, Trophy, Activity
} from 'lucide-react';
import { cn } from '@/lib/utils';

const sports: { id: Sport; label: string; icon: any }[] = [
  { id: 'sprint', label: 'Sprint (100m/200m)', icon: Timer },
  { id: 'long-jump', label: 'Long Jump', icon: Ruler },
  { id: 'high-jump', label: 'High Jump', icon: ArrowUpRight },
  { id: 'cricket', label: 'Cricket Bowling', icon: Activity },
];

interface VideoUploadProps {
  onAnalysisStart: (sport: Sport, fitnessFile: File, sportFile: File, athleteName: string) => void;
}

export function VideoUpload({ onAnalysisStart }: VideoUploadProps) {
  // --- EXISTING STATES ---
  const [selectedSport, setSelectedSport] = useState<Sport>('sprint');
  const [trialNumber, setTrialNumber] = useState(1);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  
  // --- NEW STATES FOR FITNESS LOGIC ---
  const [currentStep, setCurrentStep] = useState<'fitness' | 'sports'>('fitness');
  const [fitnessFile, setFitnessFile] = useState<File | null>(null);
  const [sportFile, setSportFile] = useState<File | null>(null);
  
  const inputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const username = user.username || 'Athlete';

  // --- CAMERA LOGIC ---
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 1280, height: 720, facingMode: "user" }, 
        audio: true 
      });
      streamRef.current = stream;
      setIsCameraActive(true);
      setTimeout(() => {
        if (videoRef.current) videoRef.current.srcObject = stream;
      }, 100);

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'video/mp4' });
        const file = new File([blob], `${currentStep}_record_${Date.now()}.mp4`, { type: 'video/mp4' });
        
        if (currentStep === 'fitness') setFitnessFile(file);
        else setSportFile(file);

        setVideoPreview(URL.createObjectURL(file));
        stopCameraTracks();
      };
    } catch (err) {
      alert("Camera access denied!");
      setIsCameraActive(false);
    }
  };

  const stopCameraTracks = () => {
    if (streamRef.current) streamRef.current.getTracks().forEach(track => track.stop());
    setIsCameraActive(false);
    setIsRecording(false);
  };

  const handleStartWithCountdown = () => setCountdown(3);

  useEffect(() => {
    if (countdown === null) return;
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      chunksRef.current = [];
      mediaRecorderRef.current?.start();
      setIsRecording(true);
      setCountdown(null);
    }
  }, [countdown]);

  const stopRecording = () => mediaRecorderRef.current?.stop();

  const handleFile = (file: File) => {
    if (file && file.type.startsWith('video/')) {
      if (currentStep === 'fitness') setFitnessFile(file);
      else setSportFile(file);
      setVideoPreview(URL.createObjectURL(file));
    }
  };

  const resetCurrentVideo = () => {
    if (currentStep === 'fitness') setFitnessFile(null);
    else setSportFile(null);
    setVideoPreview(null);
  };

  // Step transition logic
  const proceedToSportsUpload = () => {
    setVideoPreview(null);
    setCurrentStep('sports');
  };

  return (
    <div className="space-y-8">
      {/* --- NEW STEPPER UI --- */}
      <div className="flex items-center justify-center gap-4 mb-6">
        <div className={cn("flex items-center gap-2 px-5 py-2.5 rounded-2xl font-bold transition-all", 
          currentStep === 'fitness' ? "bg-accent text-white shadow-lg" : "bg-green-500/20 text-green-500")}>
          <Dumbbell className="w-5 h-5" /> 1. Fitness Test {currentStep === 'sports' && "✓"}
        </div>
        <div className="w-12 h-0.5 bg-border" />
        <div className={cn("flex items-center gap-2 px-5 py-2.5 rounded-2xl font-bold transition-all", 
          currentStep === 'sports' ? "bg-accent text-white shadow-lg" : "bg-secondary text-muted-foreground")}>
          <Trophy className="w-5 h-5" /> 2. Sports Analysis
        </div>
      </div>

      {/* Fitness Instructions (Only shown in Step 1) */}
      {currentStep === 'fitness' && !isCameraActive && !videoPreview && (
        <div className="bg-accent/10 p-6 rounded-3xl border border-accent/20 animate-in fade-in zoom-in duration-300">
          <h3 className="text-lg font-bold flex items-center gap-2 mb-4 text-accent uppercase tracking-tighter">
            <AlertCircle className="w-5 h-5" /> Mandatory Fitness Drills
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="p-4 bg-card rounded-2xl border border-border">
              <p className="font-bold text-accent mb-1">Sprint:</p> 15 Full Squats in 30s.
            </div>
            <div className="p-4 bg-card rounded-2xl border border-border">
              <p className="font-bold text-accent mb-1">Long Jump:</p> 10 High Knees + Burpees.
            </div>
            <div className="p-4 bg-card rounded-2xl border border-border">
              <p className="font-bold text-accent mb-1">High Jump:</p> 10 Vertical Jump Squats.
            </div>
          </div>
        </div>
      )}

      {/* --- SPORTS SELECTION (Only shown in Step 2) --- */}
      {currentStep === 'sports' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in slide-in-from-right duration-500">
          <div>
            <label className="block text-sm font-semibold mb-3 uppercase tracking-wider">Select Sport</label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {sports.map((sport) => (
                <button key={sport.id} onClick={() => setSelectedSport(sport.id)} className={cn("flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all", selectedSport === sport.id ? "border-accent bg-accent/5" : "border-border bg-card")}>
                  <sport.icon className={cn("w-6 h-6", selectedSport === sport.id ? "text-accent" : "text-muted-foreground")} />
                  <span className="text-[10px] font-bold uppercase">{sport.label}</span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-3 uppercase tracking-wider">Attempt</label>
            <div className="flex gap-2">
              {[1, 2, 3].map((num) => (
                <Button key={num} variant={trialNumber === num ? 'accent' : 'outline'} className="rounded-xl px-5 h-12 font-bold" onClick={() => setTrialNumber(num)}>Trial {num}</Button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* --- MAIN UPLOAD/CAMERA AREA (Existing Logic) --- */}
      <div>
        <label className="block text-sm font-semibold mb-3 uppercase tracking-wider">
          {currentStep === 'fitness' ? "Capture Fitness Drill" : `Capture ${selectedSport} Performance`}
        </label>
        
        {isCameraActive ? (
          <div className="relative rounded-3xl overflow-hidden bg-black border-4 border-accent/20">
            <video ref={videoRef} autoPlay muted playsInline className="w-full aspect-video object-cover" />
            {countdown !== null && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-10">
                <span className="text-white text-9xl font-black animate-bounce">{countdown}</span>
              </div>
            )}
            <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-4 z-20">
              {!isRecording && countdown === null ? (
                <Button onClick={handleStartWithCountdown} className="bg-accent text-white rounded-full h-16 px-8 font-bold">Start Ready</Button>
              ) : isRecording ? (
                <Button onClick={stopRecording} variant="destructive" className="rounded-full h-16 px-8 font-bold animate-pulse">Stop Recording</Button>
              ) : null}
              <Button variant="outline" onClick={stopCameraTracks} className="bg-black/50 text-white h-16 px-8 rounded-full">Cancel</Button>
            </div>
          </div>
        ) : !videoPreview ? (
          <div className="relative border-4 border-dashed rounded-3xl p-12 text-center border-border hover:border-accent/50 transition-all">
            <input 
              ref={inputRef} type="file" accept="video/*" 
              onChange={(e) => e.target.files && handleFile(e.target.files[0])} 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-0" 
            />
            <div className="flex flex-col items-center gap-5 relative z-10 pointer-events-none">
              <div className="w-20 h-20 bg-accent/10 rounded-3xl flex items-center justify-center">
                <Upload className="w-10 h-10 text-accent" />
              </div>
              <div className="space-y-1">
                <p className="text-lg font-bold">Drop video or select mode</p>
                <p className="text-sm text-muted-foreground">Step: {currentStep.toUpperCase()}</p>
              </div>
              <div className="flex gap-4 pointer-events-auto">
                <Button variant="outline" className="h-12 px-6 rounded-xl font-bold" onClick={(e) => { e.preventDefault(); e.stopPropagation(); inputRef.current?.click(); }}>
                  <Video className="w-4 h-4 mr-2" /> Upload File
                </Button>
                <Button variant="accent" className="h-12 px-6 rounded-xl font-bold shadow-lg" onClick={(e) => { e.preventDefault(); e.stopPropagation(); startCamera(); }}>
                  <Camera className="w-4 h-4 mr-2" /> Go Live
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="relative rounded-3xl overflow-hidden bg-black border-4 border-accent/20">
            <video src={videoPreview} controls className="w-full aspect-video object-contain" />
            <button onClick={resetCurrentVideo} className="absolute top-6 right-6 w-12 h-12 bg-black/70 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-all"><X className="w-6 h-6" /></button>
            
            {/* Proceed Button (Only for Fitness Step) */}
            {currentStep === 'fitness' && fitnessFile && (
               <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center">
                  <Button onClick={proceedToSportsUpload} className="bg-green-600 hover:bg-green-700 text-white h-16 px-10 rounded-2xl font-bold text-lg shadow-2xl animate-pulse">
                    Fitness Drill Captured! Proceed to Sports Analysis →
                  </Button>
               </div>
            )}
          </div>
        )}
      </div>

      {/* --- SUBMIT LOGIC --- */}
      <Button 
        variant="hero" 
        size="xl" 
        className="w-full h-20 rounded-2xl gap-4 shadow-2xl text-xl font-black italic tracking-tighter" 
        disabled={currentStep === 'fitness' || !sportFile || isRecording || countdown !== null} 
        onClick={() => fitnessFile && sportFile && onAnalysisStart(selectedSport, fitnessFile, sportFile, username)}
      >
        <Play className="w-8 h-8 fill-current" /> RUN FINAL SPARK KHOJ AI
      </Button>
    </div>
  );
}