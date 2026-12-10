import { ArrowLeft, Plus, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  CHANNEL_ICON_OPTIONS,
  ORDER_STATUS_META,
  WHATSAPP_NUMBER_CLEAN,
} from '../data/catalog';
import { OrderRecord, ServiceChannel } from '../types/subscription';
import { playClickSound, playSelectSound } from '../utils/soundEffects';
import {
  PersonalChannelIcon,
  ServiceChannelBadgeIcon,
  WhatsAppIcon,
} from './ChannelIcons';

interface CustomerChannelsSectionProps {
  orders: OrderRecord[];
  onStartNewOrder: () => void;
  onOpenDashboardForChannel: (channelCode: string) => void;
}

export function CustomerChannelsSection({
  orders,
  onStartNewOrder,
  onOpenDashboardForChannel,
}: CustomerChannelsSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<OrderRecord | null>(null);

  const visibleChannels = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return orders.slice(0, 8);
    return orders
      .filter(
        (order) =>
          order.customerName.toLowerCase().includes(q) ||
          order.channelCode.toLowerCase().includes(q) ||
          order.orderNumber.toLowerCase().includes(q),
      )
      .slice(0, 8);
  }, [orders, searchQuery]);

  return (
    <section
      id="customer-channels"
      className="mx-auto max-w-7xl px-4 pt-12 pb-6 sm:px-6 lg:px-8"
    >
      <div className="rounded-3xl border border-white/10 bg-[#0D1017] p-6 sm:p-10">
        {/* Header Row */}
        <div className="flex flex-col gap-5 border-b border-white/10 pb-7 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-400">
              قناة مستقلة لكل طالب اشتراك · أيقونة مخصصة · متابعة فورية
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold text-white sm:text-3xl">
              قنوات العملاء الخاصة
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-300">
              كل عميل يحصل على قناته الخاصة بأيقونته المختارة ورمزه المميز لمتابعة حالة تفعيل
              اشتراكه في Snap+ أو Prime Video بسهولة.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث باسمك أو رمز القناة..."
                className="w-56 rounded-xl border border-white/10 bg-[#141821] py-2.5 pr-9 pl-3 text-sm text-white placeholder:text-slate-500 focus:border-[#FFFC00] focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => {
                playSelectSound();
                onStartNewOrder();
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-[#FFFC00] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[42px]"
            >
              <Plus className="h-4 w-4" />
              <span>أنشئ قناتك واطلب الآن</span>
            </button>
          </div>
        </div>

        {/* Channels Grid */}
        {visibleChannels.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-white/15 py-12 text-center">
            <p className="text-sm text-slate-400">لم يتم العثور على قناة مطابقة لبحثك.</p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {visibleChannels.map((order) => {
              const statusMeta = ORDER_STATUS_META[order.status];
              const iconMeta =
                CHANNEL_ICON_OPTIONS.find((i) => i.id === order.channelIcon) ||
                CHANNEL_ICON_OPTIONS[0];
              const isSelected = selectedOrder?.id === order.id;

              return (
                <button
                  key={order.id}
                  type="button"
                  onClick={() => {
                    playSelectSound();
                    setSelectedOrder(isSelected ? null : order);
                  }}
                  className={`group flex flex-col justify-between rounded-2xl border p-5 text-right transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#FFFC00]/60 bg-[#141822]'
                      : 'border-white/10 bg-[#11141C] hover:border-white/25'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <PersonalChannelIcon iconId={order.channelIcon} size="lg" />
                      <ServiceChannelBadgeIcon service={order.service} size="sm" />
                    </div>

                    <div className="mt-4">
                      <h3 className="truncate text-base font-bold text-white">
                        {order.customerName}
                      </h3>
                      <div className="mt-1 flex items-center gap-2 text-xs text-slate-400">
                        <span className="font-mono font-semibold text-slate-300" dir="ltr">
                          {order.channelCode}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{iconMeta.labelAr}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3.5 text-xs">
                    <span className="font-semibold text-slate-200">
                      {order.service === ServiceChannel.SNAP_PLUS ? 'Snap+' : 'Prime Video'} ·{' '}
                      <span className="font-mono tabular-nums">{order.priceDa} DA</span>
                    </span>
                    <span className={`font-semibold ${statusMeta.colorClass.split(' ')[0]}`}>
                      {statusMeta.labelAr}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Selected Personal Channel Room Preview */}
        {selectedOrder && (
          <div className="mt-6 flex flex-col justify-between gap-5 rounded-2xl border border-white/15 bg-[#141823] p-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <PersonalChannelIcon iconId={selectedOrder.channelIcon} size="lg" />
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                  <span>القناة الخاصة للعميل</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-slate-200" dir="ltr">
                    {selectedOrder.channelCode}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-slate-200" dir="ltr">
                    {selectedOrder.orderNumber}
                  </span>
                </div>
                <h3 className="mt-1 text-lg font-extrabold text-white">
                  {selectedOrder.customerName} —{' '}
                  {selectedOrder.service === ServiceChannel.SNAP_PLUS
                    ? 'قناة Snap+ Plus'
                    : 'قناة Prime Video'}
                </h3>
                <p className="mt-1 text-xs text-slate-300">
                  الباقة: {selectedOrder.planLabelFr} ({selectedOrder.planLabelAr}) · السعر:{' '}
                  <span className="font-mono tabular-nums font-bold">
                    {selectedOrder.priceDa} DA
                  </span>{' '}
                  · الحالة:{' '}
                  <span className="font-bold text-white">
                    {ORDER_STATUS_META[selectedOrder.status].labelAr}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER_CLEAN}?text=${encodeURIComponent(
                  `مرحباً، أستفسر عن قناتي الخاصة (${selectedOrder.channelCode}) للطلب رقم ${selectedOrder.orderNumber}.`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playClickSound()}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-bold text-slate-950 hover:bg-emerald-400 transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>تواصل عبر واتساب</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  playClickSound();
                  onOpenDashboardForChannel(selectedOrder.channelCode);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/10 transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>عرض في لوحة الطلبات</span>
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
