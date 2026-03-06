import { useState, useEffect } from "react";

export default function useBreakpoint() {

  const [bp, setBp] = useState({
    isMobile: false,
    isTablet: false,
    isDesktop: true
  });

  useEffect(() => {

    const update = () => {

      const w = window.innerWidth;

      setBp({
        isMobile: w < 640,
        isTablet: w >= 640 && w < 1024,
        isDesktop: w >= 1024
      });

    };

    update();

    window.addEventListener("resize", update);

    return () => window.removeEventListener("resize", update);

  }, []);

  return bp;
}