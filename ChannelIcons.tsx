import {
  Crown,
  Diamond,
  Flame,
  Ghost,
  ShieldCheck,
  Sparkles,
  Star,
  Tv,
  Zap,
} from 'lucide-react';
import { ChannelIconId, ServiceChannel } from '../types/subscription';
import { CHANNEL_ICON_OPTIONS } from '../data/catalog';

export function SnapPlusChannelIcon({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-xl bg-[#FFFC00] text-black shadow-sm shrink-0 ${className}`}
      aria-label="Snap Plus Channel Icon"
    >
      <svg
        viewBox="0 0 36 36"
        className="w-[64%] h-[64%]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M18 5.5C13.8 5.5 11.2 8.2 11.2 12.1V15.1C10.4 15.4 9.2 15.2 8.6 15.8C8.1 16.3 8.4 17.3 9.4 17.6C10.5 17.9 10.9 18.6 10.5 19.6C9.6 21.8 7.6 23.2 5.9 23.7C5.4 23.9 5.4 24.6 6 24.9C7.3 25.5 8.8 25.8 9.6 26.2C9.9 26.4 10.1 27.3 10.4 27.8C10.7 28.3 11.4 28.1 12.3 27.9C13.3 27.7 14.3 28.1 15.4 28.9C16.3 29.6 17.1 30 18 30C18.9 30 19.7 29.6 20.6 28.9C21.7 28.1 22.7 27.7 23.7 27.9C24.6 28.1 25.3 28.3 25.6 27.8C25.9 27.3 26.1 26.4 26.4 26.2C27.2 25.8 28.7 25.5 30 24.9C30.6 24.6 30.6 23.9 30.1 23.7C28.4 23.2 26.4 21.8 25.5 19.6C25.1 18.6 25.5 17.9 26.6 17.6C27.6 17.3 27.9 16.3 27.4 15.8C26.8 15.2 25.6 15.4 24.8 15.1V12.1C24.8 8.2 22.2 5.5 18 5.5Z"
          fill="#FFFFFF"
          stroke="#0A0A0C"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </svg>
      <span className="absolute -top-1.5 -left-1.5 w-5 h-5 rounded-md bg-black text-[#FFFC00] border border-[#FFFC00] flex items-center justify-center text-xs font-extrabold leading-none">
        +
      </span>
    </div>
  );
}

export function PrimeVideoChannelIcon({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-xl bg-[#071B34] border border-[#00A8E1]/50 text-[#00A8E1] shrink-0 ${className}`}
      aria-label="Prime Video Channel Icon"
    >
      <svg
        viewBox="0 0 36 36"
        className="w-[70%] h-[70%]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M14 10.5L25 16.5L14 22.5V10.5Z"
          fill="#00A8E1"
          stroke="#00A8E1"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M8.5 25.5C13.5 29 22.5 29 27.5 25.2"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M25.5 23.5L28.5 25.1L27 28"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function ServiceChannelBadgeIcon({
  service,
  size = 'md',
}: {
  service: ServiceChannel;
  size?: 'sm' | 'md' | 'lg';
}) {
  const sizeMap = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  };
  return service === ServiceChannel.SNAP_PLUS ? (
    <SnapPlusChannelIcon className={sizeMap[size]} />
  ) : (
    <PrimeVideoChannelIcon className={sizeMap[size]} />
  );
}

export function PersonalChannelIcon({
  iconId,
  size = 'md',
}: {
  iconId: ChannelIconId;
  size?: 'sm' | 'md' | 'lg';
}) {
  const option =
    CHANNEL_ICON_OPTIONS.find((item) => item.id === iconId) || CHANNEL_ICON_OPTIONS[0];
  const containerSize = {
    sm: 'w-8 h-8 rounded-lg',
    md: 'w-10 h-10 rounded-xl',
    lg: 'w-12 h-12 rounded-xl',
  }[size];
  const iconSize = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  }[size];

  const renderGlyph = () => {
    switch (iconId) {
      case ChannelIconId.CROWN:
        return <Crown className={iconSize} />;
      case ChannelIconId.BOLT:
        return <Zap className={iconSize} />;
      case ChannelIconId.STAR:
        return <Star className={iconSize} />;
      case ChannelIconId.SHIELD:
        return <ShieldCheck className={iconSize} />;
      case ChannelIconId.DIAMOND:
        return <Diamond className={iconSize} />;
      case ChannelIconId.FLAME:
        return <Flame className={iconSize} />;
      case ChannelIconId.TV:
        return <Tv className={iconSize} />;
      case ChannelIconId.GHOST:
        return <Ghost className={iconSize} />;
      default:
        return <Sparkles className={iconSize} />;
    }
  };

  return (
    <span
      className={`inline-flex items-center justify-center border shrink-0 ${containerSize} ${option.bgClass} ${option.textClass}`}
      title={option.labelAr}
    >
      {renderGlyph()}
    </span>
  );
}

export function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM17.85 16.05C17.61 16.73 16.44 17.34 15.88 17.43C15.37 17.51 14.72 17.54 14.01 17.31C13.57 17.17 13.01 16.98 12.3 16.67C9.29 15.37 7.33 12.33 7.18 12.13C7.03 11.93 5.96 10.5 5.96 9.03C5.96 7.56 6.73 6.84 7 6.55C7.27 6.26 7.59 6.19 7.79 6.19C7.99 6.19 8.19 6.19 8.36 6.2C8.55 6.21 8.8 6.13 9.05 6.73C9.3 7.35 9.91 8.84 9.99 8.99C10.07 9.14 10.12 9.32 10.01 9.52C9.91 9.72 9.86 9.85 9.7 10.03C9.55 10.21 9.38 10.43 9.25 10.56C9.1 10.71 8.94 10.87 9.12 11.18C9.3 11.49 9.91 12.49 10.82 13.3C11.99 14.34 12.97 14.66 13.28 14.81C13.59 14.96 13.77 14.94 13.95 14.73C14.13 14.52 14.73 13.82 14.94 13.51C15.15 13.2 15.36 13.25 15.65 13.36C15.94 13.46 17.48 14.22 17.8 14.38C18.12 14.54 18.33 14.62 18.41 14.75C18.49 14.89 18.49 15.53 18.25 16.05H17.85Z" />
    </svg>
  );
}
