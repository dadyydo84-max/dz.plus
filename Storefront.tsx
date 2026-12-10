import {
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Download,
  ExternalLink,
  Eye,
  Film,
  Headphones,
  MonitorSmartphone,
  ShieldCheck,
  Sparkles,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { useState } from 'react';
import {
  PRIME_PLANS,
  SNAP_OWNER_HANDLE,
  SNAP_OWNER_URL,
  SNAP_PLANS,
  WHATSAPP_NUMBER_CLEAN,
  WHATSAPP_NUMBER_DISPLAY,
} from '../data/catalog';
import { PlanOption } from '../types/subscription';
import {
  playClickSound,
  playNotifySound,
  playSelectSound,
} from '../utils/soundEffects';
import {
  PrimeVideoChannelIcon,
  SnapPlusChannelIcon,
  WhatsAppIcon,
} from './ChannelIcons';

interface StorefrontProps {
  soundOn: boolean;
  onToggleSound: () => void;
  onSelectPlan: (plan: PlanOption) => void;
  onOpenDashboard: () => void;
  children?: React.ReactNode;
}

export function Storefront({
  soundOn,
  onToggleSound,
  onSelectPlan,
  onOpenDashboard,
  children,
}: StorefrontProps) {
  const [showPosterModal, setShowPosterModal] = useState<'snap' | 'prime' | null>(null);
  const [snapImgError, setSnapImgError] = useState(false);
  const [primeImgError, setPrimeImgError] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copiedSnap, setCopiedSnap] = useState(false);

  const primePlan = PRIME_PLANS[0];

  const handleCopySnapOwner = async () => {
    try {
      await navigator.clipboard.writeText(SNAP_OWNER_HANDLE);
      setCopiedSnap(true);
      playNotifySound();
      setTimeout(() => setCopiedSnap(false), 1800);
    } catch {
      // Ignore clipboard error
    }
  };

  const faqs = [
    {
      q: 'كيف يتم تفعيل اشتراك Snap+ وبرايم فيديو؟',
      a: `بعد اختيار الباقة وإدخال اسم حسابك (أو بريدك الإلكتروني) وأيقونة قناتك الخاصة، يتم توجيه طلبك مباشرة إلى رقمنا على واتساب (${WHATSAPP_NUMBER_DISPLAY}) وحساب السناب الرسمي (${SNAP_OWNER_HANDLE}) وتسجيله في لوحة الطلبات ليتم تفعيله في دقائق.`,
    },
    {
      q: 'ما هي طرق الدفع المتوفرة في الجزائر؟',
      a: 'ندعم الدفع عبر بريدي موب (BaridiMob)، البطاقة الذهبية (Edahabia)، الحساب البريدي (CCP)، أو الدفع المباشر المتفق عليه عبر واتساب.',
    },
    {
      q: 'ما المقصود بالقناة الخاصة لكل عميل؟',
      a: 'عند إرسال طلبك، تختار أيقونتك الخاصة ويتم إنشاء رمز قناة مستقل لك (مثل CH-AMINE-81) يظهر في متابعة الطلبات ولوحة التحكم لتسهيل متابعة اشتراكاتك وتجديدها بسهولة.',
    },
    {
      q: 'هل الاشتراك آمن ويحافظ على خصوصية الحساب؟',
      a: 'نعم، كافة الاشتراكات رسمية ومضمونة 100% طوال مدة الباقة المختارة مع دعم فني متواصل وخصوصية تامة لحسابك.',
    },
  ];

  return (
    <main className="pb-16">
      {/* HERO SECTION */}
      <section className="relative border-b border-white/10 bg-[#090B10] overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            {/* Hero Copy Column */}
            <div className="flex flex-col justify-center lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-400">
                <span>اشتراكات رقمية رسمية</span>
                <span aria-hidden="true">·</span>
                <span>تفعيل فوري</span>
                <span aria-hidden="true">·</span>
                <span>صاحب حساب السناب:</span>
                <a
                  href={SNAP_OWNER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playClickSound()}
                  dir="ltr"
                  className="font-mono font-bold text-[#FFFC00] hover:underline"
                >
                  @{SNAP_OWNER_HANDLE}
                </a>
              </div>

              <h1 className="mt-4 text-3xl font-extrabold leading-[1.2] text-white sm:text-5xl lg:text-[3.25rem]">
                اشتراكات <span className="text-[#FFFC00]">Snap+</span> و{' '}
                <span className="text-[#00A8E1]">Prime Video</span> بتفعيل سريع وقناة خاصة لكل عميل
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                اختر باقتك المناسبة من قناتنا المخصصة لـ سناب بلس أو برايم فيديو، خصّص أيقونة
                قناتك الشخصية، وأرسل طلبك مباشرة عبر الواتساب مع متابعة فورية في لوحة الطلبات.
              </p>

              {/* Channel Entry Switchers */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    playSelectSound();
                    document.getElementById('snap-plus')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2.5 rounded-xl bg-[#FFFC00] px-6 py-3 text-sm font-extrabold text-black transition-transform hover:-translate-y-0.5 cursor-pointer min-h-[44px]"
                >
                  <SnapPlusChannelIcon className="w-6 h-6 rounded-md" />
                  <span>باقات Snap+ (تبدأ من 750 DA)</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playSelectSound();
                    document.getElementById('prime-video')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2.5 rounded-xl bg-[#00A8E1] px-6 py-3 text-sm font-extrabold text-white transition-transform hover:-translate-y-0.5 cursor-pointer min-h-[44px]"
                >
                  <PrimeVideoChannelIcon className="w-6 h-6 rounded-md border-white/30 bg-[#061830]" />
                  <span>باقة Prime Video (1300 DA)</span>
                </button>

                <button
                  type="button"
                  onClick={onToggleSound}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#121620] px-4 py-3 text-xs font-bold text-slate-200 hover:bg-white/5 cursor-pointer min-h-[44px]"
                  aria-label={soundOn ? 'كتم المؤثرات الصوتية' : 'تفعيل المؤثرات الصوتية'}
                >
                  {soundOn ? (
                    <Volume2 className="h-4 w-4 text-[#FFFC00]" />
                  ) : (
                    <VolumeX className="h-4 w-4 text-slate-400" />
                  )}
                  <span>{soundOn ? 'المؤثرات الصوتية مفعلة' : 'الصوت مكتوم'}</span>
                </button>
              </div>

              {/* Direct WhatsApp, Snap Owner & Dashboard Link */}
              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-slate-400">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER_CLEAN}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playClickSound()}
                  className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span dir="ltr" className="font-mono tabular-nums font-semibold">
                    {WHATSAPP_NUMBER_DISPLAY}
                  </span>
                </a>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={handleCopySnapOwner}
                  className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#FFFC00] cursor-pointer"
                >
                  <span>سناب المتجر:</span>
                  <span dir="ltr" className="font-mono font-bold text-[#FFFC00]">
                    {SNAP_OWNER_HANDLE}
                  </span>
                  {copiedSnap ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-slate-400" />
                  )}
                </button>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => {
                    playClickSound();
                    onOpenDashboard();
                  }}
                  className="text-slate-300 hover:text-white underline underline-offset-4 cursor-pointer"
                >
                  فتح لوحة متابعة الطلبات
                </button>
              </div>
            </div>

            {/* Hero Dual-Poster Visual Showcase */}
            <div className="grid grid-cols-2 gap-4 lg:col-span-5">
              {/* Snap+ Poster Card */}
              <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#FFFC00]/30 bg-[#0F1014] p-3">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#15161B]">
                  {!snapImgError ? (
                    <img
                      src="/assets/aistudio/IMG_3926_e1107121.png"
                      alt="عرض اشتراكات Snap Plus — 1 شهر 750 دج، شهران 900 دج، 12 شهر 2000 دج"
                      referrerPolicy="no-referrer"
                      onError={() => setSnapImgError(true)}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-[#121216] p-4 text-center">
                      <SnapPlusChannelIcon className="w-16 h-16" />
                      <p className="mt-3 font-display text-lg font-extrabold text-[#FFFC00]">
                        SNAP+ PLUS
                      </p>
                      <p className="mt-1 text-xs text-slate-400">750 / 900 / 2000 DA</p>
                    </div>
                  )}
                </div>
                <div className="mt-3 flex items-center justify-between gap-2 px-1">
                  <div className="flex items-center gap-2 min-w-0">
                    <SnapPlusChannelIcon className="w-7 h-7" />
                    <span className="truncate text-xs font-bold text-white">قناة Snap+</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      playClickSound();
                      setShowPosterModal('snap');
                    }}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#FFFC00] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>معاينة</span>
                  </button>
                </div>
              </div>

              {/* Prime Video Poster Card */}
              <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#00A8E1]/35 bg-[#071222] p-3">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#0A182D]">
                  {!primeImgError ? (
                    <img
                      src="/assets/aistudio/01F6F0E5-CD3C-4670-B218-4CF1E7837756_15787b3d.png"
                      alt="عرض اشتراك Prime Video — 1300 دج لمدة 6 أشهر"
                      referrerPolicy="no-referrer"
                      onError={() => setPrimeImgError(true)}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-[#081529] p-4 text-center">
                      <PrimeVideoChannelIcon className="w-16 h-16" />
                      <p className="mt-3 font-display text-lg font-extrabold text-[#00A8E1]">
                        prime video
                      </p>
                      <p className="mt-1 text-xs text-slate-300">1300 DA / 6 MOIS</p>
                    </div>
                  )}
                </div>
                <div className="mt-3 flex items-center justify-between gap-2 px-1">
                  <div className="flex items-center gap-2 min-w-0">
                    <PrimeVideoChannelIcon className="w-7 h-7" />
                    <span className="truncate text-xs font-bold text-white">قناة Prime</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      playClickSound();
                      setShowPosterModal('prime');
                    }}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#00A8E1] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>معاينة</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHANNEL 1: SNAP+ PLUS SECTION (Matching Image 1) */}
      <section id="snap-plus" className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#FFFC00]/25 bg-[#0C0D11] p-6 sm:p-10">
          {/* Channel Header */}
          <div className="flex flex-col gap-6 border-b border-white/10 pb-8 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <SnapPlusChannelIcon className="w-14 h-14" />
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                  <span className="font-semibold text-[#FFFC00]">القناة الأولى</span>
                  <span aria-hidden="true">·</span>
                  <span>اشتراكات سريعة</span>
                  <span aria-hidden="true">·</span>
                  <span>آمنة</span>
                  <span aria-hidden="true">·</span>
                  <span>موثوقة</span>
                </div>
                <h2 className="mt-1 font-display text-2xl font-extrabold text-white sm:text-3xl">
                  SNAP+ <span className="text-[#FFFC00]">PLUS</span> — خدمة اشتراكات سناب بلس
                </h2>
                <p className="mt-1 text-sm text-slate-300">
                  مميزات حصرية وتجربة أفضل · بإدارة الحساب الرسمي:{' '}
                  <a
                    href={SNAP_OWNER_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playClickSound()}
                    dir="ltr"
                    className="inline-flex items-center gap-1 font-mono font-bold text-[#FFFC00] hover:underline"
                  >
                    <span>{SNAP_OWNER_HANDLE}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 self-start">
              <a
                href={SNAP_OWNER_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playClickSound()}
                className="inline-flex items-center gap-2 rounded-xl border border-[#FFFC00]/35 bg-[#FFFC00]/10 px-4 py-2.5 text-xs font-bold text-[#FFFC00] hover:bg-[#FFFC00]/20 transition-colors whitespace-nowrap shrink-0"
              >
                <span dir="ltr" className="font-mono">
                  @{SNAP_OWNER_HANDLE}
                </span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={() => {
                  playClickSound();
                  setShowPosterModal('snap');
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Eye className="w-4 h-4 text-[#FFFC00]" />
                <span>عرض ملصق Snap+ الرسمي</span>
              </button>
            </div>
          </div>

          {/* Snap+ 3 Pricing Plans (Exact Match to Poster) */}
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {SNAP_PLANS.map((plan) => {
              const isBestValue = plan.id === 'snap-12m';
              return (
                <div
                  key={plan.id}
                  className={`flex flex-col justify-between rounded-2xl border p-6 transition-transform duration-150 hover:-translate-y-0.5 ${
                    isBestValue
                      ? 'border-[#FFFC00]/60 bg-[#141410]'
                      : 'border-white/10 bg-[#12141B]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#FFFC00]/50 bg-[#FFFC00]/10 text-[#FFFC00]">
                          <Calendar className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="font-display text-xl font-extrabold text-white" dir="ltr">
                            {plan.durationFr}
                          </div>
                          <div className="text-sm font-medium text-[#FFFC00]">
                            {plan.durationAr}
                          </div>
                        </div>
                      </div>

                      {plan.badgeText && (
                        <span className="text-xs font-bold text-[#FFFC00]">
                          {plan.badgeText}
                        </span>
                      )}
                    </div>

                    {/* Price Block */}
                    <div className="mt-6 flex items-baseline justify-between rounded-xl bg-[#FFFC00] px-5 py-3.5 text-black">
                      <span className="text-sm font-bold">سعر الاشتراك</span>
                      <div className="font-mono text-2xl font-extrabold tabular-nums" dir="ltr">
                        {plan.priceDa} <span className="text-sm font-bold">DA</span>
                      </div>
                    </div>

                    {/* Features */}
                    <ul className="mt-5 space-y-2.5 text-sm text-slate-300">
                      {plan.featuresAr.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FFFC00]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      playSelectSound();
                      onSelectPlan(plan);
                    }}
                    className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-extrabold transition-colors cursor-pointer min-h-[44px] ${
                      isBestValue
                        ? 'bg-[#FFFC00] text-black hover:bg-yellow-300'
                        : 'bg-white/10 text-white hover:bg-[#FFFC00] hover:text-black'
                    }`}
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>اطلب باقة {plan.durationAr} الآن</span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Snap+ Guarantee Strip ("اشتراكك معنا = راحة بالك") */}
          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#FFFC00]/25 bg-[#111216] px-6 py-4 sm:flex-row">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-6 w-6 text-[#FFFC00] shrink-0" />
              <span className="text-base font-bold text-white">
                اشتراكك معنا <span className="text-[#FFFC00]">=</span> راحة بالك
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#FFFC00]" />
                تفعيل فوري
              </span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#FFFC00]" />
                دعم فني
              </span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#FFFC00]" />
                خصوصية مضمونة
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* CHANNEL 2: PRIME VIDEO SECTION (Matching Image 2) */}
      <section id="prime-video" className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#00A8E1]/30 bg-gradient-to-br from-[#061121] via-[#08172E] to-[#050C18] p-6 sm:p-10">
          {/* Header */}
          <div className="flex flex-col gap-6 border-b border-white/10 pb-8 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <PrimeVideoChannelIcon className="w-14 h-14" />
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
                  <span className="font-semibold text-[#00A8E1]">القناة الثانية</span>
                  <span aria-hidden="true">·</span>
                  <span>DIVERTISSEMENT SANS LIMITES</span>
                  <span aria-hidden="true">·</span>
                  <span>أفلام ومسلسلات بلا حدود</span>
                </div>
                <h2 className="mt-1 font-display text-2xl font-extrabold text-white sm:text-3xl">
                  <span className="text-[#00A8E1]">prime</span> video — ترفيه سينمائي متواصل
                </h2>
                <p className="mt-1 text-sm text-slate-300">
                  استمتع بـ The Boys و Rings of Power و Reacher و Jack Ryan و Invincible بأعلى جودة.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                playClickSound();
                setShowPosterModal('prime');
              }}
              className="inline-flex items-center gap-2 self-start rounded-xl border border-[#00A8E1]/35 bg-[#00A8E1]/10 px-4 py-2.5 text-xs font-semibold text-[#66D1F7] hover:bg-[#00A8E1]/20 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Eye className="w-4 h-4" />
              <span>عرض ملصق Prime Video الرسمي</span>
            </button>
          </div>

          {/* Prime Video 2-Column Content */}
          <div className="mt-8 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Left/Start: Main Offer Card (1300 DA / 6 MOIS) */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#00A8E1]/40 bg-[#07152B] p-7 lg:col-span-5">
              <div>
                <div className="text-center">
                  <p className="font-display text-xs font-bold tracking-widest text-slate-300">
                    ABONNEMENT PRIME VIDEO
                  </p>
                  <div className="mt-3 flex items-baseline justify-center gap-2" dir="ltr">
                    <span className="font-mono text-5xl font-extrabold text-white tabular-nums">
                      1300
                    </span>
                    <span className="font-display text-2xl font-extrabold text-[#00A8E1]">DA</span>
                  </div>
                  <div className="mt-4 inline-block rounded-xl bg-[#00A8E1] px-6 py-2 font-display text-sm font-extrabold text-white">
                    POUR 6 MOIS · لمدة 6 أشهر
                  </div>
                </div>

                {/* 3 Trust Icons matching Poster */}
                <div className="mt-8 grid grid-cols-3 gap-3 border-t border-white/10 pt-6 text-center">
                  <div className="flex flex-col items-center gap-1.5">
                    <ShieldCheck className="h-5 w-5 text-[#00A8E1]" />
                    <span className="text-xs font-semibold text-white">دفع آمن</span>
                    <span className="text-[11px] text-slate-400">Paiement sécurisé</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5">
                    <Zap className="h-5 w-5 text-[#00A8E1]" />
                    <span className="text-xs font-semibold text-white">تفعيل سريع</span>
                    <span className="text-[11px] text-slate-400">Activation rapide</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5">
                    <Headphones className="h-5 w-5 text-[#00A8E1]" />
                    <span className="text-xs font-semibold text-white">دعم متوفر</span>
                    <span className="text-[11px] text-slate-400">Support disponible</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  playSelectSound();
                  onSelectPlan(primePlan);
                }}
                className="mt-8 inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#00A8E1] px-6 py-3.5 text-sm font-extrabold text-white transition-colors hover:bg-[#19B8EE] cursor-pointer min-h-[44px]"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>اشترك الآن — 1300 DA (6 أشهر)</span>
              </button>
            </div>

            {/* Right/End: Prime Video Advantages */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0A182D]/70 p-7 lg:col-span-7">
              <div>
                <h3 className="text-lg font-extrabold text-white">
                  مزايا اشتراكك في <span className="text-[#00A8E1]">Prime Video</span>
                </h3>
                <p className="mt-1 text-xs text-slate-400">VOS AVANTAGES PRIME VIDEO</p>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00A8E1]/35 bg-[#00A8E1]/10 text-[#00A8E1]">
                      <Film className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">آلاف الأفلام والمسلسلات</h4>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">
                        مشاهدة لا محدودة لأشهر الأعمال العالمية وإنتاجات Amazon Original الحصرية.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00A8E1]/35 bg-[#00A8E1]/10 text-[#00A8E1]">
                      <Download className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">تحميل والمشاهدة بدون نت</h4>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">
                        حمّل حلقاتك وأفلامك المفضلة وشاهدها في أي مكان حتى دون اتصال بالإنترنت.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00A8E1]/35 bg-[#00A8E1]/10 text-[#00A8E1]">
                      <MonitorSmartphone className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">متوافق مع جميع أجهزتك</h4>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">
                        يعمل بسلاسة على التلفاز الذكي، الهاتف، التابلت، وجهاز الكمبيوتر.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00A8E1]/35 bg-[#00A8E1]/10 text-[#00A8E1]">
                      <Sparkles className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">محتوى متجدد أسبوعياً</h4>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">
                        إضافات جديدة كل أسبوع ومناسب لجميع أفراد العائلة بجودة تصل إلى 4K.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Popular Titles Highlight Strip */}
              <div className="mt-7 border-t border-white/10 pt-5">
                <p className="text-xs text-slate-400">
                  أشهر العناوين المتوفرة:{' '}
                  <span className="font-semibold text-slate-200">
                    The Boys · The Rings of Power · Jack Ryan · Reacher · Invincible · Mrs. Maisel
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PERSONAL CHANNELS SLOT */}
      {children}

      {/* FAQ SECTION */}
      <section id="faq" className="mx-auto max-w-4xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl font-extrabold text-white sm:text-3xl">الأسئلة الشائعة</h2>
          <p className="mt-2 text-sm text-slate-400">
            كل ما تحتاج معرفته عن التفعيل، الدفع، وقناتك الخاصة.
          </p>
        </div>

        <div className="mt-8 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#10131B]">
          {faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx}>
                <button
                  type="button"
                  onClick={() => {
                    playClickSound();
                    setOpenFaq(isOpen ? null : idx);
                  }}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-right font-bold text-white hover:bg-white/[0.02] cursor-pointer"
                >
                  <span className="text-sm sm:text-base">{item.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${
                      isOpen ? 'rotate-180 text-[#FFFC00]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm leading-relaxed text-slate-300">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* POSTER LIGHTBOX PREVIEW MODAL */}
      {showPosterModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => {
            playClickSound();
            setShowPosterModal(null);
          }}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-md overflow-hidden rounded-2xl border border-white/15 bg-[#0D1017] p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-bold text-white">
                {showPosterModal === 'snap'
                  ? 'عرض اشتراكات Snap+ الرسمي'
                  : 'عرض اشتراك Prime Video الرسمي'}
              </span>
              <button
                type="button"
                onClick={() => {
                  playClickSound();
                  setShowPosterModal(null);
                }}
                className="rounded-lg bg-white/10 px-3 py-1 text-xs font-semibold text-white hover:bg-white/20 cursor-pointer"
              >
                إغلاق
              </button>
            </div>
            <img
              src={
                showPosterModal === 'snap'
                  ? '/assets/aistudio/IMG_3926_e1107121.png'
                  : '/assets/aistudio/01F6F0E5-CD3C-4670-B218-4CF1E7837756_15787b3d.png'
              }
              alt={
                showPosterModal === 'snap'
                  ? 'ملصق اشتراكات Snap Plus'
                  : 'ملصق اشتراك Prime Video'
              }
              referrerPolicy="no-referrer"
              className="max-h-[75vh] w-full rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </main>
  );
}
