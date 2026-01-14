import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Play, ChevronRight } from 'lucide-react';

export function CTASection() {
  return (
    <section className="py-20 md:py-32 bg-gradient-hero relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid-pattern bg-[size:40px_40px] opacity-5" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
            Ready to Showcase Your Talent?
          </h2>
          <p className="text-lg md:text-xl text-primary-foreground/70 mb-10 max-w-xl mx-auto">
            Join thousands of athletes across India who are using AI to get discovered. 
            Your talent deserves to be seen.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/register">
              <Button variant="hero" size="xl" className="gap-3 group">
                <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Start Free Today
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/leaderboard">
              <Button variant="glass" size="xl" className="text-primary-foreground border-primary-foreground/20">
                Explore Leaderboard
              </Button>
            </Link>
          </div>

          {/* Trust Badges */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-primary-foreground/50 text-sm">
            <span>✓ Free to use</span>
            <span>✓ No special equipment</span>
            <span>✓ Instant results</span>
            <span>✓ Fair & transparent</span>
          </div>
        </div>
      </div>
    </section>
  );
}
