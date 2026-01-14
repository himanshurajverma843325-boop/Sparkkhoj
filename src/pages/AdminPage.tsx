import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  Video, 
  Trophy, 
  AlertTriangle, 
  TrendingUp,
  MapPin,
  Filter,
  Download,
  Mail
} from 'lucide-react';
import { mockAthletes } from '@/data/mockData';
import { cn } from '@/lib/utils';

const stats = [
  { label: 'Total Athletes', value: '10,234', icon: Users, change: '+124 this week' },
  { label: 'Videos Analyzed', value: '45,678', icon: Video, change: '+892 today' },
  { label: 'Active Rankings', value: '8,451', icon: Trophy, change: 'All levels' },
  { label: 'Flagged Videos', value: '23', icon: AlertTriangle, change: 'Needs review' },
];

const AdminPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Page Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="font-display text-3xl font-bold text-foreground mb-2">
                Admin Dashboard
              </h1>
              <p className="text-muted-foreground">
                Manage athletes, review performances, and send trial invitations
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="gap-2">
                <Download className="w-4 h-4" />
                Export Data
              </Button>
              <Button variant="accent" className="gap-2">
                <Mail className="w-4 h-4" />
                Send Invites
              </Button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-card rounded-xl p-5 border border-border shadow-card"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                    <stat.icon className="w-5 h-5 text-accent" />
                  </div>
                  {stat.label !== 'Flagged Videos' && (
                    <TrendingUp className="w-4 h-4 text-success" />
                  )}
                </div>
                <p className="font-display text-2xl font-bold text-foreground mb-1">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-xs text-accent mt-1">{stat.change}</p>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div className="bg-card rounded-xl p-4 border border-border mb-6">
            <div className="flex flex-wrap gap-4 items-center">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">Filters:</span>
              </div>
              <select className="h-9 rounded-md border border-input bg-background px-3 text-sm">
                <option value="">All Sports</option>
                <option value="sprint">Sprint</option>
                <option value="long-jump">Long Jump</option>
                <option value="high-jump">High Jump</option>
              </select>
              <select className="h-9 rounded-md border border-input bg-background px-3 text-sm">
                <option value="">All States</option>
                <option value="up">Uttar Pradesh</option>
                <option value="bihar">Bihar</option>
                <option value="rajasthan">Rajasthan</option>
              </select>
              <select className="h-9 rounded-md border border-input bg-background px-3 text-sm">
                <option value="">Score Range</option>
                <option value="90-100">90-100</option>
                <option value="80-89">80-89</option>
                <option value="70-79">70-79</option>
              </select>
              <Button variant="secondary" size="sm">
                Apply Filters
              </Button>
            </div>
          </div>

          {/* Athletes Table */}
          <div className="bg-card rounded-xl border border-border shadow-card overflow-hidden">
            <div className="p-5 border-b border-border flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-foreground">
                Top Athletes
              </h2>
              <span className="text-sm text-muted-foreground">
                Showing {mockAthletes.length} athletes
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-secondary/50">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Athlete</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Location</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Sports</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">Age</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {mockAthletes.map((athlete) => (
                    <tr key={athlete.id} className="border-t border-border hover:bg-secondary/30 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-sport rounded-full flex items-center justify-center text-accent-foreground font-bold">
                            {athlete.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-semibold text-foreground">{athlete.name}</p>
                            <p className="text-sm text-muted-foreground capitalize">{athlete.gender}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          <span className="text-sm">
                            {athlete.location.district}, {athlete.location.state}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-1">
                          {athlete.sports.map((sport) => (
                            <span
                              key={sport}
                              className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded-full capitalize"
                            >
                              {sport.replace('-', ' ')}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center text-foreground">
                        {athlete.age}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex gap-2 justify-end">
                          <Button variant="ghost" size="sm">View</Button>
                          <Button variant="accent" size="sm">Invite</Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AdminPage;
