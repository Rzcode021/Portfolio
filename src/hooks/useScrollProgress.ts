import { useEffect } from 'react';

export const useScrollProgress = (callback: (progress: number) => void) => {
  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const vh = window.innerHeight;
          // Clamp negative scroll in Safari elastic bounce
          const scrollY = Math.max(0, window.scrollY);
          const p = scrollY / vh;
          callback(p);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    
    // Initial call
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [callback]);
};
