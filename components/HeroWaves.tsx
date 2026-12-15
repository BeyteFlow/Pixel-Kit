'use client';

import { useEffect, useRef, useState } from 'react';
import GradientWaves from './rb/GradientWaves/GradientWaves';

// The real GradientWaves component, framed as the hero plate. One preset per
// idle cycle so the plate keeps moving without asking for input.
type Preset = 'dusk' | 'dune' | 'silk';

const LOOK = {
  horizonColor: '#2a0f06',
  waveColor: '#ff4d1f',
  crestColor: '#ffe9df',
  lightMode: false,
  speed: 0.4,
  amplitude: 2.5,
  waveScale: 0.6,
  waveRatio: 0.9,
  swell: 35,
  turbulence: 20,
  tilt: 64,
  zoom: 1,
  height: 5.5,
  fogDepth: 15,
  relief: 1,
  lightAngle: 120,
  sheen: 0,
  brightness: 1,
  opacity: 1,
  grain: 0.2,
};

const PRESETS: Record<Preset, Partial<typeof LOOK>> = {
  dusk: {},
  dune: {
    horizonColor: '#2b1a05',
    waveColor: '#f0a13a',
    crestColor: '#fff3da',
    speed: 0.2,
    amplitude: 3.2,
    waveScale: 0.45,
    waveRatio: 0.6,
    swell: 40,
    turbulence: 12,
    lightAngle: 60,
  },
  silk: {
    horizonColor: '#242322',
    waveColor: '#c9c4b8',
    crestColor: '#ffffff',
    speed: 0.25,
    amplitude: 2.2,
    waveScale: 0.5,
    swell: 30,
    turbulence: 16,
    lightAngle: 130,
  },
};

const LIGHT: Record<Preset, Partial<typeof LOOK>> = {
  dusk: { lightMode: true, horizonColor: '#c2410c', waveColor: '#ff8a5c', crestColor: '#ffe3d6' },
  dune: { lightMode: true, horizonColor: '#92400e', waveColor: '#fbbf24', crestColor: '#fff7e0' },
  silk: { lightMode: true, horizonColor: '#44403c', waveColor: '#a8a29e', crestColor: '#f5f5f4' },
};

const ORDER: Preset[] = ['dusk', 'dune'];
const CYCLE_MS = 6500;
const SWAP_MS = 900;

const look = (preset: Preset, light: boolean): typeof LOOK => ({ ...LOOK, ...PRESETS[preset], ...(light ? LIGHT[preset] : null) });
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export default function HeroWaves() {
  const wrap = useRef<HTMLDivElement | null>(null);
  const [values, setValues] = useState<typeof LOOK>(() => look('dusk', false));
  const [visible, setVisible] = useState(false);
  const valuesRef = useRef(values);
  const stopRef = useRef<(() => void) | null>(null);
  const presetRef = useRef<Preset>('dusk');

  valuesRef.current = values;

  useEffect(() => {
    const node = wrap.current;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let alive = true;

    const choose = (value: Preset, instant?: boolean) => {
      presetRef.current = value;
      const target = look(value, document.documentElement.dataset.theme === 'light');
      stopRef.current?.();
      if (instant || reduced) {
        setValues(target);
        return;
      }
      const from = valuesRef.current;
      const start = performance.now();
      let raf = 0;
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / SWAP_MS);
        const eased = 1 - Math.pow(1 - t, 3);
        const next = { ...target };
        next.amplitude = mix(from.amplitude, target.amplitude, eased);
        next.swell = mix(from.swell, target.swell, eased);
        setValues(next);
        if (t < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
      stopRef.current = () => cancelAnimationFrame(raf);
    };

    // light and dark get their own palette
    const themeWatch = new MutationObserver(() => {
      if (alive) choose(presetRef.current, true);
    });
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    // keep the shader running only while the plate is on screen
    let onScreen = true;
    const io = new IntersectionObserver((entries) => {
      onScreen = entries.some((entry) => entry.isIntersecting);
      setVisible(onScreen);
    });
    if (node) io.observe(node);

    let timer: ReturnType<typeof setTimeout> | undefined;
    const cycle = () => {
      clearTimeout(timer);
      if (reduced) return;
      timer = setTimeout(() => {
        if (document.hidden || !onScreen) {
          cycle();
          return;
        }
        choose(ORDER[(ORDER.indexOf(presetRef.current) + 1) % ORDER.length]);
        cycle();
      }, CYCLE_MS);
    };
    cycle();

    return () => {
      alive = false;
      clearTimeout(timer);
      stopRef.current?.();
      io.disconnect();
      themeWatch.disconnect();
    };
  }, []);

  return (
    <div className="hero-waves" ref={wrap} aria-hidden="true">
      <GradientWaves {...values} quality="high" intro paused={!visible} style={undefined} />
    </div>
  );
}
