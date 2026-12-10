import {
  ChannelIconId,
  ChannelIconOption,
  OrderRecord,
  OrderStatus,
  PlanOption,
  ServiceChannel,
} from '../types/subscription';

export const WHATSAPP_NUMBER_DISPLAY = '+213 698 64 94 78';
export const WHATSAPP_NUMBER_CLEAN = '213698649478';
export const SNAP_OWNER_HANDLE = 'abduu.ey';
export const SNAP_OWNER_URL = 'https://www.snapchat.com/add/abduu.ey';

export const SNAP_PLANS: PlanOption[] = [
  {
    id: 'snap-1m',
    channel: ServiceChannel.SNAP_PLUS,
    durationFr: '1 mois',
    durationAr: 'شهر واحد',
    months: 1,
    priceDa: 750,
    featuresAr: [
      'تفعيل فوري وآمن على حسابك الشخصي',
      'فتح جميع مزايا Snap+ الحصرية',
      'دعم فني متواصل طوال مدة الاشتراك',
    ],
  },
  {
    id: 'snap-2m',
    channel: ServiceChannel.SNAP_PLUS,
    durationFr: '2 mois',
    durationAr: 'شهران',
    months: 2,
    priceDa: 900,
    badgeText: 'عرض موفر',
    featuresAr: [
      'توفير إضافي مقارنة بالاشتراك الشهري',
      'أيقونة وشارة Snap+ المميزة وخلفيات مخصصة',
      'خصوصية مضمونة وتفعيل سريع خلال دقائق',
    ],
  },
  {
    id: 'snap-12m',
    channel: ServiceChannel.SNAP_PLUS,
    durationFr: '12 mois',
    durationAr: '12 شهر',
    months: 12,
    priceDa: 2000,
    badgeText: 'الأكثر طلباً',
    featuresAr: [
      'اشتراك سنوي كامل بأفضل سعر في الجزائر',
      'إعادة مشاهدة القصص وتثبيت الصديق الأفضل #1',
      'أولوية الدعم الفني وضمان استمرارية الخدمة 12 شهراً',
    ],
  },
];

export const PRIME_PLANS: PlanOption[] = [
  {
    id: 'prime-6m',
    channel: ServiceChannel.PRIME_VIDEO,
    durationFr: 'POUR 6 MOIS',
    durationAr: 'لمدة 6 أشهر',
    months: 6,
    priceDa: 1300,
    badgeText: 'عرض 6 أشهر الكامل',
    featuresAr: [
      'آلاف الأفلام والمسلسلات للمشاهدة بلا حدود',
      'إمكانية التحميل والمشاهدة بدون إنترنت',
      'متوافق مع جميع الأجهزة (تلفاز، هاتف، لوحي، حاسوب)',
      'شامل لمزايا Amazon Prime وإصدارات Amazon Original الحصرية',
    ],
  },
];

export const ALL_PLANS: PlanOption[] = [...SNAP_PLANS, ...PRIME_PLANS];

export const PAYMENT_METHODS = [
  'BaridiMob (بريدي موب)',
  'CCP (الحساب البريدي)',
  'Edahabia (البطاقة الذهبية)',
  'دفع مباشر / Flexy',
];

export const CHANNEL_ICON_OPTIONS: ChannelIconOption[] = [
  {
    id: ChannelIconId.CROWN,
    labelAr: 'تاج VIP',
    accentHex: '#FFFC00',
    bgClass: 'bg-yellow-400/15 border-yellow-400/35',
    textClass: 'text-[#FFFC00]',
  },
  {
    id: ChannelIconId.BOLT,
    labelAr: 'برق سريع',
    accentHex: '#F59E0B',
    bgClass: 'bg-amber-400/15 border-amber-400/35',
    textClass: 'text-amber-300',
  },
  {
    id: ChannelIconId.STAR,
    labelAr: 'نجمة ذهبية',
    accentHex: '#FACC15',
    bgClass: 'bg-yellow-300/15 border-yellow-300/35',
    textClass: 'text-yellow-300',
  },
  {
    id: ChannelIconId.SHIELD,
    labelAr: 'درع الأمان',
    accentHex: '#10B981',
    bgClass: 'bg-emerald-400/15 border-emerald-400/35',
    textClass: 'text-emerald-300',
  },
  {
    id: ChannelIconId.DIAMOND,
    labelAr: 'ماسة النخبة',
    accentHex: '#00A8E1',
    bgClass: 'bg-sky-400/15 border-sky-400/35',
    textClass: 'text-[#00A8E1]',
  },
  {
    id: ChannelIconId.FLAME,
    labelAr: 'شعلة حصرية',
    accentHex: '#FB7185',
    bgClass: 'bg-rose-400/15 border-rose-400/35',
    textClass: 'text-rose-300',
  },
  {
    id: ChannelIconId.TV,
    labelAr: 'شاشة السينما',
    accentHex: '#38BDF8',
    bgClass: 'bg-cyan-400/15 border-cyan-400/35',
    textClass: 'text-cyan-300',
  },
  {
    id: ChannelIconId.GHOST,
    labelAr: 'أيقونة سناب',
    accentHex: '#FFFC00',
    bgClass: 'bg-yellow-400/15 border-yellow-400/35',
    textClass: 'text-[#FFFC00]',
  },
];

