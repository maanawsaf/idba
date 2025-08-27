import { useState } from "react";
import { ChevronDown, ChevronRight, Star } from "lucide-react";

const CourseOutline = () => {
  const [expandedModule, setExpandedModule] = useState<number | null>(1);

  const modules = [
    {
      id: 1,
      title: "Foundation & Design Principles",
      duration: "3 weeks",
      popular: true,
      topics: [
        "Color theory and psychology",
        "Space planning fundamentals", 
        "Lighting design mastery",
        "Texture and material selection"
      ]
    },
    {
      id: 2,
      title: "Client Management & Communication",
      duration: "2 weeks", 
      popular: true,
      topics: [
        "Client consultation strategies",
        "Project proposal creation",
        "Managing difficult clients",
        "Professional presentation skills"
      ]
    },
    {
      id: 3,
      title: "3D Design & Visualization",
      duration: "4 weeks",
      popular: false,
      topics: [
        "SketchUp and AutoCAD basics",
        "3D rendering techniques",
        "Virtual reality presentations",
        "Technical drawing standards"
      ]
    },
    {
      id: 4,
      title: "Business Strategy & Marketing",
      duration: "3 weeks",
      popular: true,
      topics: [
        "Building your design brand",
        "Social media marketing",
        "Pricing strategies",
        "Client acquisition systems"
      ]
    },
    {
      id: 5,
      title: "Project Management & Workflow",
      duration: "2 weeks",
      popular: false,
      topics: [
        "Timeline and budget management",
        "Vendor and contractor relations",
        "Quality control processes",
        "Project delivery systems"
      ]
    },
    {
      id: 6,
      title: "Sustainable & Eco-Friendly Design",
      duration: "2 weeks",
      popular: true,
      topics: [
        "Green building materials",
        "Energy-efficient solutions",
        "Sustainable design practices",
        "LEED certification basics"
      ]
    },
    {
      id: 7,
      title: "Commercial & Hospitality Design",
      duration: "3 weeks",
      popular: false,
      topics: [
        "Office space optimization",
        "Restaurant and retail design",
        "Hotel and hospitality projects",
        "ADA compliance requirements"
      ]
    },
    {
      id: 8,
      title: "Advanced Portfolio & Career Launch",
      duration: "2 weeks",
      popular: false,
      topics: [
        "Professional portfolio creation",
        "Interview and presentation skills",
        "Freelancing vs. employment",
        "Industry networking strategies"
      ]
    }
  ];

  return (
    <section id="course" className="section-padding bg-muted/20">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Complete <span className="text-gradient-primary">Course Outline</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            8 comprehensive modules designed to take you from beginner to professional
          </p>
        </div>

        {/* Modules */}
        <div className="space-y-4">
          {modules.map((module, index) => (
            <div 
              key={module.id}
              className="luxury-card group cursor-pointer"
              onClick={() => setExpandedModule(expandedModule === module.id ? null : module.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary font-bold">
                    {module.id}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="text-lg font-semibold">{module.title}</h3>
                      {module.popular && (
                        <div className="flex items-center space-x-1 bg-primary/20 text-primary px-2 py-1 rounded-full text-xs">
                          <Star className="w-3 h-3 fill-current" />
                          <span>Popular</span>
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{module.duration}</p>
                  </div>
                </div>
                <div className="text-primary">
                  {expandedModule === module.id ? (
                    <ChevronDown className="w-5 h-5" />
                  ) : (
                    <ChevronRight className="w-5 h-5" />
                  )}
                </div>
              </div>

              {/* Expanded Content */}
              {expandedModule === module.id && (
                <div className="mt-6 pt-6 border-t border-border animate-fade-in-up">
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {module.topics.map((topic, topicIndex) => (
                      <li key={topicIndex} className="flex items-center space-x-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        <span className="text-sm text-muted-foreground">{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Course Summary Card */}
        <div className="mt-12 bg-card border border-border rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">Complete Program Includes</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div>
              <div className="text-2xl font-bold text-primary mb-2">21 Weeks</div>
              <div className="text-muted-foreground">Total Duration</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary mb-2">100+</div>
              <div className="text-muted-foreground">Video Lessons</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary mb-2">Lifetime</div>
              <div className="text-muted-foreground">Access</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CourseOutline;