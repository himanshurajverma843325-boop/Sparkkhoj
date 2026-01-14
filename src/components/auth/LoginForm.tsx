import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Phone, Mail, Lock, ArrowRight, Trophy } from 'lucide-react';

export function LoginForm() {
  const navigate = useNavigate();
  const [loginMethod, setLoginMethod] = useState<'phone' | 'email'>('phone');
  const [formData, setFormData] = useState({
    phone: '',
    email: '',
    password: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login
    navigate('/dashboard');
  };

  return (
    <div className="w-full max-w-md">
      {/* Logo */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-gradient-sport rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
          <Trophy className="w-8 h-8 text-accent-foreground" />
        </div>
        <h1 className="font-display text-2xl font-bold text-foreground">Welcome Back</h1>
        <p className="text-muted-foreground mt-1">Sign in to continue to AthleteAI</p>
      </div>

      {/* Login Method Toggle */}
      <div className="flex gap-2 p-1 bg-secondary rounded-lg mb-6">
        <button
          onClick={() => setLoginMethod('phone')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
            loginMethod === 'phone'
              ? 'bg-card text-foreground shadow'
              : 'text-muted-foreground'
          }`}
        >
          <Phone className="w-4 h-4 inline mr-2" />
          Phone
        </button>
        <button
          onClick={() => setLoginMethod('email')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
            loginMethod === 'email'
              ? 'bg-card text-foreground shadow'
              : 'text-muted-foreground'
          }`}
        >
          <Mail className="w-4 h-4 inline mr-2" />
          Email
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {loginMethod === 'phone' ? (
          <div>
            <Label htmlFor="phone">Mobile Number</Label>
            <div className="relative mt-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                +91
              </span>
              <Input
                id="phone"
                type="tel"
                placeholder="Enter your mobile number"
                className="pl-12"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
          </div>
        ) : (
          <>
            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                className="mt-1"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                className="mt-1"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
            </div>
          </>
        )}

        <Button variant="hero" size="lg" className="w-full gap-2">
          Sign In
          <ArrowRight className="w-4 h-4" />
        </Button>
      </form>

      {/* Footer */}
      <div className="mt-6 text-center text-sm text-muted-foreground">
        Don't have an account?{' '}
        <Link to="/register" className="text-accent font-medium hover:underline">
          Register Now
        </Link>
      </div>
    </div>
  );
}
