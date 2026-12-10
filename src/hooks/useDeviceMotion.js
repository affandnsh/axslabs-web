import { useState, useEffect } from 'react';

/**
 * Returns viewport and motion accessibility preferences so scroll-linked
 * parallax is disabled on mobile viewports (< 768px) and reduced-motion setups.
 */
export function useDeviceMotion() {
  const [state, setState] = useState(() => {
    if (typeof window === 'undefined') {
      return { isDesktop: false, prefersReducedMotion: false };
    }
    return {
      isDesktop: window.matchMedia('(min-width: 768px)').matches,
      prefersReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    };
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const desktopQuery = window.matchMedia('(min-width: 768px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => {
      setState({
        isDesktop: desktopQuery.matches,
        prefersReducedMotion: motionQuery.matches,
      });
    };

    update();
    desktopQuery.addEventListener('change', update);
    motionQuery.addEventListener('change', update);

    return () => {
      desktopQuery.removeEventListener('change', update);
      motionQuery.removeEventListener('change', update);
    };
  }, []);

  return {
    ...state,
    enableParallax: state.isDesktop && !state.prefersReducedMotion,
  };
}
