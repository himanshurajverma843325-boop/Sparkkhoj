import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  ArrowRight, 
  Trophy,
  Timer,
  Ruler,
  ArrowUpRight,
  CheckCircle
} from 'lucide-react';
import { indianStates } from '@/data/mockData';
import { cn } from '@/lib/utils';

const sports = [
  { id: 'sprint', label: 'Sprint', icon: Timer },
  { id: 'long-jump', label: 'Long Jump', icon: Ruler },
  { id: 'high-jump', label: 'High Jump', icon: ArrowUpRight },
];

export function RegisterForm() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    age: '',
    gender: '',
    village: '',
    district: '',
    state: '',
    sports: [] as string[],
  });

  const toggleSport = (sportId: string) => {
    setFormData((prev) => ({
      ...prev,
      sports: prev.sports.includes(sportId)
        ? prev.sports.filter((s) => s !== sportId)
        : [...prev.sports, sportId],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div className="w-full max-w-md">
      {/* Logo */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-gradient-sport rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
          <Trophy className="w-8 h-8 text-accent-foreground" />
        </div>
        <h1 className="font-display text-2xl font-bold text-foreground">Create Account</h1>
        <p className="text-muted-foreground mt-1">Join AthleteAI and showcase your talent</p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-center gap-2 mb-8">
        {[1, 2, 3].map((s) => (
          <div
            key={s}
            className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all",
              s < step
                ? "bg-success text-success-foreground"
                : s === step
                ? "bg-accent text-accent-foreground"
                : "bg-secondary text-muted-foreground"
            )}
          >
            {s < step ? <CheckCircle className="w-4 h-4" /> : s}
          </div>
        ))}
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {step === 1 && (
          <>
            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                placeholder="Enter your full name"
                className="mt-1"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="phone">Mobile Number</Label>
              <div className="relative mt-1">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  +91
                </span>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Enter mobile number"
                  className="pl-12"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
              </div>
            </div>
            <div>
              <Label htmlFor="email">Email (Optional)</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter email address"
                className="mt-1"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="age">Age</Label>
                <Input
                  id="age"
                  type="number"
                  placeholder="Age"
                  className="mt-1"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="gender">Gender</Label>
                <select
                  id="gender"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-1"
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                  required
                >
                  <option value="">Select</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
            <div>
              <Label htmlFor="state">State</Label>
              <select
                id="state"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-1"
                value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                required
              >
                <option value="">Select State</option>
                {indianStates.map((state) => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>
            </div>
            <div>
              <Label htmlFor="district">District</Label>
              <Input
                id="district"
                placeholder="Enter your district"
                className="mt-1"
                value={formData.district}
                onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="village">Village/Town (Optional)</Label>
              <Input
                id="village"
                placeholder="Enter your village or town"
                className="mt-1"
                value={formData.village}
                onChange={(e) => setFormData({ ...formData, village: e.target.value })}
              />
            </div>
          </>
        )}

        {step === 3 && (
          <div>
            <Label className="mb-3 block">Select Your Sports</Label>
            <div className="grid gap-3">
              {sports.map((sport) => (
                <button
                  key={sport.id}
                  type="button"
                  onClick={() => toggleSport(sport.id)}
                  className={cn(
                    "flex items-center gap-3 p-4 rounded-xl border-2 transition-all",
                    formData.sports.includes(sport.id)
                      ? "border-accent bg-accent/10"
                      : "border-border bg-card hover:border-accent/50"
                  )}
                >
                  <div className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center",
                    formData.sports.includes(sport.id)
                      ? "bg-accent text-accent-foreground"
                      : "bg-secondary text-secondary-foreground"
                  )}>
                    <sport.icon className="w-5 h-5" />
                  </div>
                  <span className="font-medium text-foreground">{sport.label}</span>
                  {formData.sports.includes(sport.id) && (
                    <CheckCircle className="w-5 h-5 text-accent ml-auto" />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        <Button 
          variant="hero" 
          size="lg" 
          className="w-full gap-2"
          disabled={step === 3 && formData.sports.length === 0}
        >
          {step < 3 ? 'Continue' : 'Create Account'}
          <ArrowRight className="w-4 h-4" />
        </Button>

        {step > 1 && (
          <Button
            type="button"
            variant="ghost"
            className="w-full"
            onClick={() => setStep(step - 1)}
          >
            Back
          </Button>
        )}
      </form>

      {/* Footer */}
      <div className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{' '}
        <Link to="/login" className="text-accent font-medium hover:underline">
          Sign In
        </Link>
      </div>
    </div>
  );
}
