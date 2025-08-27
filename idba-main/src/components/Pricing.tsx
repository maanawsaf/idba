import { Button } from "@/components/ui/button";
import { Check, Clock, Shield, Zap } from "lucide-react";

const Pricing = () => {
  const features = [
    "Complete 8-module curriculum",
    "100+ premium video lessons", 
    "Lifetime access to all content",
    "Private student community",
    "Live monthly Q&A sessions",
    "Downloadable resources & templates",
    "Certificate of completion",
    "30-day money-back guarantee",
    "Mobile app access",
    "Updates & new content included"
  ];

  return (
    <section id="pricing" className="section-padding bg-muted/20">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gradient-primary">Limited Time</span> Offer
          </h2>
          <p className="text-xl text-muted-foreground">
            Transform your passion into profit with our comprehensive program
          </p>
        </div>

        {/* Pricing Card */}
        <div className="luxury-card max-w-2xl mx-auto text-center relative overflow-hidden">
          {/* Discount Badge */}
          <div className="absolute -top-3 -right-3 bg-destructive text-destructive-foreground px-4 py-2 rounded-full text-sm font-semibold transform rotate-12">
            Save $200!
          </div>

          {/* Urgency Banner */}
          <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 mb-8">
            <div className="flex items-center justify-center space-x-2 text-primary">
              <Clock className="w-4 h-4" />
              <span className="text-sm font-semibold">Limited Time: Enrollment closes in 7 days</span>
            </div>
          </div>

          {/* Pricing */}
          <div className="mb-8">
            <div className="flex items-center justify-center space-x-4 mb-4">
              <span className="text-2xl text-muted-foreground line-through">$999</span>
              <span className="text-5xl font-bold text-primary">$799</span>
            </div>
            <div className="text-muted-foreground mb-4">One-time payment</div>
            
            {/* Payment Options */}
            <div className="bg-card/50 rounded-xl p-4 border border-border">
              <div className="text-sm text-muted-foreground mb-2">Or pay in installments:</div>
              <div className="text-xl font-semibold">4 payments of $199</div>
              <div className="text-xs text-muted-foreground">0% interest • No fees</div>
            </div>
          </div>

          {/* Features List */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-4">Everything Included:</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-left max-w-lg mx-auto">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="space-y-4">
            <Button variant="hero" size="xl" className="w-full">
              Enroll Now - Save $200
            </Button>
            <Button variant="outline-luxury" size="lg">
              Choose Payment Plan
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-8 pt-6 border-t border-border">
            <div className="flex items-center justify-center space-x-6 text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Shield className="w-4 h-4 text-primary" />
                <span>30-day guarantee</span>
              </div>
              <div className="flex items-center space-x-1">
                <Zap className="w-4 h-4 text-primary" />
                <span>Instant access</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4 text-primary" />
                <span>Lifetime updates</span>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Trust Elements */}
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground mb-4">
            Join 10,000+ successful interior designers who started with IDBA
          </p>
          <div className="flex items-center justify-center space-x-8 text-xs text-muted-foreground">
            <span>✓ SSL Secured Payment</span>
            <span>✓ 256-bit Encryption</span>
            <span>✓ PCI Compliant</span>
          </div>
        </div>

        {/* Free Content Teaser */}
        <div className="mt-16 bg-card/50 rounded-2xl p-8 border border-border text-center">
          <h3 className="text-2xl font-bold mb-4">Not Ready Yet?</h3>
          <p className="text-muted-foreground mb-6">
            Download our free Interior Design Starter Guide with 5 essential tips to get started.
          </p>
          <Button variant="outline-luxury" size="lg">
            Download Free Guide
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Pricing;