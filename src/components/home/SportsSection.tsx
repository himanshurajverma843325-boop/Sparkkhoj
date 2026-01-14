import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Timer, Ruler, ArrowUpRight, ChevronRight } from 'lucide-react';

const sports = [
  {
    id: 'sprint',
    name: 'Sprint',
    subtitle: '100m / 200m',
    description: 'Analyze your speed, acceleration, stride frequency, and running form with precision AI tracking.',
    metrics: ['Time', 'Speed (m/s)', 'Stride Frequency', 'Acceleration'],
    icon: Timer,
    gradient: 'from-orange-500 to-red-500',
    image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=600&h=400&fit=crop',
  },
  {
    id: 'long-jump',
    name: 'Long Jump',
    subtitle: 'Distance & Technique',
    description: 'Get insights on approach speed, take-off angle, flight trajectory, and landing posture.',
    metrics: ['Distance', 'Approach Speed', 'Take-off Angle', 'Landing'],
    icon: Ruler,
    gradient: 'from-blue-500 to-cyan-500',
    image: 'https://images.unsplash.com/photo-1599058917765-a780eda07a3e?w=600&h=400&fit=crop',
  },
  {
    id: 'high-jump',
    name: 'High Jump',
    subtitle: 'Height & Clearance',
    description: 'Evaluate your clearance technique, body angle, bar approach, and posture for maximum height.',
    metrics: ['Height', 'Clearance Posture', 'Body Angle', 'Clear/Fail'],
    icon: ArrowUpRight,
    gradient: 'from-green-500 to-emerald-500',
    image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=600&h=400&fit=crop',
  },
];

export function SportsSection() {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Sports We Analyze
          </h2>
          <p className="text-muted-foreground text-lg">
            Our AI is trained on professional athletic data to provide accurate, 
            scientific performance analysis.
          </p>
        </div>

        {/* Sports Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {sports.map((sport, index) => (
            <div
              key={sport.id}
              className="group sport-card bg-card rounded-2xl shadow-card hover:shadow-xl transition-all duration-500 overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={sport.image}
                  alt={sport.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${sport.gradient} opacity-60`} />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                      <sport.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-white">{sport.name}</h3>
                      <p className="text-white/80 text-sm">{sport.subtitle}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {sport.description}
                </p>

                {/* Metrics */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {sport.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="px-3 py-1 bg-secondary text-secondary-foreground text-xs font-medium rounded-full"
                    >
                      {metric}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <Link to={`/upload?sport=${sport.id}`}>
                  <Button variant="outline" className="w-full group/btn gap-2">
                    Analyze {sport.name}
                    <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
