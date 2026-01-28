import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X, User, Trophy, Video, BarChart3, Shield, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { path: '/', label: 'Home', icon: null },
  { path: '/upload', label: 'Upload Video', icon: Video },
  { path: '/leaderboard', label: 'Leaderboard', icon: Trophy },
  { path: '/dashboard', label: 'Dashboard', icon: BarChart3 },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<any>(null); // User state
  const location = useLocation();
  const navigate = useNavigate();

  // --- Login Status Check (Add kiya gaya hai) ---
  useEffect(() => {
    const checkUser = () => {
      const userData = localStorage.getItem('user');
      if (userData) {
        setUser(JSON.parse(userData));
      } else {
        setUser(null);
      }
    };

    checkUser();
    // Storage change hone par update karne ke liye event listener
    window.addEventListener('storage', checkUser);
    return () => window.removeEventListener('storage', checkUser);
  }, [location]); // Location change hone par refresh check

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    navigate('/auth'); // Logout ke baad login page par bhej dega
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-xl border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-sport rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <Trophy className="w-5 h-5 md:w-6 md:h-6 text-accent-foreground" />
            </div>
            <div className="hidden sm:block">
              <h1 className="font-display font-bold text-lg md:text-xl text-foreground">
                SPARK<span className="text-accent">KHOJ</span>
              </h1>
              <p className="text-xs text-muted-foreground -mt-0.5">AI Performance Analysis</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link key={item.path} to={item.path}>
                <Button
                  variant={location.pathname === item.path ? 'secondary' : 'ghost'}
                  className={cn(
                    "gap-2",
                    location.pathname === item.path && "bg-accent/10 text-accent"
                  )}
                >
                  {item.icon && <item.icon className="w-4 h-4" />}
                  {item.label}
                </Button>
              </Link>
            ))}
          </nav>

          {/* Auth Buttons - Dynamic Condition (Sahi kiya gaya hai) */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              // Jab Login ho: Profile Info + Logout
              <div className="flex items-center gap-3 bg-secondary/30 p-1 pr-4 rounded-full border border-border">
                {user.role === 'coach' && (
                  <Link to="/coach-dashboard">
                    <Button variant="ghost" size="sm">Coach Panel</Button>
                  </Link>
                )}
                <Link to="/profile">
                  <Button variant="ghost" size="sm">Profile</Button>
                </Link>
                <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-white font-bold">
                  {user.username?.charAt(0).toUpperCase() || 'U'}
                </div>
                <span className="text-sm font-semibold">{user.username || 'User'}</span>
                <Button variant="ghost" size="icon" onClick={handleLogout} className="h-8 w-8 text-muted-foreground hover:text-destructive">
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              // Jab Login NA ho: Purane buttons
              <>
                <Link to="/auth">
                  <Button variant="ghost" className="gap-2">
                    <User className="w-4 h-4" /> Login
                  </Button>
                </Link>
                <Link to="/auth">
                  <Button variant="accent" className="shadow-md">Get Started</Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden py-4 border-t border-border animate-slide-up">
            <nav className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link key={item.path} to={item.path} onClick={() => setIsOpen(false)}>
                  <Button
                    variant={location.pathname === item.path ? 'secondary' : 'ghost'}
                    className={cn(
                      "w-full justify-start gap-3",
                      location.pathname === item.path && "bg-accent/10 text-accent"
                    )}
                  >
                    {item.icon && <item.icon className="w-5 h-5" />}
                    {item.label}
                  </Button>
                </Link>
              ))}
              
              <div className="mt-4 pt-4 border-t border-border">
                {user ? (
                   <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-3 p-2">
                        <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-white font-bold">
                          {user.username?.charAt(0).toUpperCase() || 'U'}
                        </div>
                        <span className="font-bold">{user.username || 'User'}</span>
                      </div>
                      {user.role === 'coach' && (
                        <Link to="/coach-dashboard" onClick={() => setIsOpen(false)}>
                          <Button variant="ghost" className="w-full justify-start">Coach Dashboard</Button>
                        </Link>
                      )}
                      <Link to="/profile" onClick={() => setIsOpen(false)}>
                        <Button variant="ghost" className="w-full justify-start">My Profile</Button>
                      </Link>
                      <Button variant="destructive" onClick={handleLogout} className="w-full gap-2">
                        <LogOut className="w-4 h-4" /> Logout
                      </Button>
                   </div>
                ) : (
                  <div className="flex gap-2">
                    <Link to="/auth" className="flex-1" onClick={() => setIsOpen(false)}>
                      <Button variant="outline" className="w-full">Login</Button>
                    </Link>
                    <Link to="/auth" className="flex-1" onClick={() => setIsOpen(false)}>
                      <Button variant="accent" className="w-full">Get Started</Button>
                    </Link>
                  </div>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}