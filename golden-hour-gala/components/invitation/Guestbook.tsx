"use client";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { invitation } from "@/data/invitation";
import { addWish, cooldownRemaining, fetchWishes, isSharedStorage, type Wish } from "@/lib/guestbook-service";
import { LIMITS, validateWish } from "@/lib/validation";
import { pauseOf } from "./Reveal";
import Reveal from "./Reveal";
import GoldenBloom from "./GoldenBloom";
import { BloomSvg, Bouquet } from "./Botany";

const EASE = [0.22, 1, 0.36, 1] as const;
const TINTS = ["#FFFCF7", "#F7E9E4", "#EEF0E6", "#F8EEDC"];
const dateFmt = (iso: string) => { try { return new Intl.DateTimeFormat("ar", { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso)); } catch { return ""; } };

export default function Guestbook() {
  const w = invitation.wishes;
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const [trap, setTrap] = useState(""); // فخ للروبوتات
  const [err, setErr] = useState<{ name?: string; message?: string }>({});
  const [info, setInfo] = useState("");
  const [sending, setSending] = useState(false);
  const [bloom, setBloom] = useState(false);
  const [approved, setApproved] = useState<Wish[] | null>(null);
  const [mine, setMine] = useState<Wish[]>([]); // رسائل هذه الجلسة (قد تنتظر المراجعة)
  const [loadErr, setLoadErr] = useState(false);
  const [visible, setVisible] = useState(9);

  const load = useCallback(async () => {
    try { setApproved(await fetchWishes()); setLoadErr(false); } catch { setLoadErr(true); }
  }, []);
  useEffect(() => { void load(); const id = setInterval(load, 60000); return () => clearInterval(id); }, [load]);

  const submit = async () => {
    setInfo("");
    const e = validateWish(name, msg);
    setErr(e);
    if (e.name || e.message || sending) return;
    if (trap) { setMsg(""); setInfo(w.success); return; } // روبوت: نتظاهر بالنجاح دون حفظ
    const wait = cooldownRemaining();
    if (wait > 0) { setInfo(`شكراً لكم، يمكنكم إرسال كلمة أخرى بعد ${wait} ثانية.`); return; }
    setSending(true);
    try {
      const wish = await addWish(name, msg);
      setMine((m) => [wish, ...m]);
      if (!isSharedStorage || w.autoApprove) setApproved((a) => [wish, ...(a ?? [])]);
      setMsg(""); setBloom(true); setTimeout(() => setBloom(false), 3200);
      setInfo(w.success);
    } catch { setInfo("تعذّر إرسال كلمتكم الآن، حاولوا مرة أخرى بعد قليل."); }
    setSending(false);
  };

  const pendingMine = isSharedStorage && !w.autoApprove ? mine : [];
  const list: (Wish & { pending?: boolean })[] = [...pendingMine.map((x) => ({ ...x, pending: true })), ...(approved ?? [])];
  const field = "w-full bg-transparent px-1 py-2 text-charcoal placeholder:text-mocha/60 outline-none transition focus:bg-pearl/70";

  return (
    <section aria-label="دفتر الأمنيات" data-pause={pauseOf("wishes")} className="relative w-full overflow-hidden px-4 py-[clamp(4rem,9vw,8rem)]">
      <Reveal className="relative z-10 mx-auto w-[min(94vw,900px)] text-center">
        <h2 className="gold-text font-amiri text-[clamp(2rem,4.4vw,3.8rem)] font-bold leading-snug">{w.title}</h2>
        <p className="mx-auto mt-3 max-w-[48ch] font-amiri text-[clamp(1.15rem,2vw,1.7rem)] leading-[2] text-charcoal">{w.intro}</p>

        <div className="frame relative mx-auto mt-9 px-5 pb-6 pt-7 text-start md:px-10 md:pt-10" style={{ background: "rgba(255,252,247,.92)", borderRadius: 24 }}>
          <BloomSvg size={60} set="ivory" className="absolute -top-6 right-8" /><BloomSvg size={44} set="blush" className="absolute -top-4 right-24" />
          <label htmlFor="g-name" className="text-sm text-mocha">{w.nameLabel}</label>
          <input id="g-name" value={name} maxLength={LIMITS.name} onChange={(e) => setName(e.target.value)} placeholder={w.namePlaceholder} autoComplete="name" aria-invalid={!!err.name} aria-describedby={err.name ? "g-name-err" : undefined} className={`${field} border-b border-champ font-amiri text-xl focus:border-caramel md:text-2xl`} />
          {err.name && <p id="g-name-err" role="alert" className="mt-1 text-sm text-[#9B4B3B]">{err.name}</p>}
          <label htmlFor="g-msg" className="mt-6 block text-sm text-mocha">{w.messageLabel}</label>
          <textarea id="g-msg" value={msg} maxLength={LIMITS.message} onChange={(e) => setMsg(e.target.value)} placeholder={w.messagePlaceholder} rows={5} aria-invalid={!!err.message} aria-describedby={err.message ? "g-msg-err" : undefined} className={`${field} resize-none border-b border-champ font-amiri text-xl leading-[2.1] focus:border-caramel md:text-2xl`} />
          {err.message && <p id="g-msg-err" role="alert" className="mt-1 text-sm text-[#9B4B3B]">{err.message}</p>}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap} onChange={(e) => setTrap(e.target.value)} className="absolute -left-[9999px] h-0 w-0 opacity-0" />
          <div className="mt-4 flex items-center justify-between gap-3">
            <span className="text-xs text-mocha">{msg.length}/{LIMITS.message}</span>
            <AnimatePresence>{bloom && <motion.div key="b" initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7, ease: EASE }} style={{ width: 64, height: 64 }} aria-hidden><GoldenBloom size="100%" id="gb-wish" /></motion.div>}</AnimatePresence>
          </div>
        </div>

        <button type="button" onClick={submit} disabled={sending} className="gold-btn mt-7 min-h-[3.5rem] rounded-full px-10 py-3 text-lg font-bold text-charcoal">{sending ? "جارٍ الإرسال..." : w.button}</button>
        <p role="status" aria-live="polite" className="mx-auto mt-4 min-h-7 max-w-lg font-amiri text-lg leading-relaxed text-gold">{info}</p>
        {!isSharedStorage && <p className="mx-auto mt-1 max-w-lg text-xs text-mocha">وضع المعاينة: الرسائل تُحفظ على هذا الجهاز فقط ولا تظهر لبقية الزوار حتى يتم ربط قاعدة بيانات Supabase.</p>}
        {isSharedStorage && !w.autoApprove && mine.length > 0 && <p className="mx-auto mt-1 max-w-lg text-xs text-mocha">تظهر كلماتكم لجميع الزوار بعد مراجعتها.</p>}
      </Reveal>

      <div className="relative z-10 mx-auto mt-14 w-[min(94vw,1250px)]">
        <div className="mb-8 flex items-center justify-center gap-4"><span className="hairline w-12 md:w-28" /><h3 className="font-amiri text-[clamp(1.6rem,3vw,2.5rem)] text-charcoal">{w.wallTitle}</h3><span className="hairline w-12 md:w-28" /></div>
        {loadErr && <p className="text-center text-sm text-mocha">تعذّر تحميل الكلمات الآن، حاولوا لاحقاً.</p>}
        {approved && list.length === 0 && !loadErr && <p className="text-center font-amiri text-xl text-mocha">كونوا أول من يترك لنا كلمة جميلة ♡</p>}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence initial={false}>
            {list.slice(0, visible).map((x, i) => (
              <motion.article key={x.id + (x.pending ? "p" : "")} layout initial={{ opacity: 0, y: 22, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.8, delay: Math.min(i, 6) * 0.06, ease: EASE }}
                className="relative px-6 pb-6 pt-8 text-start" style={{ background: TINTS[i % TINTS.length], border: "1px solid #DCC39F", borderRadius: i % 2 ? "26px 6px 26px 6px" : "6px 26px 6px 26px", boxShadow: "inset 0 0 0 4px rgba(255,252,247,.55), 0 16px 28px -20px rgba(73,62,53,.5)" }}>
                <BloomSvg size={34} set={(["blush", "peach", "ivory", "rose"] as const)[i % 4]} className="absolute -top-3 right-5" />
                <p className="font-amiri text-[1.25rem] leading-[2] text-charcoal md:text-[1.35rem]" style={{ overflowWrap: "anywhere" }}>{x.message}</p>
                <div className="mt-4 flex items-center justify-between gap-2 text-sm"><span className="font-bold text-gold">{x.guest_name}</span><span className="text-mocha">{x.pending ? "بانتظار المراجعة" : dateFmt(x.created_at)}</span></div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
        {approved && list.length > visible && <div className="mt-8 text-center"><button type="button" onClick={() => setVisible((v) => v + 9)} className="min-h-11 px-6 text-mocha underline-offset-4 hover:underline">عرض المزيد من الكلمات</button></div>}
      </div>
    </section>
  );
}
