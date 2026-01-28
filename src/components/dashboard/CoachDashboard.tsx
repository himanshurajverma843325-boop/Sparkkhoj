import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, CheckCircle, Clock, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AthleteSubmission {
  id: number;
  name: string;
  sport_type: string;
  score: number;
  timestamp: string;
  feedback?: string;
}

export function CoachDashboard() {
  const [submissions, setSubmissions] = useState<AthleteSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterSport, setFilterSport] = useState<string>('all');

  useEffect(() => {
    fetch('http://localhost:5000/coach/athletes')
      .then(res => res.json())
      .then(data => setSubmissions(data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  // Filter logic
  const filteredSubmissions = submissions.filter(sub => 
    filterSport === 'all' || sub.sport_type.toLowerCase() === filterSport.toLowerCase()
  );

  // Get unique sports for dropdown
  const sports = Array.from(new Set(submissions.map(s => s.sport_type)));

  return (
    <div className="p-6 space-y-6 animate-in fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-3xl font-display font-bold flex items-center gap-2">
          <Users className="w-8 h-8 text-accent" /> Coach Dashboard
        </h2>
        
        <div className="flex gap-4 items-center">
            {/* Filter Dropdown */}
            <div className="relative">
                <Filter className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <select 
                    className="pl-9 p-2 rounded-lg bg-secondary border border-border outline-none focus:ring-2 focus:ring-accent appearance-none min-w-[150px] capitalize"
                    value={filterSport}
                    onChange={(e) => setFilterSport(e.target.value)}
                >
                    <option value="all">All Sports</option>
                    {sports.map(s => (
                        <option key={s} value={s} className="capitalize">{s}</option>
                    ))}
                </select>
            </div>

            <div className="bg-secondary px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap">
              Pending: {filteredSubmissions.filter(s => !s.feedback).length}
            </div>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-secondary/50">
            <tr>
              <th className="p-4 font-semibold">Athlete Name</th>
              <th className="p-4 font-semibold">Sport</th>
              <th className="p-4 font-semibold">Score</th>
              <th className="p-4 font-semibold">Date</th>
              <th className="p-4 font-semibold">Status</th>
              <th className="p-4 font-semibold text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={6} className="p-8 text-center">Loading submissions...</td></tr>
            ) : filteredSubmissions.length === 0 ? (
                <tr><td colSpan={6} className="p-8 text-center text-muted-foreground">No athletes found.</td></tr>
            ) : filteredSubmissions.map((sub) => (
              <tr key={sub.id} className="border-t border-border hover:bg-secondary/20 transition-colors">
                <td className="p-4 font-medium">{sub.name}</td>
                <td className="p-4 capitalize text-muted-foreground">{sub.sport_type}</td>
                <td className="p-4 font-bold text-accent">{sub.score}</td>
                <td className="p-4 text-sm text-muted-foreground">
                  {new Date(sub.timestamp).toLocaleDateString()}
                </td>
                <td className="p-4">
                  {sub.feedback ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded-full">
                      <CheckCircle className="w-3 h-3" /> Reviewed
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-orange-600 bg-orange-100 px-2 py-1 rounded-full">
                      <Clock className="w-3 h-3" /> Pending
                    </span>
                  )}
                </td>
                <td className="p-4 text-right">
                  <Link to={`/athlete/${sub.id}`}>
                    <Button size="sm" variant={sub.feedback ? "outline" : "default"}>
                      {sub.feedback ? "Edit Feedback" : "Give Feedback"}
                    </Button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}