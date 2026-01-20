import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Camera, StopCircle, RefreshCw, Video } from 'lucide-react';

interface LiveRecorderProps {
  onRecordingComplete: (file: File) => void;
  onCancel: () => void;
}

export function LiveRecorder({ onRecordingComplete, onCancel }: LiveRecorderProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  // Camera shuru karne ke liye
  useEffect(() => {
    async function startCamera() {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({ 
          video: { facingMode: 'user' }, 
          audio: true 
        });
        setStream(mediaStream);
        if (videoRef.current) videoRef.current.srcObject = mediaStream;
      } catch (err) {
        alert("Camera access denied! Please allow camera permission.");
        onCancel();
      }
    }
    startCamera();
    return () => stream?.getTracks().forEach(track => track.stop());
  }, []);

  const startRecording = () => {
    if (!stream) return;
    chunksRef.current = [];
    const recorder = new MediaRecorder(stream);
    recorder.ondataavailable = (e) => chunksRef.current.push(e.data);
    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: 'video/mp4' });
      const file = new File([blob], "live_record.mp4", { type: 'video/mp4' });
      onRecordingComplete(file);
    };
    recorder.start();
    mediaRecorderRef.current = recorder;
    setIsRecording(true);
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    setIsRecording(false);
    stream?.getTracks().forEach(track => track.stop());
  };

  return (
    <div className="flex flex-col items-center gap-6 p-6 bg-card rounded-3xl border-2 border-dashed border-accent/20">
      <div className="relative w-full max-w-md aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl">
        <video ref={videoRef} autoPlay muted playsInline className="w-full h-full object-cover" />
        {isRecording && (
          <div className="absolute top-4 right-4 flex items-center gap-2 bg-red-600 px-3 py-1 rounded-full animate-pulse text-white text-xs font-bold">
            <div className="w-2 h-2 bg-white rounded-full" /> REC
          </div>
        )}
      </div>

      <div className="flex gap-4">
        {!isRecording ? (
          <Button onClick={startRecording} className="bg-red-600 hover:bg-red-700 text-white rounded-full px-8 h-14 gap-2">
            <Video className="w-5 h-5" /> Start Recording
          </Button>
        ) : (
          <Button onClick={stopRecording} className="bg-black hover:bg-black/90 text-white rounded-full px-8 h-14 gap-2">
            <StopCircle className="w-5 h-5" /> Stop & Analyze
          </Button>
        )}
        <Button variant="ghost" onClick={onCancel} className="h-14 rounded-full">Cancel</Button>
      </div>
    </div>
  );
}