import { Check, Copy, ExternalLink, LayoutDashboard, X } from 'lucide-react';
import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ALL_PLANS,
  CHANNEL_ICON_OPTIONS,
  PAYMENT_METHODS,
  SNAP_OWNER_HANDLE,
  WHATSAPP_NUMBER_DISPLAY,
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
} from '../data/catalog';
import {
  ChannelIconId,
  OrderRecord,
  OrderStatus,
  PlanOption,
  ServiceChannel,
} from '../types/subscription';
import {
  playClickSound,
  playNotifySound,
  playSelectSound,
  playSuccessSound,
} from '../utils/soundEffects';
import {
  PersonalChannelIcon,
  ServiceChannelBadgeIcon,
  WhatsAppIcon,
} from './ChannelIcons';

interface OrderModalProps {
  isOpen: boolean;
  initialPlan: PlanOption | null;
  onClose: () => void;
  onSubmitOrder: (order: OrderRecord) => void;
  onGoToDashboard: () => void;
}

export function OrderModal({
  isOpen,
  initialPlan,
  onClose,
  onSubmitOrder,
  onGoToDashboard,
}: OrderModalProps) {
  const [selectedPlanId, setSelectedPlanId] = useState<string>(
    initialPlan?.id || ALL_PLANS[2].id,
  );
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [accountHandle, setAccountHandle] = useState('');
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[0]);
  const [channelIcon, setChannelIcon] = useState<ChannelIconId>(ChannelIconId.CROWN);
  const [notes, setNotes] = useState('');
  const [errorText, setErrorText] = useState('');
  const [submittedOrder, setSubmittedOrder] = useState<OrderRecord | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      if (initialPlan) {
        setSelectedPlanId(initialPlan.id);
        setChannelIcon(
          initialPlan.channel === ServiceChannel.SNAP_PLUS
            ? ChannelIconId.GHOST
            : ChannelIconId.TV,
        );
      }
      setSubmittedOrder(null);
      setErrorText('');
      setCopied(false);
    }
  }, [isOpen, initialPlan]);

  const activePlan = useMemo(
    () => ALL_PLANS.find((p) => p.id === selectedPlanId) || ALL_PLANS[0],
    [selectedPlanId],
  );

  if (!isOpen) return null;

  const isSnap = activePlan.channel === ServiceChannel.SNAP_PLUS;

  const generateCodes = (name: string) => {
    const rand = Math.floor(1000 + Math.random() * 9000);
    const cleanSlug =
      name
        .trim()
        .replace(/[^a-zA-Z0-9]/g, '')
        .toUpperCase()
        .slice(0, 6) || 'USER';
    return {
      orderNumber: `DZ-${rand}`,
      channelCode: `CH-${cleanSlug}-${String(rand).slice(-2)}`,
    };
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorText('');

    if (customerName.trim().length < 2) {
      setErrorText('يرجى إدخال اسمك الكامل.');
      return;
    }
    if (customerPhone.trim().length < 8) {
      setErrorText('يرجى إدخال رقم هاتف جزائري صحيح.');
      return;
    }
    if (accountHandle.trim().length < 3) {
      setErrorText(
        isSnap
          ? 'يرجى إدخال اسم مستخدم سناب شات للتفعيل.'
          : 'يرجى إدخال البريد الإلكتروني لتفعيل Prime Video.',
      );
      return;
    }

    const { orderNumber, channelCode } = generateCodes(customerName);
    const nowIso = new Date().toISOString();

    const newOrder: OrderRecord = {
      id: `ord-${Date.now()}`,
      orderNumber,
      channelCode,
      channelIcon,
      service: activePlan.channel,
      planId: activePlan.id,
      planLabelFr: activePlan.durationFr,
      planLabelAr: activePlan.durationAr,
      priceDa: activePlan.priceDa,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      accountHandle: accountHandle.trim(),
      paymentMethod,
      notes: notes.trim(),
      status: OrderStatus.PENDING,
      createdAt: nowIso,
      updatedAt: nowIso,
    };

    onSubmitOrder(newOrder);
    playSuccessSound();
    setSubmittedOrder(newOrder);
  };

  const whatsappUrl = submittedOrder ? buildWhatsAppOrderUrl(submittedOrder) : '#';
  const whatsappText = submittedOrder ? buildWhatsAppOrderMessage(submittedOrder) : '';

  const handleCopy = async () => {
    if (!whatsappText) return;
    try {
      await navigator.clipboard.writeText(whatsappText);
      setCopied(true);
      playNotifySound();
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0D1017] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div className="flex items-center gap-3.5">
            <ServiceChannelBadgeIcon service={activePlan.channel} size="md" />
            <div>
              <h2 className="text-xl font-extrabold text-white">
                {submittedOrder ? 'تم إنشاء طلبك وقناتك الخاصة' : 'تأكيد طلب الاشتراك'}
              </h2>
              <p className="mt-0.5 text-xs text-slate-400">
                واتساب:{' '}
                <span dir="ltr" className="font-mono font-semibold text-emerald-400">
                  {WHATSAPP_NUMBER_DISPLAY}
                </span>
                {' · '}سناب المتجر:{' '}
                <span dir="ltr" className="font-mono font-semibold text-[#FFFC00]">
                  {SNAP_OWNER_HANDLE}
                </span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-slate-300 hover:bg-white/10 cursor-pointer"
            aria-label="إغلاق"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {!submittedOrder ? (
          <form onSubmit={handleSubmit} className="mt-6 space-y-6">
            {/* Step 1: Plan Selector */}
            <div>
              <label className="block text-xs font-bold text-slate-300">
                اختر القناة والباقة المطلوبة
              </label>
              <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {ALL_PLANS.map((plan) => {
                  const selected = plan.id === activePlan.id;
                  const snapPlan = plan.channel === ServiceChannel.SNAP_PLUS;
                  return (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => {
                        playSelectSound();
                        setSelectedPlanId(plan.id);
                      }}
                      className={`flex items-center justify-between rounded-xl border px-3.5 py-3 text-right transition-colors cursor-pointer ${
                        selected
                          ? snapPlan
                            ? 'border-[#FFFC00] bg-[#FFFC00]/10'
                            : 'border-[#00A8E1] bg-[#00A8E1]/15'
                          : 'border-white/10 bg-[#131722] hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <ServiceChannelBadgeIcon service={plan.channel} size="sm" />
                        <div className="min-w-0">
                          <div className="truncate text-xs font-bold text-white">
                            {snapPlan ? 'Snap+' : 'Prime Video'} · {plan.durationFr}
                          </div>
                          <div className="text-[11px] text-slate-400">{plan.durationAr}</div>
                        </div>
                      </div>
                      <span
                        dir="ltr"
                        className={`font-mono text-sm font-extrabold tabular-nums shrink-0 ${
                          snapPlan ? 'text-[#FFFC00]' : 'text-[#00A8E1]'
                        }`}
                      >
                        {plan.priceDa} DA
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Choose Personal Channel Icon */}
            <div>
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-slate-300">
                  اختر أيقونة قناتك الخاصة (تظهر في طلبك ولوحة المتابعة)
                </label>
                <span className="text-[11px] text-slate-400">
                  {CHANNEL_ICON_OPTIONS.find((i) => i.id === channelIcon)?.labelAr}
                </span>
              </div>
              <div className="mt-2.5 grid grid-cols-4 gap-2.5 sm:grid-cols-8">
                {CHANNEL_ICON_OPTIONS.map((opt) => {
                  const active = opt.id === channelIcon;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        playSelectSound();
                        setChannelIcon(opt.id);
                      }}
                      className={`flex flex-col items-center justify-center gap-1.5 rounded-xl border p-2 transition-all cursor-pointer ${
                        active
                          ? 'border-white bg-white/10 ring-1 ring-white/40'
                          : 'border-white/10 bg-[#131722] hover:border-white/25'
                      }`}
                      title={opt.labelAr}
                    >
                      <PersonalChannelIcon iconId={opt.id} size="sm" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Customer Info */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="customerName" className="block text-xs font-bold text-slate-300">
                  الاسم الكامل
                </label>
                <input
                  id="customerName"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="مثال: أمين بن علي"
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#131722] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#FFFC00] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="customerPhone" className="block text-xs font-bold text-slate-300">
                  رقم الهاتف (واتساب)
                </label>
                <input
                  id="customerPhone"
                  type="tel"
                  required
                  dir="ltr"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="06 98 64 94 78"
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#131722] px-3.5 py-2.5 text-left font-mono text-sm text-white placeholder:text-slate-500 focus:border-[#FFFC00] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="accountHandle" className="block text-xs font-bold text-slate-300">
                  {isSnap
                    ? 'اسم المستخدم في سناب شات (@Username)'
                    : 'البريد الإلكتروني لحساب Prime Video'}
                </label>
                <input
                  id="accountHandle"
                  type="text"
                  required
                  dir="ltr"
                  value={accountHandle}
                  onChange={(e) => setAccountHandle(e.target.value)}
                  placeholder={isSnap ? '@username' : 'email@example.com'}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#131722] px-3.5 py-2.5 text-left font-mono text-sm text-white placeholder:text-slate-500 focus:border-[#FFFC00] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="paymentMethod" className="block text-xs font-bold text-slate-300">
                  طريقة الدفع المفضلة
                </label>
                <select
                  id="paymentMethod"
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#131722] px-3.5 py-2.5 text-sm text-white focus:border-[#FFFC00] focus:outline-none"
                >
                  {PAYMENT_METHODS.map((method) => (
                    <option key={method} value={method}>
                      {method}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="orderNotes" className="block text-xs font-bold text-slate-300">
                ملاحظات إضافية (اختياري)
              </label>
              <input
                id="orderNotes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="أي تفاصيل أو وقت مفضل للتواصل..."
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#131722] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#FFFC00] focus:outline-none"
              />
            </div>

            {errorText && (
              <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs font-semibold text-rose-300">
                {errorText}
              </p>
            )}

            <div className="flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="text-xs text-slate-400">المبلغ الإجمالي</span>
                <div className="font-mono text-2xl font-extrabold text-white tabular-nums" dir="ltr">
                  {activePlan.priceDa} DA
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-extrabold text-slate-950 transition-colors hover:bg-emerald-400 cursor-pointer min-h-[44px]"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>تأكيد الطلب وتجهيز رسالة واتساب</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-6 space-y-6">
            {/* Personal Channel Created Card */}
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-emerald-500/35 bg-emerald-500/5 p-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <PersonalChannelIcon iconId={submittedOrder.channelIcon} size="lg" />
                <div>
                  <div className="flex items-center gap-2 text-xs text-emerald-300">
                    <span>تم تسجيل الطلب في لوحة التحكم</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono font-bold" dir="ltr">
                      {submittedOrder.orderNumber}
                    </span>
                  </div>
                  <h3 className="mt-1 text-base font-extrabold text-white">
                    قناتك الخاصة:{' '}
                    <span className="font-mono text-[#FFFC00]" dir="ltr">
                      {submittedOrder.channelCode}
                    </span>
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-300">
                    {submittedOrder.customerName} · {submittedOrder.planLabelFr} (
                    {submittedOrder.priceDa} DA)
                  </p>
                </div>
              </div>
              <ServiceChannelBadgeIcon service={submittedOrder.service} size="md" />
            </div>

            {/* WhatsApp Preview Box */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300">
                  معاينة رسالة الطلب المرسلة إلى {WHATSAPP_NUMBER_DISPLAY}
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-400">تم النسخ</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>نسخ نص الطلب</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="max-h-48 overflow-y-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-[#12151F] p-4 text-xs leading-relaxed text-slate-200 font-sans">
                {whatsappText}
              </pre>
            </div>

            {/* Primary WhatsApp Send CTA */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playClickSound()}
                className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-extrabold text-slate-950 transition-colors hover:bg-emerald-400 min-h-[46px]"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>إرسال الطلب الآن عبر واتساب</span>
                <ExternalLink className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={() => {
                  playClickSound();
                  onClose();
                  onGoToDashboard();
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-bold text-white hover:bg-white/10 transition-colors cursor-pointer min-h-[46px]"
              >
                <LayoutDashboard className="h-4 w-4" />
                <span>عرض الطلب في الداشبورد</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
