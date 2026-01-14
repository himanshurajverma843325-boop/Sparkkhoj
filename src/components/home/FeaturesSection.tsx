import { 
  Shield, 
  Smartphone, 
  Wifi, 
  Brain, 
  Users, 
  Globe,
  Lock,
  Zap
} from 'lucide-react';

const features = [
  {
    title: 'AI Pose Detection',
    description: 'Advanced computer vision tracks body joints with high precision for accurate analysis.',
    icon: Brain,
  },
  {
    title: 'Works on Any Phone',
    description: 'No special equipment needed. Record with any smartphone camera.',
    icon: Smartphone,
  },
  {
    title: 'Low Bandwidth Support',
    description: 'Optimized for rural areas with limited internet connectivity.',
    icon: Wifi,
  },
  {
    title: 'Anti-Cheat System',
    description: 'AI validates videos for authenticity - detects edits, wrong angles, and partial views.',
    icon: Shield,
  },
  {
    title: 'Fair & Transparent',
    description: 'Explainable AI shows exactly how your score was calculated.',
    icon: Zap,
  },
  {
    title: 'Multi-Level Rankings',
    description: 'Compete at District, State, and National levels for visibility.',
    icon: Globe,
  },
  {
    title: 'Academy Connect',
    description: 'Top performers get discovered by sports academies and sponsors.',
    icon: Users,
  },
  {
    title: 'Secure & Private',
    description: 'Your videos are encrypted. Consent-based academic use only.',
    icon: Lock,
  },
];

export function FeaturesSection() {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Why AthleteAI?
          </h2>
          <p className="text-muted-foreground text-lg">
            Built for Indian athletes, especially those in rural and economically weaker sections.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group p-6 bg-card rounded-2xl border border-border hover:border-accent/50 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <feature.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
