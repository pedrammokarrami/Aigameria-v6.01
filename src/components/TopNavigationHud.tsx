import React, { useState } from 'react';
import {
  Wallet,
  Layers,
  Rocket,
  Volume2,
  VolumeX,
  Sliders,
  KeyRound,
  Users,
  Sparkles,
  FileCode2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Pencil,
  Trash2,
  Wrench,
  CheckCircle2,
  X,
  Home,
} from 'lucide-react';
import type {
  EmployeeRoleId,
  StartupCategoryId,
} from '../types/petros';
import {
  STARTUP_CATEGORY_LIST,
  STARTUP_ENVIRONMENT_PACKAGES,
} from '../utils/environmentCatalog';
import { STUDIO_EMPLOYEES } from '../utils/intentExtractor';

interface TopNavigationHudProps {
  startupCategory: StartupCategoryId;
  cachedIds?: StartupCategoryId[];
  walletAddress: string | null;
  netBalanceUsd: number;
  isAudioEnabled: boolean;
  onToggleAudio: () => void;
  onSelectCategory: (id: StartupCategoryId) => void;
  onOpenCategoriesModal: () => void;
  onOpenFinancialModal: () => void;
  onEditWalletQuick?: () => void;
  onRemoveWalletQuick?: () => void;
  onOpenOnboardingModal: () => void;
  onOpenReportingModal: () => void;
  onOpenTokenModal: () => void;
  onOpenArtifactDrawer: () => void;
  onFocusRoomTools?: () => void;
  onReturnHome?: () => void;
  hasBlueprint: boolean;
  spawnedAgentIds: EmployeeRoleId[];
  selectedAgentId: EmployeeRoleId | null;
  onSelectAgent: (id: EmployeeRoleId | null) => void;
  isConstructingHologram: boolean;
  hologramProgress: number;
}

const ALL_ROOM_LINK_IDS: StartupCategoryId[] = [
  ...STARTUP_CATEGORY_LIST,
  'financial_office',
];

