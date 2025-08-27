import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

const StickyCTA = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset;
      const windowHeight = window.innerHeight;
      
      // Show after scrolling past the hero section
      setIsScrolled(scrollTop > windowHeight * 0.5);
      
      // Hide when near the pricing section (assuming it's near the bottom)
      const documentHeight = document.documentElement.scrollHeight;
      const isNearBottom = scrollTop + windowHeight > documentHeight - 1000;
      
      setIsVisible(isScrolled && !isNearBottom);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isScrolled]);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
      <div className="bg-background/95 backdrop-blur-md border-t border-border p-4">
        <div className="flex items-center justify-between max-w-sm mx-auto">
          <div className="flex-1">
            <div className="text-sm font-semibold">Save $200 Today!</div>
            <div className="text-xs text-muted-foreground">Limited time offer</div>
          </div>
          <Button variant="cta" size="sm" className="flex-shrink-0">
            Enroll Now
          </Button>
        </div>
      </div>
    </div>
  );
};

export default StickyCTA;