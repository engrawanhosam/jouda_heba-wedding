"use client";
import { useCallback, useEffect, useRef, useState } from "react";

type Cfg = { desktopSpeed: number; mobileSpeed: number };

/**
 * تمرير تلقائي بطيء بـ requestAnimationFrame (بدون setInterval).
 * - توقفات ذكية عند العناصر التي تحمل data-pause (رقم بالميلي ثانية أو "stop").
 * - يتوقف فوراً عند أي تفاعل يدوي: عجلة، لمس، لوحة مفاتيح، ضغط على عنصر تفاعلي، تركيز على حقل، أو سحب شريط التمرير.
 * - العناصر التي تحمل data-autoscroll-ignore (أزرار التحكم نفسها) لا توقفه.
 */
export function useAutoScroll(cfg: Cfg) {
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const [progress, setProgress] = useState(0);
  const runningRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const cfgRef = useRef(cfg); cfgRef.current = cfg;
  const st = useRef({ pos: 0, last: 0, holdUntil: 0, lastY: 0, shown: 0, visited: new WeakSet<Element>() });
  const tick = useRef<(t: number) => void>(() => {});

  const cancel = () => { if (rafRef.current !== null) { cancelAnimationFrame(rafRef.current); rafRef.current = null; } };
  const schedule = () => { rafRef.current = requestAnimationFrame((n) => tick.current(n)); };

  const stop = useCallback(() => { runningRef.current = false; setRunning(false); cancel(); }, []);

  tick.current = (t: number) => {
    if (!runningRef.current) return;
    const s = st.current;
    const dt = Math.min((t - s.last) / 1000, 0.05); // يمنع القفزات بعد تأخر الإطارات
    s.last = t;
    const vh = window.innerHeight;
    const max = document.documentElement.scrollHeight - vh;
    if (t >= s.holdUntil) {
      document.querySelectorAll<HTMLElement>("[data-pause]").forEach((el) => {
        if (!runningRef.current || t < s.holdUntil || s.visited.has(el)) return;
        const top = el.getBoundingClientRect().top;
        if (top > vh * 0.25) return;
        s.visited.add(el);
        if (top < -vh * 0.25) return; // تجاوزه الضيف يدوياً
        const p = el.dataset.pause;
        if (p === "stop") { stop(); return; }
        const ms = Number(p) || 0;
        if (ms > 0) s.holdUntil = t + ms;
      });
    }
    if (!runningRef.current) return;
    if (t >= s.holdUntil) {
      const speed = window.innerWidth < 768 ? cfgRef.current.mobileSpeed : cfgRef.current.desktopSpeed;
      s.pos += speed * dt;
      window.scrollTo({ top: s.pos, behavior: "instant" as ScrollBehavior });
      s.lastY = window.scrollY;
      if (s.pos >= max - 1) { stop(); setFinished(true); setProgress(1); return; }
    }
    const pr = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
    if (Math.abs(pr - s.shown) > 0.004) { s.shown = pr; setProgress(pr); }
    schedule();
  };

  const start = useCallback(() => {
    if (runningRef.current) return; // يمنع تشغيل أكثر من Loop
    const s = st.current;
    s.pos = window.scrollY; s.lastY = window.scrollY; s.last = performance.now(); s.holdUntil = 0;
    runningRef.current = true; setRunning(true); setFinished(false);
    cancel(); schedule();
  }, []);

  const reset = useCallback(() => {
    stop();
    st.current = { pos: 0, last: 0, holdUntil: 0, lastY: 0, shown: 0, visited: new WeakSet<Element>() };
    setFinished(false); setProgress(0);
  }, [stop]);

  const toggle = useCallback(() => { if (runningRef.current) stop(); else start(); }, [start, stop]);

  useEffect(() => {
    const onManual = () => { if (runningRef.current) stop(); };
    const onKey = (e: KeyboardEvent) => { if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " ", "Spacebar"].includes(e.key)) onManual(); };
    const onPointer = (e: PointerEvent) => {
      const el = e.target as Element | null;
      if (!el || !el.closest) return;
      if (el.closest("[data-autoscroll-ignore]")) return;
      if (el.closest("button, a, input, textarea, select, label, [role=button]")) onManual();
    };
    const onFocus = (e: FocusEvent) => { const el = e.target as Element | null; if (el && el.matches && el.matches("input, textarea, select")) onManual(); };
    const onScroll = () => { if (runningRef.current && Math.abs(window.scrollY - st.current.lastY) > 3) stop(); };
    const onVis = () => {
      if (!runningRef.current) return;
      if (document.hidden) cancel();
      else { st.current.last = performance.now(); cancel(); schedule(); }
    };
    window.addEventListener("wheel", onManual, { passive: true });
    window.addEventListener("touchstart", onManual, { passive: true });
    window.addEventListener("touchmove", onManual, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    window.addEventListener("focusin", onFocus);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancel(); runningRef.current = false;
      window.removeEventListener("wheel", onManual); window.removeEventListener("touchstart", onManual); window.removeEventListener("touchmove", onManual);
      window.removeEventListener("keydown", onKey); window.removeEventListener("pointerdown", onPointer); window.removeEventListener("focusin", onFocus);
      window.removeEventListener("scroll", onScroll); document.removeEventListener("visibilitychange", onVis);
    };
  }, [stop]);

  return { running, finished, progress, start, stop, toggle, reset };
}
