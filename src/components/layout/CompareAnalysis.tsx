import { useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CompareProps {
  userVideoUrl: string;
  proVideoUrl: string;
}

export function CompareAnalysis({ userVideoUrl, proVideoUrl }: CompareProps) {
  const vid1 = useRef<HTMLVideoElement>(null);
  const vid2 = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1.0);

  const togglePlay = () => {
    if (vid1.current && vid2.current) {
      if (isPlaying) {
        vid1.current.pause();
        vid2.current.pause();
      } else {
        vid1.current.play();
        vid2.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const reset = () => {
    if (vid1.current && vid2.current) {
      vid1.current.currentTime = 0;
      vid2.current.currentTime = 0;
      vid1.current.pause();
      vid2.current.pause();
      setIsPlaying(false);
    }
  };

  const changeSpeed = (rate: number) => {
    setPlaybackRate(rate);
    if (vid1.current) vid1.current.playbackRate = rate;
    if (vid2.current) vid2.current.playbackRate = rate;
  };

  return (
    <div className="space-y-4 bg-black/5 p-4 rounded-xl border border-border">
      <div className="grid grid-cols-2 gap-4">
        <div className="relative rounded-xl overflow-hidden border-2 border-accent/20 bg-black">
          <div className="absolute top-2 left-2 bg-black/60 text-white px-2 py-1 text-xs rounded z-10">You</div>
          <video ref={vid1} src={userVideoUrl} className="w-full h-full object-contain" playsInline />
        </div>
        <div className="relative rounded-xl overflow-hidden border-2 border-green-500/20 bg-black">
          <div className="absolute top-2 left-2 bg-green-600/80 text-white px-2 py-1 text-xs rounded z-10">Pro Athlete</div>
          <video ref={vid2} src={proVideoUrl} className="w-full h-full object-contain" playsInline />
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-4">
        <Button onClick={togglePlay} variant="hero" className="w-32">
          {isPlaying ? <><Pause className="w-4 h-4 mr-2" /> Pause</> : <><Play className="w-4 h-4 mr-2" /> Play Both</>}
        </Button>
        <Button onClick={reset} variant="outline">
          <RotateCcw className="w-4 h-4 mr-2" /> Reset
        </Button>
        <div className="flex gap-1 bg-secondary rounded-lg p-1">
          {[0.25, 0.5, 1.0].map(rate => (
            <button key={rate} onClick={() => changeSpeed(rate)} className={`px-3 py-1 rounded text-sm font-bold transition-all ${playbackRate === rate ? 'bg-white shadow text-black' : 'text-muted-foreground hover:text-foreground'}`}>{rate}x</button>
          ))}
        </div>
      </div>
    </div>
  );
}