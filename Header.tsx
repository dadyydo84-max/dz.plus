import { LayoutDashboard, Menu, Store, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  activeView: 'storefront' | 'dashboard';
  onChangeView: (view: 'storefront' | 'dashboard') => void;
  totalOrdersCount: number;
}

export function Header({ activeView, onChangeView, totalOrdersCount }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigateToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (activeView !== 'storefront') {
      onChangeView('storefront');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090B10]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => {
            onChangeView('storefront');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-display text-xl font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFC00] rounded"
        >
          DZ Plus
        </button>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
          aria-label="التنقل الرئيسي"
        >
          <button
            type="button"
            onClick={() => navigateToSection('snap-plus')}
            className="hover:text-[#FFFC00] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
          >
            سناب بلس
          </button>
          <button
            type="button"
            onClick={() => navigateToSection('prime-video')}
            className="hover:text-[#00A8E1] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
          >
            برايم فيديو
          </button>
          <button
            type="button"
            onClick={() => navigateToSection('customer-channels')}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
          >
            قنوات العملاء
          </button>
          <button
            type="button"
            onClick={() => navigateToSection('faq')}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
          >
            الأسئلة الشائعة
          </button>
        </nav>

        {/* Zone 3: 1 primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          {activeView === 'storefront' ? (
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onChangeView('dashboard');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-bold text-slate-950 transition-colors hover:bg-[#FFFC00] whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
            >
              <LayoutDashboard className="w-4 h-4 shrink-0" />
              <span>لوحة الطلبات</span>
              <span className="font-mono text-xs tabular-nums text-slate-700">
                ({totalOrdersCount})
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onChangeView('storefront');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-[#FFFC00] px-4 py-2 text-sm font-bold text-black transition-colors hover:bg-yellow-300 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
            >
              <Store className="w-4 h-4 shrink-0" />
              <span>العودة للمتجر</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center rounded-lg border border-white/10 p-2 text-slate-200 hover:bg-white/5 min-h-[44px] min-w-[44px] cursor-pointer"
            aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0D1017] px-4 py-3 space-y-1">
          <button
            type="button"
            onClick={() => navigateToSection('snap-plus')}
            className="block w-full text-right rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5"
          >
            سناب بلس (Snap+)
          </button>
          <button
            type="button"
            onClick={() => navigateToSection('prime-video')}
            className="block w-full text-right rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5"
          >
            برايم فيديو (Prime Video)
          </button>
          <button
            type="button"
            onClick={() => navigateToSection('customer-channels')}
            className="block w-full text-right rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5"
          >
            قنوات العملاء الخاصة
          </button>
          <button
            type="button"
            onClick={() => navigateToSection('faq')}
            className="block w-full text-right rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5"
          >
            الأسئلة الشائعة
          </button>
        </div>
      )}
    </header>
  );
}