export const TopNavigationHud: React.FC<TopNavigationHudProps> = ({
  startupCategory,
  cachedIds = [],
  walletAddress,
  netBalanceUsd,
  isAudioEnabled,
  onToggleAudio,
  onSelectCategory,
  onOpenCategoriesModal,
  onOpenFinancialModal,
  onEditWalletQuick,
  onRemoveWalletQuick,
  onOpenOnboardingModal,
  onOpenReportingModal,
  onOpenTokenModal,
  onOpenArtifactDrawer,
  onFocusRoomTools,
  onReturnHome,
  hasBlueprint,
  spawnedAgentIds,
  selectedAgentId,
  onSelectAgent,
  isConstructingHologram,
  hologramProgress,
}) => {
  const [isRoomDrawerOpen, setIsRoomDrawerOpen] = useState(false);
  const pkg =
    STARTUP_ENVIRONMENT_PACKAGES[startupCategory] ||
    STARTUP_ENVIRONMENT_PACKAGES.software;
  const accentCss = `#${pkg.accentHex.toString(16).padStart(6, '0')}`;

  const currentIdx = ALL_ROOM_LINK_IDS.indexOf(startupCategory);
  const handlePrevRoom = (e: React.MouseEvent) => {
    e.stopPropagation();
    const prevIdx =
      (currentIdx - 1 + ALL_ROOM_LINK_IDS.length) % ALL_ROOM_LINK_IDS.length;
    onSelectCategory(ALL_ROOM_LINK_IDS[prevIdx]);
  };
  const handleNextRoom = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextIdx = (currentIdx + 1) % ALL_ROOM_LINK_IDS.length;
    onSelectCategory(ALL_ROOM_LINK_IDS[nextIdx]);
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-30 p-2 sm:p-2.5 pointer-events-none flex flex-col gap-1.5">
        {/* SINGLE COMPACT LIQUID GLASS HUD ROW (Height <= 50px, leaves 3D studio unobstructed!) */}
        <div className="flex items-center justify-between gap-1.5 w-full">
          {/* 1. UPPER-LEFT: Return Home + Compact Wallet & Sound Pill */}
          <div className="pointer-events-auto flex items-center gap-1 shrink-0">
            {onReturnHome && (
              <button
                type="button"
                data-testid="return-aigameria-home"
                onClick={onReturnHome}
                title="بازگشت به صفحه اصلی AIGAMERIA"
                className="px-2 py-1.5 rounded-2xl bg-slate-950/88 hover:bg-slate-900 border border-white/15 text-slate-100 text-[10px] sm:text-xs font-semibold flex items-center gap-1 shadow-lg cursor-pointer"
              >
                <Home className="w-3.5 h-3.5 text-sky-300" />
                <span className="hidden sm:inline">AIGAMERIA</span>
              </button>
            )}
            <div
              className="px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-2xl border border-amber-400/35 flex items-center gap-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.5)] backdrop-blur-xl"
              style={{
                background:
                  'linear-gradient(145deg, rgba(15, 20, 34, 0.88) 0%, rgba(8, 12, 24, 0.94) 100%)',
              }}
            >
              <button
                type="button"
                onClick={onOpenFinancialModal}
                title="ورود به دفتر مالی و حسابداری مشترک (سهراب)"
                className="flex items-center gap-1.5 cursor-pointer group"
              >
                <div className="w-6 h-6 rounded-lg bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300 shrink-0">
                  <Wallet className="w-3.5 h-3.5" />
                </div>
                <div className="text-left">
                  <span className="text-[10px] sm:text-[11px] font-mono text-emerald-300 font-semibold block leading-tight">
                    ${netBalanceUsd.toLocaleString()}
                  </span>
                  <span className="text-[9px] text-slate-300 group-hover:text-amber-200 transition-colors hidden sm:block leading-none">
                    {walletAddress
                      ? `${walletAddress.slice(0, 4)}...${walletAddress.slice(-3)}`
                      : 'سهراب'}
                  </span>
                </div>
              </button>

              <div className="flex items-center gap-0.5 border-r border-white/10 pr-1">
                <button
                  type="button"
                  onClick={onEditWalletQuick || onOpenFinancialModal}
                  title="ویرایش کیف‌پول"
                  className="p-1 rounded-md hover:bg-amber-500/25 text-slate-300 hover:text-amber-200 transition-colors cursor-pointer"
                >
                  <Pencil className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                </button>
                {walletAddress && (
                  <button
                    type="button"
                    onClick={onRemoveWalletQuick || onOpenFinancialModal}
                    title="حذف کیف‌پول"
                    className="p-1 rounded-md hover:bg-rose-500/25 text-slate-300 hover:text-rose-200 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                  </button>
                )}
              </div>
            </div>

            {/* Ambient 3D Audio Toggle */}
            <button
              type="button"
              onClick={onToggleAudio}
              title={isAudioEnabled ? 'قطع صدای محیطی سه‌بعدی' : 'فعال‌سازی صدای سه‌بعدی'}
              className={`p-1.5 sm:p-2 rounded-2xl border transition-all flex items-center justify-center shadow-lg cursor-pointer ${
                isAudioEnabled
                  ? 'bg-cyan-500/20 border-cyan-400/50 text-cyan-200'
                  : 'bg-slate-950/85 border-white/10 text-slate-400 hover:text-white'
              }`}
            >
              {isAudioEnabled ? (
                <Volume2 className="w-3.5 h-3.5 text-cyan-300" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          {/* 2. CENTER: Interactive Liquid Glass Room Selector Pill with Quick Prev/Next */}
          <div dir="rtl" className="pointer-events-auto flex items-center justify-center min-w-0 flex-1 max-w-sm sm:max-w-md mx-1">
            <div
              className="flex items-center justify-between w-full px-2 py-1 sm:py-1.5 rounded-2xl border border-cyan-400/35 shadow-[0_8px_24px_rgba(0,0,0,0.55)] backdrop-blur-xl"
              style={{
                background:
                  'linear-gradient(145deg, rgba(10, 20, 38, 0.90) 0%, rgba(6, 12, 26, 0.96) 100%)',
              }}
            >
              <button
                type="button"
                onClick={handlePrevRoom}
                title="اتاق قبلی"
                className="p-1 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer shrink-0"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setIsRoomDrawerOpen((prev) => !prev)}
                className="flex items-center gap-1.5 mx-1 min-w-0 flex-1 justify-center cursor-pointer group"
                title="انتخاب از میان ۱۳ اتاق تخصصی پتروس"
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0 animate-pulse"
                  style={{ backgroundColor: accentCss }}
                />
                <span className="text-[11px] sm:text-xs font-bold text-white truncate max-w-[140px] sm:max-w-[220px]">
                  {pkg.shortTitleFa || pkg.titleFa}
                </span>
                <ChevronDown
                  className={`w-3 h-3 text-cyan-400 shrink-0 transition-transform ${
                    isRoomDrawerOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <button
                type="button"
                onClick={handleNextRoom}
                title="اتاق بعدی"
                className="p-1 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer shrink-0"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* 3. UPPER-RIGHT: Catalog, Advisor & Settings */}
          <div dir="rtl" className="pointer-events-auto flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={onOpenCategoriesModal}
              title="کاتالوگ کامل ۱۲ محیط استارتاپی و دفتر مالی"
              className="px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-2xl border border-cyan-400/40 hover:border-cyan-400/80 transition-all flex items-center gap-1 shadow-lg cursor-pointer"
              style={{
                background:
                  'linear-gradient(145deg, rgba(8, 20, 38, 0.90) 0%, rgba(5, 12, 26, 0.95) 100%)',
              }}
            >
              <Layers className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span className="text-[10px] sm:text-xs font-bold text-white whitespace-nowrap hidden sm:inline">
                کاتالوگ اتاق‌ها
              </span>
            </button>

            {/* Quick 3D Agent Click Selector (Desktop only) */}
            <div
              className="hidden lg:flex items-center gap-1 px-1.5 py-1 rounded-2xl border border-white/10"
              style={{ background: 'rgba(6, 12, 24, 0.88)' }}
            >
              <Users className="w-3 h-3 text-cyan-400 ml-0.5" />
              {STUDIO_EMPLOYEES.map((emp) => {
                const isSpawned = spawnedAgentIds.includes(emp.id);
                const isSelected = selectedAgentId === emp.id;
                const hexColor = `#${emp.accentHex.toString(16).padStart(6, '0')}`;
                const roleData = pkg.agents[emp.id];
                const displayName = roleData?.customNameFa || emp.nameFa;
                return (
                  <button
                    key={emp.id}
                    type="button"
                    onClick={() =>
                      onSelectAgent(isSelected ? null : emp.id)
                    }
                    title={`تمرکز دوربین روی ${displayName} (${roleData?.roleTitleFa})`}
                    className={`px-1.5 py-0.5 rounded-xl text-[10px] font-medium transition-all flex items-center gap-1 cursor-pointer ${
                      isSelected
                        ? 'bg-cyan-500/30 border border-cyan-400 text-white'
                        : isSpawned
                          ? 'bg-white/5 hover:bg-white/10 text-slate-200'
                          : 'text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{
                        backgroundColor: isSpawned ? hexColor : '#475569',
                      }}
                    />
                    <span>{displayName}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onOpenOnboardingModal}
              title="مشاور هوشمند ساخت استارتاپ (۶ گام)"
              className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-2xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/40 text-cyan-100 text-[10px] sm:text-[11px] font-semibold flex items-center gap-1 transition-all cursor-pointer"
            >
              <Rocket className="w-3.5 h-3.5 text-cyan-300" />
              <span className="hidden md:inline">مشاور</span>
            </button>

            <button
              type="button"
              onClick={onOpenReportingModal}
              title="تنظیمات گزارش‌دهی ایجنت‌ها"
              className="p-1.5 sm:p-2 rounded-2xl bg-slate-950/85 hover:bg-slate-900 border border-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <Sliders className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={onOpenTokenModal}
              title="تنظیمات توکن و بودجه محاسباتی"
              className="p-1.5 sm:p-2 rounded-2xl bg-slate-950/85 hover:bg-slate-900 border border-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <KeyRound className="w-3.5 h-3.5" />
            </button>

            {hasBlueprint && (
              <button
                type="button"
                onClick={onOpenArtifactDrawer}
                className="px-2 py-1 rounded-2xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-200 text-[10px] sm:text-[11px] font-semibold flex items-center gap-1 transition-all cursor-pointer"
              >
                <FileCode2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">خروجی</span>
              </button>
            )}
          </div>
        </div>

        {/* 4. EXPANDABLE 13-ROOM LIQUID GLASS SELECTOR DRAWER (Slides down when user clicks room pill) */}
        {isRoomDrawerOpen && (
          <div
            dir="rtl"
            className="pointer-events-auto w-full max-w-4xl mx-auto rounded-2xl border border-cyan-400/40 p-3 sm:p-4 shadow-[0_20px_60px_rgba(0,0,0,0.7)] backdrop-blur-2xl transition-all animate-fadeIn"
            style={{
              background:
                'linear-gradient(155deg, rgba(8, 16, 32, 0.96) 0%, rgba(4, 9, 20, 0.98) 100%)',
            }}
          >
            <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
                <h3 className="text-xs sm:text-sm font-bold text-white">
                  انتخاب اتاق سه‌بعدی و استودیوی تخصصی استارتاپ
                </h3>
                <span className="text-[10px] text-cyan-300/80 font-mono">
                  (۱۳ محیط مستقل)
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsRoomDrawerOpen(false)}
                className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 max-h-[58vh] overflow-y-auto no-scrollbar pr-0.5">
              {ALL_ROOM_LINK_IDS.map((roomId) => {
                const roomPkg = STARTUP_ENVIRONMENT_PACKAGES[roomId];
                const isActive = startupCategory === roomId;
                const isCached = cachedIds.includes(roomId);
                const roomHex = `#${roomPkg.accentHex.toString(16).padStart(6, '0')}`;
                const routeHref = roomPkg.roomRoutePath || `#/room/${roomId}`;

                return (
                  <button
                    key={roomId}
                    type="button"
                    onClick={() => {
                      if (typeof window !== 'undefined') {
                        window.history.replaceState(null, '', routeHref);
                      }
                      onSelectCategory(roomId);
                      setIsRoomDrawerOpen(false);
                    }}
                    className={`p-2.5 rounded-xl border text-right transition-all flex flex-col justify-between gap-1.5 cursor-pointer ${
                      isActive
                        ? 'border-cyan-400 bg-cyan-500/20 shadow-[0_0_20px_rgba(56,189,248,0.25)]'
                        : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.08] hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-1 w-full">
                      <span className="text-[11px] font-bold text-white line-clamp-1">
                        {roomPkg.shortTitleFa || roomPkg.titleFa}
                      </span>
                      {isActive ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      ) : (
                        <span
                          className="w-2 h-2 rounded-full shrink-0 mt-1"
                          style={{
                            backgroundColor: isCached ? '#10b981' : roomHex,
                          }}
                        />
                      )}
                    </div>

                    <p className="text-[9px] text-slate-300 line-clamp-1 leading-snug">
                      {(roomPkg.toolsSummaryFa || []).slice(0, 2).join(' ، ')}
                    </p>

                    <div className="flex items-center justify-between text-[8px] font-mono text-slate-400 pt-1 border-t border-white/5">
                      <span>{roomPkg.packageSizeMb ? `${roomPkg.packageSizeMb}MB` : 'Free'}</span>
                      <span style={{ color: roomHex }}>{isActive ? 'اتاق فعال' : 'ورود'}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 5. SUBTLE ACTIVE ROOM TOOLS TICKER (On Desktop only to keep mobile pristine) */}
        <div
          dir="rtl"
          className="pointer-events-auto hidden md:flex items-center justify-between gap-2 px-3 py-1 rounded-xl border border-white/10 text-[10px] backdrop-blur-md"
          style={{
            background: 'rgba(5, 10, 20, 0.72)',
          }}
        >
          <div className="flex items-center gap-2 truncate">
            <span className="font-bold shrink-0" style={{ color: accentCss }}>
              {pkg.titleFa}
            </span>
            <span className="text-slate-500">·</span>
            <span className="text-slate-300 truncate flex items-center gap-1">
              <Wrench className="w-3 h-3 text-cyan-400 shrink-0" />
              ابزارهای فعال در اتاق: {(pkg.toolsSummaryFa || []).join(' ، ')}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {onFocusRoomTools && (
              <button
                type="button"
                onClick={onFocusRoomTools}
                className="px-2 py-0.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/35 border border-cyan-400/40 text-cyan-200 font-semibold transition-colors cursor-pointer"
              >
                زوم روی ابزارها
              </button>
            )}
          </div>
        </div>
      </header>

      {/* 3D HOLOGRAPHIC ENVIRONMENT TRANSITION OVERLAY */}
      {isConstructingHologram && (
        <div
          dir="rtl"
          className="fixed inset-x-0 top-24 z-40 flex justify-center pointer-events-none px-4 animate-fadeIn"
        >
          <div
            className="w-full max-w-md p-3.5 rounded-2xl border border-cyan-400/50 shadow-[0_0_50px_rgba(0,240,255,0.28)] backdrop-blur-xl"
            style={{
              background:
                'linear-gradient(145deg, rgba(6, 18, 36, 0.92) 0%, rgba(4, 10, 22, 0.96) 100%)',
            }}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 animate-spin" />
                بارگذاری محیط سه‌بعدی: {pkg.shortTitleFa || pkg.titleFa}
              </span>
              <span className="text-xs font-mono font-bold text-white">
                {Math.round(hologramProgress)}%
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-slate-900 overflow-hidden border border-cyan-400/30">
              <div
                className="h-full bg-gradient-to-l from-cyan-400 via-sky-400 to-blue-500 transition-all duration-150"
                style={{ width: `${hologramProgress}%` }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};
export default TopNavigationHud;
