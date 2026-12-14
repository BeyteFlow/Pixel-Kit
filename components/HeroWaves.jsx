'use client';

import { useEffect, useRef, useState } from 'react';
import GradientWaves from './rb/GradientWaves/GradientWaves';

// Same look as the live hero (src/demo/Backgrounds/presets/GradientWaves.js),
// with the stage tilt the hero adds on top.
const LOOK = {
  horizonColor: '#5227FF',
  waveColor: '#FF9FFC',
  crestColor: '#FFFFFF',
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

const PRESETS = {
  dusk: {},
  ocean: {
    horizonColor: '#1e3a8a',
    waveColor: '#38bdf8',
    crestColor: '#e0f2fe',
    speed: 0.5,
    amplitude: 1.8,
    waveScale: 0.9,
    swell: 25,
    turbulence: 28,
    lightAngle: 150,
  },
  dune: {
    horizonColor: '#7c2d12',
    waveColor: '#fb923c',
    crestColor: '#fef3c7',
    speed: 0.2,
    amplitude: 3.2,
    waveScale: 0.45,
    waveRatio: 0.6,
    swell: 40,
    turbulence: 12,
    lightAngle: 60,
  },
  silk: {
    horizonColor: '#27272a',
    waveColor: '#a1a1aa',
    crestColor: '#ffffff',
    speed: 0.25,
    amplitude: 2.2,
    waveScale: 0.5,
    swell: 30,
    turbulence: 16,
    lightAngle: 130,
  },
  aurora: {
    horizonColor: '#064e3b',
    waveColor: '#34d399',
    crestColor: '#d1fae5',
    speed: 0.35,
    amplitude: 2.6,
    waveScale: 0.7,
    swell: 38,
    turbulence: 24,
    fogDepth: 12,
    lightAngle: 170,
  },
};

const LIGHT = {
  dusk: { lightMode: true, horizonColor: '#8b5cf6', waveColor: '#e879f9', crestColor: '#f5d0fe' },
  ocean: { lightMode: true, horizonColor: '#2563eb', waveColor: '#38bdf8', crestColor: '#e0f2fe' },
  dune: { lightMode: true, horizonColor: '#c2410c', waveColor: '#fb923c', crestColor: '#ffedd5' },
  silk: { lightMode: true, horizonColor: '#3f3f46', waveColor: '#a1a1aa', crestColor: '#f4f4f5' },
  aurora: { lightMode: true, horizonColor: '#047857', waveColor: '#34d399', crestColor: '#d1fae5' },
};

const ORDER = ['ocean', 'dune', 'dusk', 'silk', 'aurora'];
const CYCLE_MS = 6000;
const SWAP_MS = 900;
const STAGE = { tilt: 40 };

const isLight = () => document.documentElement.getAttribute('data-theme') === 'light';
const look = (preset, light) => ({ ...LOOK, ...PRESETS[preset], ...(light ? LIGHT[preset] : null), ...STAGE });
const mix = (a, b, t) => a + (b - a) * t;

/** The hero stage art: the real GradientWaves component, presets wired to the pills. */
export default function HeroWaves() {
  const wrap = useRef(null);
  const [values, setValues] = useState(() => look('dusk', false));
  const [visible, setVisible] = useState(false);
  const valuesRef = useRef(values);
  const stopRef = useRef(null);
  const presetRef = useRef('dusk');

  valuesRef.current = values;

  useEffect(() => {
    const node = wrap.current;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const inputs = () => Array.from(document.querySelectorAll('input[name="preset"]'));
    let alive = true;

    const choose = (value, instant) => {
      presetRef.current = value;
      const light = isLight();
      const target = look(value, light);
      stopRef.current?.();
      if (instant || reduced) {
        setValues(target);
        return;
      }
      const from = valuesRef.current;
      const start = performance.now();
      let raf = 0;
      const step = (now) => {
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

    // pills in the stage markup drive the art
    const checked = inputs().find((input) => input.checked);
    if (checked) choose(checked.value, true);
    const onChange = (event) => choose(event.target.value);
    inputs().forEach((input) => input.addEventListener('change', onChange));

    // light/dark gets its own palette on the live site
    const themeWatch = new MutationObserver(() => {
      if (alive) choose(presetRef.current, true);
    });
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    // keep the shader running only while the stage is on screen
    let onScreen = true;
    const io = new IntersectionObserver((entries) => {
      onScreen = entries.some((entry) => entry.isIntersecting);
      setVisible(onScreen);
    });
    if (node) io.observe(node);

    // the live hero cycles presets while idle
    let timer = 0;
    const cycle = () => {
      clearTimeout(timer);
      if (reduced) return;
      timer = setTimeout(() => {
        if (document.hidden || !onScreen) {
          cycle();
          return;
        }
        const next = ORDER[(ORDER.indexOf(presetRef.current) + 1) % ORDER.length];
        choose(next);
        const input = inputs().find((el) => el.value === next);
        if (input) input.checked = true;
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
      inputs().forEach((input) => input.removeEventListener('change', onChange));
    };
  }, []);

  return (
    <div className="hero-waves" ref={wrap} aria-hidden="true">
      <GradientWaves {...values} quality="high" intro paused={!visible} />
    </div>
  );
}