export const ORDER_STATUS_META: Record<
  OrderStatus,
  { labelAr: string; labelFr: string; colorClass: string; borderClass: string }
> = {
  [OrderStatus.PENDING]: {
    labelAr: 'قيد الانتظار',
    labelFr: 'En attente',
    colorClass: 'text-amber-300 bg-amber-500/10',
    borderClass: 'border-amber-500/30',
  },
  [OrderStatus.PROCESSING]: {
    labelAr: 'قيد التفعيل',
    labelFr: 'En cours',
    colorClass: 'text-sky-300 bg-sky-500/10',
    borderClass: 'border-sky-500/30',
  },
  [OrderStatus.ACTIVATED]: {
    labelAr: 'مفعل بنجاح',
    labelFr: 'Activé',
    colorClass: 'text-emerald-300 bg-emerald-500/10',
    borderClass: 'border-emerald-500/30',
  },
  [OrderStatus.CANCELLED]: {
    labelAr: 'ملغى',
    labelFr: 'Annulé',
    colorClass: 'text-rose-300 bg-rose-500/10',
    borderClass: 'border-rose-500/30',
  },
};

export function buildWhatsAppOrderMessage(order: {
  orderNumber: string;
  channelCode: string;
  service: ServiceChannel;
  planLabelFr: string;
  planLabelAr: string;
  priceDa: number;
  customerName: string;
  customerPhone: string;
  accountHandle: string;
  paymentMethod: string;
  notes?: string;
}): string {
  const serviceName =
    order.service === ServiceChannel.SNAP_PLUS
      ? 'Snap+ (سناب بلس)'
      : 'Prime Video (برايم فيديو)';
  const lines = [
    'السلام عليكم، أود تأكيد طلب اشتراك جديد من DZ Plus:',
    '━━━━━━━━━━━━━━━',
    `رقم الطلب: ${order.orderNumber}`,
    `رمز القناة الخاصة: ${order.channelCode}`,
    `الخدمة: ${serviceName}`,
    `الباقة: ${order.planLabelFr} (${order.planLabelAr})`,
    `السعر: ${order.priceDa} DA`,
    '━━━━━━━━━━━━━━━',
    `الاسم: ${order.customerName}`,
    `رقم الهاتف: ${order.customerPhone}`,
    `حساب التفعيل: ${order.accountHandle}`,
    `طريقة الدفع: ${order.paymentMethod}`,
    `حساب السناب الرسمي للمتجر: ${SNAP_OWNER_HANDLE}`,
  ];
  if (order.notes && order.notes.trim().length > 0) {
    lines.push(`ملاحظات: ${order.notes.trim()}`);
  }
  lines.push('━━━━━━━━━━━━━━━');
  lines.push('شكراً لكم، في انتظار التفعيل.');
  return lines.join('\n');
}

export function buildWhatsAppOrderUrl(order: {
  orderNumber: string;
  channelCode: string;
  service: ServiceChannel;
  planLabelFr: string;
  planLabelAr: string;
  priceDa: number;
  customerName: string;
  customerPhone: string;
  accountHandle: string;
  paymentMethod: string;
  notes?: string;
}): string {
  const message = buildWhatsAppOrderMessage(order);
  return `https://wa.me/${WHATSAPP_NUMBER_CLEAN}?text=${encodeURIComponent(message)}`;
}

export function buildCustomerFollowupWhatsAppUrl(order: OrderRecord): string {
  const cleanedPhone = order.customerPhone.replace(/[^\d]/g, '');
  const targetPhone =
    cleanedPhone.startsWith('0') && cleanedPhone.length === 10
      ? `213${cleanedPhone.slice(1)}`
      : cleanedPhone.startsWith('213')
        ? cleanedPhone
        : WHATSAPP_NUMBER_CLEAN;

  const serviceName =
    order.service === ServiceChannel.SNAP_PLUS
      ? 'Snap+ (سناب بلس)'
      : 'Prime Video (برايم فيديو)';

  const text = [
    `مرحباً ${order.customerName}،`,
    `بخصوص طلبك رقم ${order.orderNumber} في قناتك الخاصة (${order.channelCode})`,
    `الخدمة: ${serviceName} — ${order.planLabelFr} (${order.priceDa} DA)`,
    `حالة الطلب الحالية: ${ORDER_STATUS_META[order.status].labelAr}`,
  ].join('\n');

  return `https://wa.me/${targetPhone}?text=${encodeURIComponent(text)}`;
}

export const INITIAL_SEED_ORDERS: OrderRecord[] = [
  {
    id: 'seed-1',
    orderNumber: 'DZ-4081',
    channelCode: 'CH-AMINE-81',
    channelIcon: ChannelIconId.CROWN,
    service: ServiceChannel.SNAP_PLUS,
    planId: 'snap-12m',
    planLabelFr: '12 mois',
    planLabelAr: '12 شهر',
    priceDa: 2000,
    customerName: 'أمين بن علي',
    customerPhone: '+213 551 24 89 10',
    accountHandle: '@amine.dz16',
    paymentMethod: 'BaridiMob (بريدي موب)',
    status: OrderStatus.ACTIVATED,
    createdAt: '2026-12-09T14:20:00Z',
    updatedAt: '2026-12-09T14:32:00Z',
  },
  {
    id: 'seed-2',
    orderNumber: 'DZ-4082',
    channelCode: 'CH-SARA-82',
    channelIcon: ChannelIconId.DIAMOND,
    service: ServiceChannel.PRIME_VIDEO,
    planId: 'prime-6m',
    planLabelFr: 'POUR 6 MOIS',
    planLabelAr: 'لمدة 6 أشهر',
    priceDa: 1300,
    customerName: 'سارة منصوري',
    customerPhone: '+213 662 41 19 04',
    accountHandle: 'sara.mansouri@gmail.com',
    paymentMethod: 'Edahabia (البطاقة الذهبية)',
    status: OrderStatus.PROCESSING,
    createdAt: '2026-12-10T09:15:00Z',
    updatedAt: '2026-12-10T09:20:00Z',
  },
  {
    id: 'seed-3',
    orderNumber: 'DZ-4083',
    channelCode: 'CH-YACINE-83',
    channelIcon: ChannelIconId.BOLT,
    service: ServiceChannel.SNAP_PLUS,
    planId: 'snap-2m',
    planLabelFr: '2 mois',
    planLabelAr: 'شهران',
    priceDa: 900,
    customerName: 'ياسين قدوري',
    customerPhone: '+213 770 83 55 21',
    accountHandle: '@yacine_k31',
    paymentMethod: 'CCP (الحساب البريدي)',
    status: OrderStatus.PENDING,
    createdAt: '2026-12-10T10:40:00Z',
    updatedAt: '2026-12-10T10:40:00Z',
  },
  {
    id: 'seed-4',
    orderNumber: 'DZ-4084',
    channelCode: 'CH-LINA-84',
    channelIcon: ChannelIconId.TV,
    service: ServiceChannel.PRIME_VIDEO,
    planId: 'prime-6m',
    planLabelFr: 'POUR 6 MOIS',
    planLabelAr: 'لمدة 6 أشهر',
    priceDa: 1300,
    customerName: 'لينا بوزيد',
    customerPhone: '+213 559 12 67 45',
    accountHandle: 'lina.bouzid@outlook.com',
    paymentMethod: 'BaridiMob (بريدي موب)',
    status: OrderStatus.ACTIVATED,
    createdAt: '2026-12-08T18:05:00Z',
    updatedAt: '2026-12-08T18:18:00Z',
  },
];
