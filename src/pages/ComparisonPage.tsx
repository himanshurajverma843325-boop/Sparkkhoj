import { useState, useEffect } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

interface Athlete {
  id: number;
  name: string;
  score: number;
  knee_angles?: number[];
}

const ComparisonPage = () => {
  const [athletes, setAthletes] = useState<Athlete[]>([]);
  const [athlete1, setAthlete1] = useState<Athlete | null>(null);
  const [athlete2, setAthlete2] = useState<Athlete | null>(null);

  useEffect(() => {
    // Fetch leaderboard to get list of athletes
    fetch('http://localhost:5000/leaderboard')
      .then(res => res.json())
      .then(data => setAthletes(data))
      .catch(err => console.error(err));
  }, []);

  const fetchDetails = async (id: string, setAthlete: (a: Athlete) => void) => {
    if (!id) return;
    try {
      const res = await fetch(`http://localhost:5000/athlete/${id}`);
      const data = await res.json();
      setAthlete(data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16 container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8 text-center">Athlete Comparison</h1>
        
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Athlete 1 Selection */}
          <div className="bg-card p-6 rounded-xl border border-border">
            <label className="block mb-2 font-semibold">Select Athlete 1</label>
            <select 
              className="w-full p-2 rounded bg-secondary"
              onChange={(e) => fetchDetails(e.target.value, setAthlete1)}
            >
              <option value="">Choose...</option>
              {athletes.map(a => <option key={a.id} value={a.id}>{a.name} (Score: {a.score})</option>)}
            </select>
            {athlete1 && <AthleteStatsCard athlete={athlete1} color="text-blue-500" />}
          </div>

          {/* Athlete 2 Selection */}
          <div className="bg-card p-6 rounded-xl border border-border">
            <label className="block mb-2 font-semibold">Select Athlete 2</label>
            <select 
              className="w-full p-2 rounded bg-secondary"
              onChange={(e) => fetchDetails(e.target.value, setAthlete2)}
            >
              <option value="">Choose...</option>
              {athletes.map(a => <option key={a.id} value={a.id}>{a.name} (Score: {a.score})</option>)}
            </select>
            {athlete2 && <AthleteStatsCard athlete={athlete2} color="text-red-500" />}
          </div>
        </div>

        {/* Comparison Graph */}
        {athlete1?.knee_angles && athlete2?.knee_angles && (
          <div className="bg-card p-6 rounded-xl border border-border">
            <h3 className="text-xl font-bold mb-4">Knee Angle Progression Comparison</h3>
            <div className="w-full h-64 flex items-end gap-1 overflow-hidden relative bg-secondary/10 rounded-lg">
              <svg className="w-full h-full overflow-visible" preserveAspectRatio="none">
                {/* Athlete 1 Line (Blue) */}
                <polyline
                  fill="none"
                  stroke="blue"
                  strokeWidth="2"
                  points={normalizePoints(athlete1.knee_angles)}
                  opacity="0.8"
                />
                {/* Athlete 2 Line (Red) */}
                <polyline
                  fill="none"
                  stroke="red"
                  strokeWidth="2"
                  points={normalizePoints(athlete2.knee_angles)}
                  opacity="0.8"
                />
              </svg>
              <div className="absolute top-2 right-2 bg-black/50 p-2 rounded text-xs">
                <div className="text-blue-400">● {athlete1.name}</div>
                <div className="text-red-400">● {athlete2.name}</div>
              </div>
            </div>
            <p className="text-center text-sm text-muted-foreground mt-2">Frame Count (Normalized)</p>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

const AthleteStatsCard = ({ athlete, color }: { athlete: Athlete, color: string }) => (
  <div className="mt-4 space-y-2">
    <h2 className={`text-2xl font-bold ${color}`}>{athlete.name}</h2>
    <div className="text-4xl font-display font-bold">{athlete.score}</div>
    <p className="text-sm text-muted-foreground">Total Frames: {athlete.knee_angles?.length || 0}</p>
  </div>
);

function normalizePoints(angles: number[]) {
  if (!angles.length) return "";
  // Downsample if too many points for SVG performance
  const step = Math.ceil(angles.length / 100); 
  return angles.filter((_, i) => i % step === 0).map((angle, i, arr) => {
    const x = (i / (arr.length - 1)) * 100;
    const y = 100 - ((angle / 180) * 100);
    return `${x}%,${y}%`;
  }).join(' ');
}

export default ComparisonPage;