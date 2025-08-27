import { Users, Award, BookOpen, Star } from "lucide-react";

const InstructorAuthority = () => {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Learn from the 
              <span className="text-gradient-primary"> Best in the Industry</span>
            </h2>
            
            <div className="bg-card/80 rounded-2xl p-6 border border-border mb-8">
              <div className="text-center mb-4">
                <div className="text-3xl font-bold text-primary mb-2">30+</div>
                <div className="text-sm text-muted-foreground">World-Class Instructors</div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-center text-sm">
                <div>
                  <div className="text-xl font-bold text-primary">18</div>
                  <div className="text-muted-foreground">Professional Designers</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-primary">12</div>
                  <div className="text-muted-foreground">Licensed Architects</div>
                </div>
              </div>
            </div>

            <blockquote className="bg-muted/30 rounded-xl p-6 border-l-4 border-primary mb-8">
              <p className="text-lg mb-4 italic">
                "Our mission is to democratize world-class design education. Every student deserves access to the same caliber of training that elite designers receive."
              </p>
              <footer className="text-sm text-muted-foreground">
                — IDBA Teaching Team
              </footer>
            </blockquote>

            {/* Credentials */}
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-sm">Industry Awards</div>
                  <div className="text-xs text-muted-foreground">200+ combined awards</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-sm">Teaching Experience</div>
                  <div className="text-xs text-muted-foreground">50+ years combined</div>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-sm">Students Taught</div>
                  <div className="text-xs text-muted-foreground">10,000+ professionals</div>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Star className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-sm">Student Rating</div>
                  <div className="text-xs text-muted-foreground">4.9/5 average score</div>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative">
            <div className="bg-card/50 rounded-3xl p-8 border border-border">
              <h3 className="text-2xl font-bold mb-6 text-center">Meet Your Instructors</h3>
              
              {/* Instructor Grid */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                {[1,2,3,4,5,6,7,8,9].map((i) => (
                  <div key={i} className="aspect-square bg-primary/10 rounded-xl flex items-center justify-center">
                    <Users className="w-8 h-8 text-primary/60" />
                  </div>
                ))}
              </div>

              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-4">
                  Learn from award-winning professionals with decades of experience in residential, commercial, and luxury design projects.
                </p>
                <div className="flex items-center justify-center space-x-4 text-xs text-muted-foreground">
                  <span>Featured in Forbes</span>
                  <span>•</span>
                  <span>Elle Decor Alumni</span>
                  <span>•</span>
                  <span>AD100 Members</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InstructorAuthority;