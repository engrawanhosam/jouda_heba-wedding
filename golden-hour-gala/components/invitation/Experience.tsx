"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { MotionConfig, motion, useReducedMotion } from "framer-motion";
import { invitation } from "@/data/invitation";
import { useAutoScroll } from "@/lib/autoScroll";
import OpeningEnvelope from "./OpeningEnvelope";
import InvitationContent from "./InvitationContent";
import { PetalOverlay } from "./BackgroundLayer";
import MusicPlayer from "./MusicPlayer";
import AutoScrollControls from "./AutoScrollControls";

export default function Experience() {
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);   // تم تحميل محتوى الدعوة خلف المظروف
  const [overlay, setOverlay] = useState(true);    // المظروف ما زال ظاهراً
  const [envKey, setEnvKey] = useState(0);
  const [calm, setCalm] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [audioOk, setAudioOk] = useState(true);
  const audioRef = useRef<HTMLAudioElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const later = (fn: () => void, ms: number) => { timers.current.push(setTimeout(fn, ms)); };
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const auto = useAutoScroll({ desktopSpeed: invitation.autoScroll.desktopSpeed, mobileSpeed: invitation.autoScroll.mobileSpeed });
  const canAuto = invitation.autoScroll.enabled && !reduced;

  useEffect(() => { document.body.classList.toggle("locked", overlay); return () => document.body.classList.remove("locked"); }, [overlay]);

  const play = useCallback(async () => {
    const a = audioRef.current; if (!a) return;
    try { await a.play(); setPlaying(true); } catch { setPlaying(false); }
  }, []);
  const toggleMusic = useCallback(() => {
    const a = audioRef.current; if (!a) return;
    if (a.paused) void play(); else { a.pause(); setPlaying(false); }
  }, [play]);

  // الضغط على الختم/الزر: لفتة المستخدم => نحاول تشغيل الموسيقى ونحمّل المحتوى خلف المظروف
  const onOpen = () => { void play(); setMounted(true); };
  // انتهاء حركة المظروف
  const onDone = () => {
    setOverlay(false);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    if (canAuto) later(() => auto.start(), invitation.autoScroll.startDelayMs);
  };
  const replay = () => {
    timers.current.forEach(clearTimeout);
    auto.reset(); setCalm(false);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setMounted(false); setEnvKey((k) => k + 1); setOverlay(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <audio ref={audioRef} src={invitation.music.src} loop preload="none" onError={() => { setAudioOk(false); setPlaying(false); }} onEnded={() => setPlaying(false)} />
      {mounted && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}>
          <InvitationContent onCalm={setCalm} onReplay={replay} />
          <PetalOverlay calm={calm} />
          {!overlay && <MusicPlayer playing={playing} available={audioOk} onToggle={toggleMusic} />}
          {!overlay && canAuto && <AutoScrollControls running={auto.running} finished={auto.finished} progress={auto.progress} onToggle={auto.toggle} />}
        </motion.div>
      )}
      {overlay && <OpeningEnvelope key={envKey} onOpen={onOpen} onDone={onDone} />}
    </MotionConfig>
  );
}
