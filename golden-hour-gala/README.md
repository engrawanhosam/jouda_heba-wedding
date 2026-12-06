# GOLDEN HOUR GALA — حين تشرق الأفراح
دعوة زفاف المحامي جودة والمهندسة هبة. Next.js 14 (App Router) + TypeScript + Tailwind + Framer Motion.

## التشغيل
    npm install
    npm run dev          # http://localhost:3000
    npm run build && npm run start

على ويندوز: إن حجب PowerShell الأمر npm فاستخدموا cmd أو npm.cmd.

## بنية الملفات
- `data/invitation.ts` — كل النصوص والإعدادات (ملف التحكم الوحيد).
- `components/invitation/` — الأقسام: OpeningScene (الافتتاح + FloralArch + GoldenBloom)، QuranVerse، FamilyHosts، InvitationText، CoupleNames، MemoryPhoto، WeddingDate (+Countdown)، VenueSection (+ActionButtons)، GuestDetails، Guestbook، ClosingScene، MusicPlayer، AutoScrollControls، BackgroundLayer.
- `lib/` — autoScroll (التمرير التلقائي)، guestbook-service (Supabase)، calendar (ICS والخرائط)، time، countdown، validation.
- `supabase/schema.sql` — جدول التهاني وسياسات RLS.

## ما تحتاجون إضافته
| العنصر | أين |
|---|---|
| الصورة التذكارية | `public/images/memory-photo.jpg` |
| صورة صالة عبد العال | `public/images/venue-abdul-aal.jpg` |
| الأغنية | `public/audio/wedding-song.mp3` |
| **موعد الزفاف** | مضبوط على السبت 19 ديسمبر 2026، الساعة 5 مساءً بتوقيت غزة، في `data/invitation.ts` ← `event.weddingDateTime` (`"2026-12-19T17:00:00+02:00"`). لتغييره عدّلوا هذا السطر؛ وفي الأشهر الصيفية استخدموا +03:00. |
| عنوان الصالة | `venue.locationText` (مضبوط: «شمال دوار أبو صرار») |
| رابط الخرائط | `venue.mapsUrl` (وإلا يُستخدم بحث Google Maps باسم الصالة ووصفها) |
| المواصلات / الأطفال | `guestNotes.transportationNotice` و`guestNotes.childrenNotice`: ضعوا النص ليظهر، واتركوا null لإخفائه (مثال: `"المواصلات مؤمّنة ذهاباً وإياباً."` و`"جنة الأطفال منازلهم."`) |

عند غياب أي صورة يظهر بديل أنيق، وإن غاب ملف الأغنية يختفي زر الموسيقى، ولا يتعطل البناء.

## دفتر الأمنيات (Supabase)
1. أنشئوا مشروعاً مجانياً على supabase.com.
2. SQL Editor ← الصقوا محتوى `supabase/schema.sql` ← Run.
3. Project Settings ← API: انسخوا **Project URL** و**anon public key** (لا تستخدموا service_role).
4. محلياً: انسخوا `.env.example` إلى `.env.local` وضعوا القيمتين. على Vercel: Settings ← Environment Variables وأضيفوا المتغيرين `NEXT_PUBLIC_SUPABASE_URL` و`NEXT_PUBLIC_SUPABASE_ANON_KEY` ثم Redeploy.
5. **المراجعة (الوضع الافتراضي):** كل رسالة تدخل بحالة `pending`، ولا تظهر للزوار حتى تغيّروا `status` إلى `approved` من Table Editor. صاحب الرسالة يراها فوراً عنده مع عبارة «بانتظار المراجعة».
   للظهور الفوري بدون مراجعة: نفّذوا البديل المكتوب في آخر `schema.sql` وغيّروا `wishes.autoApprove` إلى `true`.
6. الحماية: RLS (قراءة المعتمدة فقط، لا تعديل ولا حذف للزوار)، حدود طول، منع `< >`، حد 15 رسالة/دقيقة على مستوى الدعوة، فاصل 30 ثانية بين رسائل الجهاز الواحد، وحقل مخفي ضد الروبوتات. أضيفوا CAPTCHA لاحقاً إن زاد الإزعاج.

بدون إعداد Supabase يعمل **وضع المعاينة**: تُحفظ الرسائل في متصفح الزائر فقط ولا تظهر لغيره، ويُوضَّح ذلك في الواجهة.

## التمرير التلقائي
الإعدادات في `autoScroll` داخل `data/invitation.ts`: `desktopSpeed` (35) و`mobileSpeed` (27) بالبكسل/ثانية، و`pauses` لمدة التوقف عند كل قسم بالميلي ثانية (`"stop"` يوقف العرض نهائياً حتى يضغط الضيف «متابعة العرض»، وهو المضبوط عند دفتر الأمنيات). `enabled: false` يعطّله كلياً.
يبدأ بعد ضغط «شاركونا لحظتنا»، ويتوقف فوراً عند السحب أو العجلة أو لوحة المفاتيح أو لمس/ضغط أي عنصر تفاعلي أو التركيز على حقل كتابة. ويُعطَّل تلقائياً لمن يفضّل تقليل الحركة.

## النشر على Vercel
ارفعوا المشروع إلى GitHub ثم Add New Project (Next.js تلقائياً، Build: `next build`) وأضيفوا متغيرات Supabase ثم Deploy.
