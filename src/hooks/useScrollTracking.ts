import { trackScrollDepth } from "@/lib/analytics";
import { trackScrollMilestone as trackFBScrollMilestone } from "@/lib/facebook-pixel";
import { trackScrollDepthReached } from "@/lib/rybbit-tracking";
import { trackCBQScrollDepth } from "@/lib/signals-gateway";
import { useEffect, useRef, useState } from "react";

export const useScrollTracking = () => {
  const [scrollPercentage, setScrollPercentage] = useState(0);
  const trackedMilestones = useRef(new Set<number>());

  useEffect(() => {
    const milestones = [25, 50, 75, 90, 100];

    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight =
        document.documentElement.scrollHeight - windowHeight;
      const scrollTop = window.scrollY;
      const percentage = Math.round((scrollTop / documentHeight) * 100);

      setScrollPercentage(percentage);

      // Track milestone percentages
      milestones.forEach((milestone) => {
        if (
          percentage >= milestone &&
          !trackedMilestones.current.has(milestone)
        ) {
          trackedMilestones.current.add(milestone);
          trackScrollDepth(milestone);

          // Track en Facebook Pixel
          trackFBScrollMilestone(milestone);

          // Track en Signals Gateway
          trackCBQScrollDepth(milestone);

          // Track en Rybbit Analytics
          trackScrollDepthReached({ depth_percentage: milestone as 25 | 50 | 75 | 90 | 100 });
        }
      });
    };

    // Add throttle for performance
    let ticking = false;
    const scrollHandler = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", scrollHandler);

    // Check initial scroll position
    handleScroll();

    return () => {
      window.removeEventListener("scroll", scrollHandler);
    };
  }, []);

  return scrollPercentage;
};
