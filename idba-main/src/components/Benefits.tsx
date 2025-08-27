import { Target, Users, TrendingUp, Award, Briefcase, Heart } from "lucide-react";

const Benefits = () => {
  const benefits = [
    {
      icon: Target,
      title: "Master Design Skills",
      description: "Learn advanced color theory, space planning, and styling techniques from industry experts."
    },
    {
      icon: Briefcase,
      title: "Business Setup",
      description: "Complete guidance on starting your design business, from legal structure to client contracts."
    },
    {
      icon: Users,
      title: "Client Management",
      description: "Professional strategies for finding, managing, and retaining high-value interior design clients."
    },
    {
      icon: TrendingUp,
      title: "Increase Revenue",
      description: "Proven pricing strategies and upselling techniques to maximize your project profitability."
    },
    {
      icon: Award,
      title: "Industry Recognition",
      description: "Build a portfolio that gets noticed and establishes you as a professional designer."
    },
    {
      icon: Heart,
      title: "Personal Fulfillment",
      description: "Transform your passion for design into a meaningful and profitable career path."
    }
  ];

  return (
    <section className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            What You'll <span className="text-gradient-primary">Gain</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Our comprehensive program transforms creative individuals into successful interior design professionals
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="luxury-card group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                  <benefit.icon className="w-6 h-6 text-primary" />
                </div>
              </div>
              <h3 className="text-lg font-semibold mb-3">{benefit.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* Success Metrics */}
        <div className="mt-20 text-center">
          <h3 className="text-2xl font-bold mb-8">Join Our Success Stories</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card/50 rounded-2xl p-6 border border-border">
              <div className="text-3xl font-bold text-primary mb-2">92%</div>
              <div className="text-sm text-muted-foreground">Start their business within 6 months</div>
            </div>
            <div className="bg-card/50 rounded-2xl p-6 border border-border">
              <div className="text-3xl font-bold text-primary mb-2">$75K+</div>
              <div className="text-sm text-muted-foreground">Average first-year income</div>
            </div>
            <div className="bg-card/50 rounded-2xl p-6 border border-border">
              <div className="text-3xl font-bold text-primary mb-2">98%</div>
              <div className="text-sm text-muted-foreground">Would recommend to others</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;