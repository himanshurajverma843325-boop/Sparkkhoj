import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/layout/Header';

const CoachLoginPage = () => {
  const navigate = useNavigate();
  const [secret, setSecret] = useState('');

  const handleLogin = () => {
    // Simple mock authentication (In production, use real backend auth)
    if (secret === 'coach123') {
      localStorage.setItem('user', JSON.stringify({ 
        name: 'Coach Sharma', 
        role: 'coach',
        id: 999 
      }));
      navigate('/upload');
    } else {
      alert('Invalid Coach Secret Code');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex items-center justify-center h-screen pt-20">
        <div className="bg-card p-8 rounded-xl border border-border shadow-xl w-full max-w-md">
          <h1 className="text-2xl font-bold mb-6 text-center">Coach Login</h1>
          <p className="text-sm text-muted-foreground mb-4 text-center">Enter the secret code to access coach features.</p>
          <input
            type="password"
            placeholder="Enter Coach Secret Code"
            className="w-full p-3 rounded bg-secondary mb-4 border border-border"
            value={secret}
            onChange={(e) => setSecret(e.target.value)}
          />
          <Button onClick={handleLogin} className="w-full">Login as Coach</Button>
        </div>
      </div>
    </div>
  );
};

export default CoachLoginPage;