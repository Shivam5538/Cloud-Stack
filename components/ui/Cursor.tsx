'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useMediaQuery } from '@/hooks/useMediaQuery';

type CursorMode = 'default' | 'link' | 'text';

/**
 * Clean, zero-lag dark-theme cursor:
 * - Inner core updates synchronously in mousemove (0ms latency).
 * - default: crisp white dot + subtle dark-glass outer ring
 * - link (buttons, links, cards): clean monochrome pointer-hand click cursor
 * - text (inputs/textareas): slim vertical electric-blue I-beam bar
 * - Disabled on mobile/touch devices and prefers-reduced-motion.
 */
export function Cursor() {
  const reducedMotion = useReducedMotion();
  const isDesktopPointer = useMediaQuery('(pointer: fine) and (min-width: 768px)');

  const [mode, setMode] = useState<CursorMode>('default');
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  const coreRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<CursorMode>('default');
  const visibleRef = useRef(false);
  const mouse = useRef({ x: -100, y: -100 });
  const pos = useRef({ x: -100, y: -100 });
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    if (!isDesktopPointer || reducedMotion) {
      document.documentElement.classList.remove('custom-cursor-enabled');
      return;
    }

    document.documentElement.classList.add('custom-cursor-enabled');

    const tick = () => {
      const dx = mouse.current.x - pos.current.x;
      const dy = mouse.current.y - pos.current.y;

      pos.current.x += dx * 0.26;
      pos.current.y += dy * 0.26;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${pos.current.x.toFixed(1)}px, ${pos.current.y.toFixed(1)}px, 0)`;
      }

      if (Math.abs(dx) > 0.15 || Math.abs(dy) > 0.15) {
        rafId.current = requestAnimationFrame(tick);
      } else {
        rafId.current = null;
      }
    };

    const startLoop = () => {
      if (rafId.current === null) {
        rafId.current = requestAnimationFrame(tick);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;

      if (coreRef.current) {
        coreRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }

      if (!visibleRef.current) {
        pos.current.x = x;
        pos.current.y = y;
        if (ringRef.current) {
          ringRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        }
        visibleRef.current = true;
        setVisible(true);
      }

      mouse.current.x = x;
      mouse.current.y = y;
      startLoop();

      const target = e.target as HTMLElement | null;
      if (!target) return;

      let nextMode: CursorMode = 'default';
      if (target.closest('input, textarea, [contenteditable="true"]')) {
        nextMode = 'text';
      } else if (target.closest('a, button, [role="button"], select, summary')) {
        nextMode = 'link';
      }

      if (nextMode !== modeRef.current) {
        modeRef.current = nextMode;
        setMode(nextMode);
      }
    };

    const onMouseLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };
    const onMouseDown = () => setPressed(true);
    const onMouseUp = () => setPressed(false);

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);

    return () => {
      document.documentElement.classList.remove('custom-cursor-enabled');
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      if (rafId.current !== null) cancelAnimationFrame(rafId.current);
    };
  }, [isDesktopPointer, reducedMotion]);

  if (!isDesktopPointer || reducedMotion) return null;

  const isText = mode === 'text';
  const isLink = mode === 'link';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-cursor transition-opacity duration-150"
      style={{ opacity: visible ? 1 : 0 }}
    >
      {/* 0ms-latency precision core */}
      <div ref={coreRef} className="fixed top-0 left-0 will-change-transform">
        {isText ? (
          <div className="-translate-x-1/2 -translate-y-1/2 h-5 w-[2px] rounded-full bg-spectrum-blue shadow-[0_0_10px_rgba(79,140,255,0.75)]" />
        ) : isLink ? (
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className={`-translate-x-[7px] -translate-y-[2px] drop-shadow-[0_4px_12px_rgba(0,0,0,0.75)] transition-transform duration-100 ${
              pressed ? 'scale-90' : 'scale-100'
            }`}
          >
            <path
              d="M7.5 2.5a1.5 1.5 0 0 1 3 0v6.2l.8-.4a1.5 1.5 0 0 1 2.2 1.3v.4l.8-.3a1.5 1.5 0 0 1 2.1 1.4v.5l.7-.2a1.5 1.5 0 0 1 1.9 1.4v3.4c0 3.2-2.4 5.8-5.6 5.8h-2.1c-2.2 0-4.2-1.2-5.2-3.1l-2.3-4.2a1.4 1.4 0 0 1 2.2-1.7l1.5 1.3V2.5Z"
              fill="#ffffff"
              stroke="#08080a"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
        ) : (
          <div
            className={`-translate-x-1/2 -translate-y-1/2 rounded-full transition-[width,height,opacity,background-color] duration-150 ${
              pressed
                ? 'h-2.5 w-2.5 bg-white opacity-100'
                : 'h-1.5 w-1.5 bg-white opacity-95'
            }`}
          />
        )}
      </div>

      {/* Smooth dark-glass outer ring (default state only) */}
      <div ref={ringRef} className="fixed top-0 left-0 will-change-transform">
        {isText || isLink ? null : (
          <div
            className={`-translate-x-1/2 -translate-y-1/2 rounded-full border backdrop-blur-[2px] transition-[width,height,border-color,background-color,box-shadow,transform,opacity] duration-200 ease-out ${
              pressed ? 'scale-75' : 'scale-100'
            } h-7 w-7 border-white/25 bg-bg/35 opacity-100 shadow-[0_4px_16px_rgba(0,0,0,0.5)]`}
          />
        )}
      </div>
    </div>
  );
}
