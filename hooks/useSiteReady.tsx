'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface SiteReadyContextValue {
  ready: boolean;
  setPreloaderDone: () => void;
}

const SiteReadyContext = createContext<SiteReadyContextValue>({
  ready: false,
  setPreloaderDone: () => {},
});

export function useSiteReady() {
  return useContext(SiteReadyContext);
}

/**
 * Global readiness gate:
 * Becomes `true` only after document.fonts.ready AND the preloader/overlay has lifted.
 * Above-the-fold hero animations wait for `ready` so they never play behind the preloader.
 */
export function SiteReadyProvider({ children }: { children: React.ReactNode }) {
  const reducedMotion = useReducedMotion();
  const [fontsReady, setFontsReady] = useState(false);
  const [preloaderDone, setPreloaderDoneState] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setFontsReady(true);
      setPreloaderDoneState(true);
      return;
    }

    if (typeof window !== 'undefined' && sessionStorage.getItem('cs_preloaded') === '1') {
      setPreloaderDoneState(true);
    }

    if (document.fonts?.ready) {
      document.fonts.ready
        .then(() => setFontsReady(true))
        .catch(() => setFontsReady(true));
    } else {
      setFontsReady(true);
    }
  }, [reducedMotion]);

  const ready = reducedMotion || (fontsReady && preloaderDone);

  return (
    <SiteReadyContext.Provider
      value={{
        ready,
        setPreloaderDone: () => setPreloaderDoneState(true),
      }}
    >
      {children}
    </SiteReadyContext.Provider>
  );
}
