import { Button } from "@/components/ui/button";
import { Star, Clock, Users, ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen hero-gradient overflow-hidden">
      {/* Content Container */}
      <div className="container-wide section-padding">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Column - Content */}
          <div className="space-y-8 animate-fade-in-up">
            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 fill-primary text-primary" />
                <span>4.9/5 Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-primary" />
                <span>10,000+ Students</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                <span>10+ Years Experience</span>
              </div>
            </div>

            {/* Main Headline */}
            <div className="space-y-4">
              <h1 className="display-1">
                Interior Design
                <span className="block text-gradient-primary">
                  Mastery
                </span>
              </h1>
              <div className="heading-2 text-muted-foreground">
                From <span className="text-gradient-secondary">Creative Vision</span> to
                <span className="block text-gradient-primary">Profitable Business</span>
              </div>
            </div>

            {/* Subtitle */}
            <p className="body-large text-muted-foreground max-w-xl">
              The Ultimate Course for Real-World Success
            </p>

            {/* Pricing Highlight */}
            <div className="glow-card inline-block max-w-sm">
              <div className="text-center space-y-4">
                <div className="text-sm text-primary font-semibold">Limited Time Offer</div>
                <div className="flex items-center justify-center gap-4">
                  <span className="text-2xl font-bold text-destructive line-through">$999</span>
                  <span className="text-4xl font-black text-primary">$799</span>
                </div>
                <div className="text-muted-foreground">
                  or 4 payments of <span className="text-foreground font-semibold">$199</span>
                </div>
                <div className="text-primary font-bold text-lg">Save $200 Today!</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6">
              <Button variant="hero" size="xl" className="btn-bounce group">
                Enroll Now - Save $200
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline-luxury" size="xl" className="btn-hover-lift">
                Start Today
              </Button>
            </div>

            {/* Money Back Guarantee */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              <span>30-day money-back guarantee</span>
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              <span>Instant access</span>
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              <span>Lifetime updates</span>
            </div>
          </div>

          {/* Right Column - Video */}
          <div className="animate-slide-in-right">
            <div className="video-container relative group">
              {/* YouTube Video */}
              <div className="video-responsive">
                <iframe
                  src="https://www.youtube.com/embed/tMH2lXtln00?rel=0&modestbranding=1&showinfo=0"
                  title="Interior Design Mastery Course Preview"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="rounded-3xl"
                />
              </div>
              
              {/* Video Overlay Badge */}
              <div className="absolute top-6 right-6 bg-primary/90 backdrop-blur-sm text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold">
                Course Preview
              </div>
            </div>

            {/* Video Stats */}
            <div className="mt-8 grid grid-cols-3 gap-6 text-center">
              <div className="space-y-2">
                <div className="text-2xl font-bold text-primary">50+</div>
                <div className="text-sm text-muted-foreground">Hours of Content</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-primary">30+</div>
                <div className="text-sm text-muted-foreground">Expert Instructors</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-primary">∞</div>
                <div className="text-sm text-muted-foreground">Lifetime Access</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse" />
        </div>
      </div>

      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -right-48 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -left-48 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>
      </div>
    </section>
  );
};

export default Hero;