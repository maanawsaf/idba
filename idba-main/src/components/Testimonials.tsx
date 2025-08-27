import { Star, Quote } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Martinez",
      role: "Interior Designer & Business Owner",
      location: "Los Angeles, CA",
      date: "December 2023",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b1e2?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      content: "IDBA completely transformed my approach to interior design. Within 8 months of completing the course, I launched my own design firm and landed my first $50K project. The business modules were game-changers!"
    },
    {
      name: "Michael Chen",
      role: "Residential Design Specialist", 
      location: "New York, NY",
      date: "November 2023",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      content: "The quality of instruction is exceptional. Learning from 18 different designers gave me diverse perspectives I never would have gained elsewhere. My client satisfaction scores have never been higher."
    },
    {
      name: "Emily Rodriguez",
      role: "Commercial Interior Designer",
      location: "Miami, FL", 
      date: "October 2023",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      content: "I was stuck in corporate design work, but IDBA gave me the confidence and skills to go freelance. I'm now earning 3x my previous salary and working on projects I'm passionate about."
    },
    {
      name: "David Thompson",
      role: "Luxury Home Designer",
      location: "San Francisco, CA",
      date: "September 2023", 
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      content: "The 3D visualization training alone was worth the entire course fee. My client presentations are now so professional that I close 85% of my proposals. Incredible ROI on this investment."
    },
    {
      name: "Lisa Park",
      role: "Sustainable Design Consultant",
      location: "Seattle, WA",
      date: "August 2023",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face", 
      rating: 5,
      content: "As someone transitioning careers, IDBA provided the perfect foundation. The instructors are incredibly supportive, and the community is amazing. I feel confident taking on any design challenge now."
    },
    {
      name: "Robert Johnson",
      role: "Hospitality Design Expert",
      location: "Las Vegas, NV",
      date: "July 2023",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      content: "The commercial design modules opened up an entirely new revenue stream for me. I'm now working with hotels and restaurants, projects I never thought I could handle. Thank you IDBA!"
    }
  ];

  return (
    <section className="section-padding bg-muted/20">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Student <span className="text-gradient-primary">Success Stories</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Real results from real students who transformed their careers
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="luxury-card group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Quote Icon */}
              <div className="mb-4">
                <Quote className="w-8 h-8 text-primary/30" />
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>

              {/* Content */}
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>

              {/* Author Info */}
              <div className="flex items-center space-x-3">
                <img 
                  src={testimonial.image} 
                  alt={`${testimonial.name} - Interior Design Student`}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold text-sm">{testimonial.name}</div>
                  <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                  <div className="text-xs text-muted-foreground">{testimonial.location} • {testimonial.date}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <div className="flex items-center justify-center space-x-8 text-sm text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 fill-primary text-primary" />
              <span>4.9/5 Average Rating</span>
            </div>
            <div>10,000+ Verified Reviews</div>
            <div>98% Completion Rate</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;