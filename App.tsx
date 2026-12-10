/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { CustomerChannelsSection } from './components/CustomerChannelsSection';
import { Header } from './components/Header';
import { OrderModal } from './components/OrderModal';
import { OrdersDashboard } from './components/OrdersDashboard';
import { Storefront } from './components/Storefront';
import {
  INITIAL_SEED_ORDERS,
  SNAP_OWNER_HANDLE,
  SNAP_OWNER_URL,
  SNAP_PLANS,
  WHATSAPP_NUMBER_CLEAN,
  WHATSAPP_NUMBER_DISPLAY,
} from './data/catalog';
import { OrderRecord, OrderStatus, PlanOption } from './types/subscription';
import {
  isSoundEnabled,
  playClickSound,
  setSoundEnabled,
} from './utils/soundEffects';
import { WhatsAppIcon } from './components/ChannelIcons';

const ORDERS_STORAGE_KEY = 'dzplus_orders_v1';

export default function App() {
  const [activeView, setActiveView] = useState<'storefront' | 'dashboard'>('storefront');
  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // Fallback to initial seed orders
    }
    return INITIAL_SEED_ORDERS;
  });

  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<PlanOption | null>(SNAP_PLANS[2]);
  const [dashboardChannelFilter, setDashboardChannelFilter] = useState('');
  const [soundOn, setSoundOn] = useState<boolean>(() => isSoundEnabled());

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota issues
    }
  }, [orders]);

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
  };

  const handleSelectPlan = (plan: PlanOption) => {
    setSelectedPlan(plan);
    setOrderModalOpen(true);
  };

  const handleAddOrder = (newOrder: OrderRecord) => {
    setOrders((prev) => [newOrder, ...prev]);
  };

  const handleUpdateStatus = (orderId: string, nextStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId
          ? { ...order, status: nextStatus, updatedAt: new Date().toISOString() }
          : order,
      ),
    );
  };

  const handleDeleteOrder = (orderId: string) => {
    setOrders((prev) => prev.filter((order) => order.id !== orderId));
  };

  const handleOpenDashboardForChannel = (channelCode: string) => {
    setDashboardChannelFilter(channelCode);
    setActiveView('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#090B10] text-slate-100 flex flex-col">
      <Header
        activeView={activeView}
        onChangeView={(view) => {
          playClickSound();
          if (view === 'dashboard') {
            setDashboardChannelFilter('');
          }
          setActiveView(view);
        }}
        totalOrdersCount={orders.length}
      />

      <div className="flex-1">
        {activeView === 'storefront' ? (
          <Storefront
            soundOn={soundOn}
            onToggleSound={handleToggleSound}
            onSelectPlan={handleSelectPlan}
            onOpenDashboard={() => {
              setDashboardChannelFilter('');
              setActiveView('dashboard');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <CustomerChannelsSection
              orders={orders}
              onStartNewOrder={() => {
                setSelectedPlan(SNAP_PLANS[2]);
                setOrderModalOpen(true);
              }}
              onOpenDashboardForChannel={handleOpenDashboardForChannel}
            />
          </Storefront>
        ) : (
          <OrdersDashboard
            orders={orders}
            initialChannelFilter={dashboardChannelFilter}
            soundOn={soundOn}
            onToggleSound={handleToggleSound}
            onUpdateStatus={handleUpdateStatus}
            onDeleteOrder={handleDeleteOrder}
            onOpenNewOrderModal={() => {
              setSelectedPlan(SNAP_PLANS[2]);
              setOrderModalOpen(true);
            }}
          />
        )}
      </div>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-white/10 bg-[#07090D] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="font-display text-sm font-extrabold text-white">DZ Plus</span>
            <span aria-hidden="true">·</span>
            <span>اشتراكات Snap+ و Prime Video في الجزائر</span>
            <span aria-hidden="true">·</span>
            <a
              href={SNAP_OWNER_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playClickSound()}
              className="text-slate-300 hover:text-[#FFFC00] transition-colors"
            >
              سناب شات:{' '}
              <span dir="ltr" className="font-mono font-bold text-[#FFFC00]">
                {SNAP_OWNER_HANDLE}
              </span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER_CLEAN}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playClickSound()}
              className="inline-flex items-center gap-1.5 font-semibold text-emerald-400 hover:text-emerald-300"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span dir="ltr" className="font-mono tabular-nums">
                {WHATSAPP_NUMBER_DISPLAY}
              </span>
            </a>

            <button
              type="button"
              onClick={() => {
                playClickSound();
                setActiveView(activeView === 'storefront' ? 'dashboard' : 'storefront');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-slate-300 hover:text-white underline underline-offset-4 cursor-pointer"
            >
              {activeView === 'storefront' ? 'لوحة الطلبات' : 'العودة للمتجر'}
            </button>
          </div>
        </div>
      </footer>

      <OrderModal
        isOpen={orderModalOpen}
        initialPlan={selectedPlan}
        onClose={() => {
          playClickSound();
          setOrderModalOpen(false);
        }}
        onSubmitOrder={handleAddOrder}
        onGoToDashboard={() => {
          setDashboardChannelFilter('');
          setActiveView('dashboard');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
  );
}
