'use client';

import { useEffect } from 'react';

export default function LandingFx() {
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cleanups: (() => void)[] = [];
    const on = (target: EventTarget, event: string, fn: EventListener, opts?: AddEventListenerOptions) => {
      target.addEventListener(event, fn, opts);
      cleanups.push(() => target.removeEventListener(event, fn, opts));
    };

    /* ---------- reveal on scroll ---------- */
    const reveal = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    if ('IntersectionObserver' in window && !reduced) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const target = e.target as HTMLElement;
          const siblings = Array.from(target.parentElement!.children);
          target.style.transitionDelay = `${(siblings.indexOf(target) % 3) * 70}ms`;
          target.classList.add('in');
          io.unobserve(target);
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
      reveal.forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    } else {
      reveal.forEach((el) => el.classList.add('in'));
    }

    /* ---------- topo contours ---------- */
    const contourCanvas = document.getElementById('contours') as HTMLCanvasElement | null;
    if (contourCanvas) {
      const ctx = contourCanvas.getContext('2d')!;
      let w = 0, h = 0, dpr = 1, raf = 0, t0 = 0;
      const clusters = [
        { x: .18, y: .62, s: 1.15, rot: .2, p: 0 },
        { x: .46, y: .4, s: .95, rot: -.5, p: 2.1 },
        { x: .72, y: .7, s: 1.3, rot: .9, p: 3.7 },
        { x: .9, y: .3, s: .8, rot: -1.2, p: 1.3 },
      ];
      const resize = () => {
        dpr = Math.min(devicePixelRatio || 1, 2);
        w = contourCanvas.clientWidth;
        h = contourCanvas.clientHeight;
        contourCanvas.width = Math.round(w * dpr);
        contourCanvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      const ring = (cx: number, cy: number, base: number, phase: number, alpha: number) => {
        ctx.beginPath();
        const steps = 120;
        for (let i = 0; i <= steps; i++) {
          const a = (i / steps) * Math.PI * 2;
          const wob = 1 + Math.sin(a * 3 + phase) * .13 + Math.sin(a * 7 - phase * .7) * .06;
          const r = base * wob;
          const px = cx + Math.cos(a) * r;
          const py = cy + Math.sin(a) * r * .58;
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
        ctx.stroke();
      };
      const paint = (t: number) => {
        ctx.fillStyle = '#0b090f';
        ctx.fillRect(0, 0, w, h);
        ctx.lineWidth = 1;
        const unit = Math.min(w, h) / 12;
        for (const c of clusters) {
          const phase = c.p + t * .35;
          ctx.save();
          ctx.translate(c.x * w, c.y * h);
          ctx.rotate(c.rot);
          for (let i = 0; i < 16; i++) {
            ring(0, 0, (10 + i * 6.4) * c.s * (unit / 22), phase + i * .18, .38 * (1 - i / 17));
          }
          ctx.restore();
        }
      };
      const loop = (ms: number) => {
        if (!t0) t0 = ms;
        paint((ms - t0) / 1000);
        raf = requestAnimationFrame(loop);
      };
      const start = () => {
        resize();
        if (reduced) paint(2.4);
        else if (!raf) { t0 = 0; raf = requestAnimationFrame(loop); }
      };
      on(window, 'resize', resize);
      on(document, 'visibilitychange', () => {
        cancelAnimationFrame(raf); raf = 0;
        if (!document.hidden) start();
      });
      start();
      cleanups.push(() => cancelAnimationFrame(raf));
    }

    /* ---------- letter burst ---------- */
    const letterCanvas = document.getElementById('letters') as HTMLCanvasElement | null;
    if (letterCanvas) {
      const ctx = letterCanvas.getContext('2d')!;
      const glyphs = 'XS8O0BXW';
      const draw = () => {
        const dpr = Math.min(devicePixelRatio || 1, 2);
        const w = letterCanvas.clientWidth;
        const h = letterCanvas.clientHeight;
        letterCanvas.width = Math.round(w * dpr);
        letterCanvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);
        const cx = w / 2, cy = h / 2;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        let seed = 7;
        const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
        for (let r = 0; r < 5; r++) {
          const rad = 22 + r * 17;
          const count = 8 + r * 5;
          for (let i = 0; i < count; i++) {
            const a = (i / count) * Math.PI * 2 + r * .35;
            ctx.save();
            ctx.translate(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
            ctx.rotate(a + Math.PI / 2);
            ctx.fillStyle = `rgba(255,255,255,${(.16 + r * .13) * (.6 + rnd() * .5)})`;
            ctx.font = `${Math.round(9 + r * 2)}px "Geist Mono", monospace`;
            ctx.fillText(glyphs[Math.floor(rnd() * glyphs.length)], 0, 0);
            ctx.restore();
          }
        }
        ctx.fillStyle = 'rgba(255,255,255,.65)';
        ctx.font = `500 ${Math.round(Math.min(w, h) * .12)}px Geist, sans-serif`;
        ctx.fillText('SX', cx, cy);
      };
      on(window, 'resize', draw);
      draw();
    }

    /* ---------- hold to confirm ---------- */
    const holdBtn = document.getElementById('hold-btn') as HTMLElement | null;
    if (holdBtn) {
      const label = holdBtn.querySelector('span')!;
      const HOLD = 900;
      let raf = 0, start = 0, done = false;
      const reset = () => {
        cancelAnimationFrame(raf);
        raf = 0;
        if (done) return;
        holdBtn.style.setProperty('--p', '0');
        label.textContent = 'Hold to confirm';
      };
      const finish = () => {
        done = true;
        holdBtn.classList.add('done');
        holdBtn.style.setProperty('--p', '1');
        label.textContent = 'Confirmed ✓';
        setTimeout(() => {
          done = false;
          holdBtn.classList.remove('done');
          holdBtn.style.setProperty('--p', '0');
          label.textContent = 'Hold to confirm';
        }, 1600);
      };
      const tick = (ms: number) => {
        const p = Math.min((ms - start) / HOLD, 1);
        holdBtn.style.setProperty('--p', p.toFixed(3));
        if (p >= 1) finish();
        else raf = requestAnimationFrame(tick);
      };
      const begin = (e: Event) => {
        if (done) return;
        e.preventDefault();
        start = performance.now();
        raf = requestAnimationFrame(tick);
      };
      on(holdBtn, 'pointerdown', begin);
      ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => on(holdBtn, ev, reset));
      on(holdBtn, 'keydown', (e) => {
        const key = (e as KeyboardEvent).key;
        const repeat = (e as KeyboardEvent).repeat;
        if ((key === ' ' || key === 'Enter') && !repeat) begin(e);
      });
      on(holdBtn, 'keyup', reset);
      on(holdBtn, 'blur', reset);
      cleanups.push(() => cancelAnimationFrame(raf));
    }

    /* ---------- terminal types the command ---------- */
    const cmdEl = document.querySelector<HTMLElement>('.term-cmd');
    if (cmdEl && !reduced) {
      const cmd = cmdEl.dataset.cmd ?? '';
      let i = 0, timer: ReturnType<typeof setTimeout> | undefined;
      const type = () => {
        cmdEl.textContent = cmd.slice(0, ++i);
        if (i < cmd.length) timer = setTimeout(type, 34);
      };
      timer = setTimeout(type, 700);
      cleanups.push(() => clearTimeout(timer));
    } else if (cmdEl) {
      cmdEl.textContent = cmdEl.dataset.cmd ?? '';
    }

    /* ---------- copy install command ---------- */
    const copyBtns = document.querySelectorAll<HTMLElement>('[data-copy]');
    copyBtns.forEach((copyBtn) => {
      const icon = copyBtn.innerHTML;
      on(copyBtn, 'click', async () => {
        try {
          await navigator.clipboard.writeText(copyBtn.dataset.copy ?? '');
          copyBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 12l5 5L20 6"/></svg>';
          setTimeout(() => { copyBtn.innerHTML = icon; }, 1400);
        } catch (e) {}
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
