export const LIMITS = { name: 40, message: 400 };
/** تنظيف: إزالة الأحرف الخفية والأقواس الزاوية ومسافات زائدة (لا HTML ولا JavaScript في الرسائل). */
export function sanitize(s: string, max: number): string {
  return s.replace(/[\u0000-\u001F\u007F<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
}
export function validateWish(name: string, message: string): { name?: string; message?: string } {
  const e: { name?: string; message?: string } = {};
  if (!sanitize(name, LIMITS.name)) e.name = "فضلاً اكتبوا اسمكم.";
  if (!sanitize(message, LIMITS.message)) e.message = "فضلاً اكتبوا كلمتكم للعروسين.";
  return e;
}
