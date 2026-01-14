import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Sport, AnalysisProgress } from '@/types/athlete';
import { 
  Upload, 
  Video, 
  Camera, 
  CheckCircle, 
  AlertCircle,
  Timer,
  Ruler,
  ArrowUpRight,
  Play,
  X
} from 'lucide-react';
import { cn } from '@/lib/utils';

const sports: { id: Sport; label: string; icon: any }[] = [
  { id: 'sprint', label: 'Sprint (100m/200m)', icon: Timer },
  { id: 'long-jump', label: 'Long Jump', icon: Ruler },
  { id: 'high-jump', label: 'High Jump', icon: ArrowUpRight },
];

interface VideoUploadProps {
  onAnalysisStart: (sport: Sport, file: File) => void;
}

export function VideoUpload({ onAnalysisStart }: VideoUploadProps) {
  const [selectedSport, setSelectedSport] = useState<Sport>('sprint');
  const [trialNumber, setTrialNumber] = useState(1);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    if (file.type.startsWith('video/')) {
      setVideoFile(file);
      setVideoPreview(URL.createObjectURL(file));
    }
  };

  const clearVideo = () => {
    setVideoFile(null);
    setVideoPreview(null);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  const handleSubmit = () => {
    if (videoFile) {
      onAnalysisStart(selectedSport, videoFile);
    }
  };

  return (
    <div className="space-y-8">
      {/* Sport Selection */}
      <div>
        <label className="block text-sm font-semibold text-foreground mb-3">
          Select Sport
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {sports.map((sport) => (
            <button
              key={sport.id}
              onClick={() => setSelectedSport(sport.id)}
              className={cn(
                "flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-200",
                selectedSport === sport.id
                  ? "border-accent bg-accent/10 shadow-md"
                  : "border-border bg-card hover:border-accent/50"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-lg flex items-center justify-center",
                selectedSport === sport.id
                  ? "bg-accent text-accent-foreground"
                  : "bg-secondary text-secondary-foreground"
              )}>
                <sport.icon className="w-5 h-5" />
              </div>
              <span className={cn(
                "font-medium",
                selectedSport === sport.id ? "text-accent" : "text-foreground"
              )}>
                {sport.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Trial Number */}
      <div>
        <label className="block text-sm font-semibold text-foreground mb-3">
          Trial Number
        </label>
        <div className="flex gap-2">
          {[1, 2, 3].map((num) => (
            <Button
              key={num}
              variant={trialNumber === num ? 'accent' : 'outline'}
              size="sm"
              onClick={() => setTrialNumber(num)}
            >
              Trial {num}
            </Button>
          ))}
        </div>
      </div>

      {/* Video Upload */}
      <div>
        <label className="block text-sm font-semibold text-foreground mb-3">
          Upload Performance Video
        </label>
        
        {!videoPreview ? (
          <div
            className={cn(
              "relative border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-200",
              dragActive
                ? "border-accent bg-accent/5"
                : "border-border hover:border-accent/50"
            )}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              ref={inputRef}
              type="file"
              accept="video/*"
              onChange={handleChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center">
                <Upload className="w-8 h-8 text-accent" />
              </div>
              <div>
                <p className="font-semibold text-foreground mb-1">
                  Drag and drop your video here
                </p>
                <p className="text-sm text-muted-foreground">
                  or click to browse files
                </p>
              </div>
              <div className="flex gap-4">
                <Button variant="accent" className="gap-2">
                  <Video className="w-4 h-4" />
                  Choose File
                </Button>
                <Button variant="outline" className="gap-2">
                  <Camera className="w-4 h-4" />
                  Record Now
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="relative rounded-2xl overflow-hidden bg-black">
            <video
              src={videoPreview}
              controls
              className="w-full aspect-video object-contain"
            />
            <button
              onClick={clearVideo}
              className="absolute top-4 right-4 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      {/* Guidelines */}
      <div className="bg-secondary/50 rounded-xl p-4">
        <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-accent" />
          Recording Guidelines
        </h4>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li className="flex items-start gap-2">
            <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
            Ensure full body is visible in the frame
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
            Record from a side angle for best results
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
            Only one athlete should be in the video
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
            Keep the camera stable (use tripod if possible)
          </li>
        </ul>
      </div>

      {/* Submit Button */}
      <Button
        variant="hero"
        size="xl"
        className="w-full gap-2"
        disabled={!videoFile}
        onClick={handleSubmit}
      >
        <Play className="w-5 h-5" />
        Start AI Analysis
      </Button>
    </div>
  );
}
