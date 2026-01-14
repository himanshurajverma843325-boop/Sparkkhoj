import { Link } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { AthleteStats } from '@/components/dashboard/AthleteStats';
import { PerformanceHistory } from '@/components/dashboard/PerformanceHistory';
import { Button } from '@/components/ui/button';
import { Video, Trophy, User, Settings, MapPin, Calendar } from 'lucide-react';

const DashboardPage = () => {
  const athlete = {
    name: 'Rajesh Kumar',
    age: 19,
    location: 'Varanasi, Uttar Pradesh',
    sports: ['Sprint', 'Long Jump'],
    joinDate: '2024-01-15',
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Profile Header */}
          <div className="bg-gradient-hero rounded-2xl p-6 md:p-8 mb-8">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="w-20 h-20 md:w-24 md:h-24 bg-gradient-sport rounded-2xl flex items-center justify-center shadow-xl">
                <span className="font-display text-3xl md:text-4xl font-bold text-accent-foreground">
                  {athlete.name.charAt(0)}
                </span>
              </div>
              <div className="flex-1">
                <h1 className="font-display text-2xl md:text-3xl font-bold text-primary-foreground mb-2">
                  {athlete.name}
                </h1>
                <div className="flex flex-wrap gap-4 text-primary-foreground/70 text-sm">
                  <span className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    Age {athlete.age}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {athlete.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    Joined {new Date(athlete.joinDate).toLocaleDateString('en-IN', { 
                      month: 'short', 
                      year: 'numeric' 
                    })}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                  {athlete.sports.map((sport) => (
                    <span 
                      key={sport}
                      className="px-3 py-1 bg-primary-foreground/10 text-primary-foreground text-sm rounded-full"
                    >
                      {sport}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex gap-3">
                <Link to="/upload">
                  <Button variant="hero" className="gap-2">
                    <Video className="w-4 h-4" />
                    New Upload
                  </Button>
                </Link>
                <Button variant="glass" className="text-primary-foreground border-primary-foreground/20">
                  <Settings className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mb-8">
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              Your Stats
            </h2>
            <AthleteStats />
          </div>

          {/* Quick Actions & History */}
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                Performance History
              </h2>
              <PerformanceHistory />
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                Quick Actions
              </h2>
              <div className="space-y-3">
                <Link to="/upload" className="block">
                  <Button variant="outline" className="w-full justify-start gap-3 h-auto py-4">
                    <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                      <Video className="w-5 h-5 text-accent" />
                    </div>
                    <div className="text-left">
                      <p className="font-medium">Upload New Video</p>
                      <p className="text-sm text-muted-foreground">Analyze your performance</p>
                    </div>
                  </Button>
                </Link>
                <Link to="/leaderboard" className="block">
                  <Button variant="outline" className="w-full justify-start gap-3 h-auto py-4">
                    <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                      <Trophy className="w-5 h-5 text-accent" />
                    </div>
                    <div className="text-left">
                      <p className="font-medium">View Leaderboard</p>
                      <p className="text-sm text-muted-foreground">Check your ranking</p>
                    </div>
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default DashboardPage;
