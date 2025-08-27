import { Armchair, FileText, Lamp } from "lucide-react";

const WhyIDBA = () => {
  const features = [
    {
      icon: Armchair,
      title: "Learn from Top Designers",
      description: "Master techniques from 18 professional designers and 12 architects with proven track records in luxury residential and commercial projects.",
    },
    {
      icon: FileText,
      title: "Flexible Learning",
      description: "Study at your own pace with lifetime access to all course materials. Download resources, join live Q&As, and access our private community.",
    },
    {
      icon: Lamp,
      title: "Proven Results",
      description: "Our graduates average $75K+ in their first year. Join 10,000+ successful interior designers who transformed their passion into profit.",
    },
  ];

  return (
    <section className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Why Choose <span className="text-gradient-primary">IDBA?</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Transform your creative vision into a thriving interior design business with our comprehensive program.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="glow-card text-center group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="mb-6">
                <div className="w-16 h-16 mx-auto bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 bg-card/50 rounded-3xl p-8 border border-border">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">10,000+</div>
              <div className="text-sm text-muted-foreground">Successful Students</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">30+</div>
              <div className="text-sm text-muted-foreground">Expert Instructors</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">$75K+</div>
              <div className="text-sm text-muted-foreground">Average First Year</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">4.9/5</div>
              <div className="text-sm text-muted-foreground">Student Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyIDBA;