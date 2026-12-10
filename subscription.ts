export enum ServiceChannel {
  SNAP_PLUS = 'snap_plus',
  PRIME_VIDEO = 'prime_video',
}

export enum OrderStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  ACTIVATED = 'activated',
  CANCELLED = 'cancelled',
}

export enum ChannelIconId {
  CROWN = 'crown',
  BOLT = 'bolt',
  STAR = 'star',
  SHIELD = 'shield',
  DIAMOND = 'diamond',
  FLAME = 'flame',
  TV = 'tv',
  GHOST = 'ghost',
}

export interface ChannelIconOption {
  id: ChannelIconId;
  labelAr: string;
  accentHex: string;
  bgClass: string;
  textClass: string;
}

export interface PlanOption {
  id: string;
  channel: ServiceChannel;
  durationFr: string;
  durationAr: string;
  months: number;
  priceDa: number;
  badgeText?: string;
  featuresAr: string[];
}

export interface OrderRecord {
  id: string;
  orderNumber: string;
  channelCode: string;
  channelIcon: ChannelIconId;
  service: ServiceChannel;
  planId: string;
  planLabelFr: string;
  planLabelAr: string;
  priceDa: number;
  customerName: string;
  customerPhone: string;
  accountHandle: string;
  paymentMethod: string;
  notes?: string;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
}
