import { Upload, Cpu, BarChart3, Trophy } from 'lucide-react';

const steps = [
  {
    step: 1,
    title: 'Record or Upload',
    description: 'Use your smartphone to record your performance or upload an existing video. Supports Sprint, Long Jump, and High Jump.',
    icon: Upload,
  },
  {
    step: 2,
    title: 'AI Analysis',
    description: 'Our advanced pose detection AI analyzes your body movements, calculates metrics, and evaluates technique.',
    icon: Cpu,
  },
  {
    step: 3,
    title: 'Get Your Score',
    description: 'Receive a detailed performance score with strengths, areas for improvement, and actionable tips.',
    icon: BarChart3,
  },
  {
    step: 4,
    title: 'Climb the Ranks',
    description: 'Your score is added to District, State, and National leaderboards. Get discovered by academies and sponsors.',
    icon: Trophy,
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-muted-foreground text-lg">
            Get professionally analyzed in 4 simple steps. No expensive equipment needed.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.step} className="relative">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-[60%] w-full h-0.5 bg-gradient-to-r from-accent to-accent/20" />
              )}
              
              {/* Card */}
              <div className="relative bg-card rounded-2xl p-6 shadow-card hover:shadow-lg transition-shadow duration-300">
                {/* Step Number */}
                <div className="absolute -top-4 -left-2 w-10 h-10 bg-gradient-sport rounded-xl flex items-center justify-center shadow-lg">
                  <span className="font-display font-bold text-accent-foreground">{step.step}</span>
                </div>

                {/* Icon */}
                <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-4 mt-2">
                  <step.icon className="w-7 h-7 text-accent" />
                </div>

                {/* Content */}
                <h3 className="font-display text-xl font-bold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
