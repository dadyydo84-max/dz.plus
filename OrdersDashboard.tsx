import {
  Check,
  Copy,
  Download,
  Plus,
  Search,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  CHANNEL_ICON_OPTIONS,
  ORDER_STATUS_META,
  WHATSAPP_NUMBER_DISPLAY,
  buildCustomerFollowupWhatsAppUrl,
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
} from '../data/catalog';
import {
  OrderRecord,
  OrderStatus,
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

interface OrdersDashboardProps {
  orders: OrderRecord[];
  initialChannelFilter?: string;
  soundOn: boolean;
  onToggleSound: () => void;
  onUpdateStatus: (orderId: string, nextStatus: OrderStatus) => void;
  onDeleteOrder: (orderId: string) => void;
  onOpenNewOrderModal: () => void;
}

export function OrdersDashboard({
  orders,
  initialChannelFilter = '',
  soundOn,
  onToggleSound,
  onUpdateStatus,
  onDeleteOrder,
  onOpenNewOrderModal,
}: OrdersDashboardProps) {
  const [searchQuery, setSearchQuery] = useState(initialChannelFilter);
  const [serviceFilter, setServiceFilter] = useState<'all' | ServiceChannel>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | OrderStatus>('all');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [copiedOrderId, setCopiedOrderId] = useState<string | null>(null);

  const stats = useMemo(() => {
    const total = orders.length;
    const pending = orders.filter(
      (o) => o.status === OrderStatus.PENDING || o.status === OrderStatus.PROCESSING,
    ).length;
    const activated = orders.filter((o) => o.status === OrderStatus.ACTIVATED).length;
    const revenueDa = orders
      .filter((o) => o.status !== OrderStatus.CANCELLED)
      .reduce((acc, o) => acc + o.priceDa, 0);
    return { total, pending, activated, revenueDa };
  }, [orders]);

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orders.filter((order) => {
      if (serviceFilter !== 'all' && order.service !== serviceFilter) return false;
      if (statusFilter !== 'all' && order.status !== statusFilter) return false;
      if (!q) return true;
      return (
        order.customerName.toLowerCase().includes(q) ||
        order.orderNumber.toLowerCase().includes(q) ||
        order.channelCode.toLowerCase().includes(q) ||
        order.accountHandle.toLowerCase().includes(q) ||
        order.customerPhone.toLowerCase().includes(q)
      );
    });
  }, [orders, searchQuery, serviceFilter, statusFilter]);

  const handleCopyOrder = async (order: OrderRecord) => {
    const text = buildWhatsAppOrderMessage(order);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedOrderId(order.id);
      playNotifySound();
      setTimeout(() => setCopiedOrderId(null), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  const handleExportCsv = () => {
    playSelectSound();
    const header = [
      'OrderNumber',
      'ChannelCode',
      'CustomerName',
      'Phone',
      'Service',
      'Plan',
      'PriceDA',
      'AccountHandle',
      'PaymentMethod',
      'Status',
      'CreatedAt',
    ];
    const rows = filteredOrders.map((o) => [
      o.orderNumber,
      o.channelCode,
      `"${o.customerName.replace(/"/g, '""')}"`,
      `"${o.customerPhone}"`,
      o.service === ServiceChannel.SNAP_PLUS ? 'Snap+' : 'Prime Video',
      `"${o.planLabelFr}"`,
      o.priceDa,
      `"${o.accountHandle.replace(/"/g, '""')}"`,
      `"${o.paymentMethod.replace(/"/g, '""')}"`,
      ORDER_STATUS_META[o.status].labelAr,
      o.createdAt,
    ]);
    const csvContent =
      '\uFEFF' + [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `dzplus-orders-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const formatDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat('ar-DZ', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(iso));
    } catch {
      return iso.slice(0, 16);
    }
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Dashboard Bar */}
      <div className="flex flex-col gap-4 border-b border-white/10 pb-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-semibold text-slate-400">
            إدارة الطلبات · قنوات العملاء الخاصة · واتساب {WHATSAPP_NUMBER_DISPLAY}
          </p>
          <h1 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
            لوحة تحكم الطلبات
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleSound}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#121620] px-3.5 py-2.5 text-xs font-semibold text-slate-200 hover:bg-white/5 cursor-pointer min-h-[40px]"
            title={soundOn ? 'كتم المؤثرات الصوتية' : 'تفعيل المؤثرات الصوتية'}
          >
            {soundOn ? (
              <Volume2 className="h-4 w-4 text-[#FFFC00]" />
            ) : (
              <VolumeX className="h-4 w-4 text-slate-400" />
            )}
            <span>{soundOn ? 'الصوت مفعل' : 'الصوت مكتوم'}</span>
          </button>

          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#121620] px-4 py-2.5 text-xs font-semibold text-slate-200 hover:bg-white/5 cursor-pointer min-h-[40px]"
          >
            <Download className="h-4 w-4" />
            <span>تصدير CSV</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playClickSound();
              onOpenNewOrderModal();
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-[#FFFC00] px-4 py-2.5 text-xs font-extrabold text-black hover:bg-yellow-300 cursor-pointer min-h-[40px]"
          >
            <Plus className="h-4 w-4" />
            <span>إضافة طلب جديد</span>
          </button>
        </div>
      </div>

      {/* 4-Column KPI Strip */}
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-white/10 bg-[#10131B] p-5">
          <span className="text-xs font-medium text-slate-400">إجمالي الطلبات</span>
          <div className="mt-2 font-mono text-3xl font-extrabold text-white tabular-nums">
            {stats.total}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#10131B] p-5">
          <span className="text-xs font-medium text-slate-400">طلبات قيد التنفيذ</span>
          <div className="mt-2 font-mono text-3xl font-extrabold text-amber-300 tabular-nums">
            {stats.pending}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#10131B] p-5">
          <span className="text-xs font-medium text-slate-400">اشتراكات مفعلة</span>
          <div className="mt-2 font-mono text-3xl font-extrabold text-emerald-400 tabular-nums">
            {stats.activated}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#10131B] p-5">
          <span className="text-xs font-medium text-slate-400">إجمالي المبيعات</span>
          <div
            className="mt-2 font-mono text-2xl font-extrabold text-[#FFFC00] tabular-nums sm:text-3xl"
            dir="ltr"
          >
            {stats.revenueDa.toLocaleString('en-US')} DA
          </div>
        </div>
      </div>

      {/* Quick Requester Channels Strip (each requester with their own icon) */}
      {orders.length > 0 && (
        <div className="mt-6 rounded-2xl border border-white/10 bg-[#10131B] p-4">
          <div className="flex items-center justify-between gap-2 pb-3">
            <span className="text-xs font-bold text-slate-300">
              قنوات العملاء السريعة (اضغط على أيقونة الطالب لتصفية طلباته)
            </span>
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  playClickSound();
                  setSearchQuery('');
                }}
                className="text-xs font-semibold text-[#FFFC00] hover:underline cursor-pointer"
              >
                عرض كل القنوات
              </button>
            )}
          </div>
          <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
            {orders.slice(0, 12).map((o) => {
              const isActive =
                searchQuery.trim().toLowerCase() === o.channelCode.toLowerCase();
              return (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => {
                    playSelectSound();
                    setSearchQuery(isActive ? '' : o.channelCode);
                  }}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs transition-colors shrink-0 cursor-pointer ${
                    isActive
                      ? 'border-[#FFFC00] bg-[#FFFC00]/10 text-white'
                      : 'border-white/10 bg-[#151924] text-slate-300 hover:border-white/25'
                  }`}
                >
                  <PersonalChannelIcon iconId={o.channelIcon} size="sm" />
                  <div className="text-right">
                    <div className="font-bold leading-tight">{o.customerName}</div>
                    <div className="font-mono text-[10px] text-slate-400" dir="ltr">
                      {o.channelCode}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Search & Filter Toolbar */}
      <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#10131B] p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث برقم الطلب، رمز القناة، الاسم، أو الحساب..."
            className="w-full rounded-xl border border-white/10 bg-[#151924] py-2.5 pr-9 pl-3 text-sm text-white placeholder:text-slate-500 focus:border-[#FFFC00] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Service Channel Filter */}
          <div className="inline-flex items-center gap-1 rounded-xl bg-[#151924] p-1">
            <button
              type="button"
              onClick={() => {
                playClickSound();
                setServiceFilter('all');
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                serviceFilter === 'all'
                  ? 'bg-white text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              كل القنوات
            </button>
            <button
              type="button"
              onClick={() => {
                playClickSound();
                setServiceFilter(ServiceChannel.SNAP_PLUS);
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                serviceFilter === ServiceChannel.SNAP_PLUS
                  ? 'bg-[#FFFC00] text-black'
                  : 'text-slate-300 hover:text-[#FFFC00]'
              }`}
            >
              Snap+
            </button>
            <button
              type="button"
              onClick={() => {
                playClickSound();
                setServiceFilter(ServiceChannel.PRIME_VIDEO);
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                serviceFilter === ServiceChannel.PRIME_VIDEO
                  ? 'bg-[#00A8E1] text-white'
                  : 'text-slate-300 hover:text-[#00A8E1]'
              }`}
            >
              Prime Video
            </button>
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => {
              playClickSound();
              setStatusFilter(e.target.value as 'all' | OrderStatus);
            }}
            aria-label="تصفية حسب الحالة"
            className="rounded-xl border border-white/10 bg-[#151924] px-3 py-2 text-xs font-semibold text-white focus:border-[#FFFC00] focus:outline-none"
          >
            <option value="all">كل الحالات</option>
            <option value={OrderStatus.PENDING}>قيد الانتظار</option>
            <option value={OrderStatus.PROCESSING}>قيد التفعيل</option>
            <option value={OrderStatus.ACTIVATED}>مفعل بنجاح</option>
            <option value={OrderStatus.CANCELLED}>ملغى</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-[#10131B]">
        {filteredOrders.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <p className="text-base font-bold text-white">لا توجد طلبات مطابقة حالياً</p>
            <p className="mt-1 text-sm text-slate-400">
              يمكنك تعديل فلاتر البحث أو إضافة طلب جديد من هنا.
            </p>
            <button
              type="button"
              onClick={() => {
                playClickSound();
                onOpenNewOrderModal();
              }}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#FFFC00] px-5 py-2.5 text-xs font-extrabold text-black hover:bg-yellow-300 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>إنشاء طلب جديد</span>
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[940px] border-collapse text-right text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-[#141822] text-xs font-semibold text-slate-400">
                  <th className="px-4 py-3.5">الطلب والقناة الخاصة</th>
                  <th className="px-4 py-3.5">الخدمة والباقة</th>
                  <th className="px-4 py-3.5">حساب التفعيل</th>
                  <th className="px-4 py-3.5">السعر والدفع</th>
                  <th className="px-4 py-3.5">الحالة</th>
                  <th className="px-4 py-3.5">التاريخ</th>
                  <th className="px-4 py-3.5">إجراءات واتساب</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {filteredOrders.map((order) => {
                  const statusMeta = ORDER_STATUS_META[order.status];
                  const iconLabel =
                    CHANNEL_ICON_OPTIONS.find((i) => i.id === order.channelIcon)?.labelAr ||
                    'قناة خاصة';
                  const isConfirmingDelete = confirmDeleteId === order.id;

                  return (
                    <tr
                      key={order.id}
                      className="transition-colors hover:bg-white/[0.025]"
                    >
                      {/* Customer & Personal Channel */}
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <PersonalChannelIcon iconId={order.channelIcon} size="md" />
                          <div>
                            <div className="font-bold text-white">{order.customerName}</div>
                            <div className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-400">
                              <span className="font-mono text-slate-200" dir="ltr">
                                {order.channelCode}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono" dir="ltr">
                                {order.orderNumber}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{iconLabel}</span>
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Service & Plan */}
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <ServiceChannelBadgeIcon service={order.service} size="sm" />
                          <div>
                            <div className="font-bold text-white">
                              {order.service === ServiceChannel.SNAP_PLUS
                                ? 'Snap+ Plus'
                                : 'Prime Video'}
                            </div>
                            <div className="text-xs text-slate-400">
                              {order.planLabelFr} · {order.planLabelAr}
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Account Handle & Phone */}
                      <td className="px-4 py-3.5">
                        <div className="font-mono text-xs font-semibold text-white" dir="ltr">
                          {order.accountHandle}
                        </div>
                        <div className="mt-0.5 font-mono text-xs text-slate-400" dir="ltr">
                          {order.customerPhone}
                        </div>
                      </td>

                      {/* Price & Payment */}
                      <td className="px-4 py-3.5">
                        <div
                          className="font-mono text-sm font-extrabold text-[#FFFC00] tabular-nums"
                          dir="ltr"
                        >
                          {order.priceDa} DA
                        </div>
                        <div className="mt-0.5 text-xs text-slate-400">
                          {order.paymentMethod}
                        </div>
                      </td>

                      {/* Status Control */}
                      <td className="px-4 py-3.5">
                        <select
                          value={order.status}
                          onChange={(e) => {
                            const next = e.target.value as OrderStatus;
                            if (next === OrderStatus.ACTIVATED) {
                              playSuccessSound();
                            } else {
                              playNotifySound();
                            }
                            onUpdateStatus(order.id, next);
                          }}
                          aria-label={`تغيير حالة الطلب ${order.orderNumber}`}
                          className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold focus:outline-none cursor-pointer ${statusMeta.colorClass} ${statusMeta.borderClass}`}
                        >
                          <option value={OrderStatus.PENDING} className="bg-[#10131B] text-white">
                            قيد الانتظار
                          </option>
                          <option value={OrderStatus.PROCESSING} className="bg-[#10131B] text-white">
                            قيد التفعيل
                          </option>
                          <option value={OrderStatus.ACTIVATED} className="bg-[#10131B] text-white">
                            مفعل بنجاح
                          </option>
                          <option value={OrderStatus.CANCELLED} className="bg-[#10131B] text-white">
                            ملغى
                          </option>
                        </select>
                      </td>

                      {/* Timestamp */}
                      <td className="px-4 py-3.5 text-xs text-slate-400 tabular-nums">
                        {formatDate(order.createdAt)}
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-1.5">
                          <a
                            href={buildWhatsAppOrderUrl(order)}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => playClickSound()}
                            title="إرسال الطلب إلى واتساب المتجر (+213 698 64 94 78)"
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-1.5 text-xs font-bold text-emerald-300 hover:bg-emerald-500/25 transition-colors whitespace-nowrap"
                          >
                            <WhatsAppIcon className="h-3.5 w-3.5" />
                            <span>واتساب</span>
                          </a>

                          <a
                            href={buildCustomerFollowupWhatsAppUrl(order)}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => playClickSound()}
                            title="مراسلة العميل على واتساب"
                            className="inline-flex items-center rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/10 transition-colors whitespace-nowrap"
                          >
                            العميل
                          </a>

                          <button
                            type="button"
                            onClick={() => handleCopyOrder(order)}
                            title="نسخ تفاصيل الطلب"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 cursor-pointer"
                          >
                            {copiedOrderId === order.id ? (
                              <Check className="h-3.5 w-3.5 text-emerald-400" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                          </button>

                          {!isConfirmingDelete ? (
                            <button
                              type="button"
                              onClick={() => {
                                playClickSound();
                                setConfirmDeleteId(order.id);
                              }}
                              title="حذف الطلب"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-400 hover:border-rose-500/40 hover:text-rose-400 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                playClickSound();
                                onDeleteOrder(order.id);
                                setConfirmDeleteId(null);
                              }}
                              className="rounded-lg bg-rose-600 px-2 py-1 text-[11px] font-bold text-white hover:bg-rose-500 cursor-pointer whitespace-nowrap"
                            >
                              تأكيد الحذف
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}
