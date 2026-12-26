import React, { useState } from 'react';
import { X, Coins, Cpu, Zap, CheckCircle2 } from 'lucide-react';
import { TokenMetrics } from '../types/petros';

interface TokenManagerModalProps {
  isOpen: boolean;
  metrics: TokenMetrics;
  onClose: () => void;
  onOptimizeCache: () => void;
  onUpdateBudget: (newBudget: number) => void;
}

export const TokenManagerModal: React.FC<TokenManagerModalProps> = ({
  isOpen,
  metrics,
  onClose,
  onOptimizeCache,
  onUpdateBudget,
}) => {
  const [optimizedNotice, setOptimizedNotice] = useState(false);

  if (!isOpen) return null;

  const usagePercent = Math.min(
    100,
    Math.round((metrics.sessionTokensUsed / metrics.tokenBudget) * 100)
  );

  const handleOptimize = () => {
    onOptimizeCache();
    setOptimizedNotice(true);
    setTimeout(() => setOptimizedNotice(false), 2500);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="مدیریت توکن و منابع پردازشی استودیو"
      data-testid="token-manager-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 animate-fadeIn"
    >
      <div className="w-full max-w-lg rounded-[28px] border border-white/15 bg-[#0A0E17] text-slate-100 p-6 shadow-[0_32px_90px_rgba(0,0,0,0.85)] space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <Coins className="w-5 h-5 text-amber-400" />
            <h2 className="text-base sm:text-lg font-bold text-white">
              مدیریت توکن و ایجنت‌های پتروس
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن پنجره مدیریت توکن"
            data-testid="close-token-modal"
            className="p-2 rounded-xl bg-white/5 hover:bg-white/15 text-slate-300 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Token Usage Summary */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs sm:text-sm">
            <span className="text-slate-400">مصرف توکن نشست فعلی</span>
            <span className="font-mono-tabular font-bold text-sky-400">
              {metrics.sessionTokensUsed.toLocaleString('fa-IR')} /{' '}
              {metrics.tokenBudget.toLocaleString('fa-IR')} ({usagePercent}٪)
            </span>
          </div>

          <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 transition-all duration-300"
              style={{ width: `${Math.max(4, usagePercent)}%` }}
            />
          </div>

          <div className="grid grid-cols-3 gap-3 pt-2">
            <div className="p-3 rounded-2xl bg-white/5 border border-white/8">
              <div className="text-[11px] text-slate-400">نرخ کش هوشمند</div>
              <div className="text-sm sm:text-base font-bold font-mono-tabular text-emerald-400 mt-1">
                {metrics.cacheHitRatio}٪
              </div>
            </div>
            <div className="p-3 rounded-2xl bg-white/5 border border-white/8">
              <div className="text-[11px] text-slate-400">پروژه‌های ساخته‌شده</div>
              <div className="text-sm sm:text-base font-bold font-mono-tabular text-white mt-1">
                {metrics.buildsCompleted} پروژه
              </div>
            </div>
            <div className="p-3 rounded-2xl bg-white/5 border border-white/8">
              <div className="text-[11px] text-slate-400">هسته فعال</div>
              <div className="text-xs font-semibold text-amber-300 mt-1.5 truncate">
                {metrics.activeModel}
              </div>
            </div>
          </div>
        </div>

        {/* Per-Agent Breakdown (The 4 Xbot Humanoids around the Glass Table) */}
        <div className="space-y-2.5">
          <h3 className="text-xs font-semibold text-slate-400">
            توزیع مصرف توکن بین ۴ ایجنت حاضر در استودیو
          </h3>
          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="p-3 rounded-xl bg-white/4 border border-white/8 flex items-center justify-between">
              <span>لایا (معمار ارشد)</span>
              <span className="font-mono-tabular text-sky-300">
                {metrics.agentDistribution.layaArchitect.toLocaleString('fa-IR')}
              </span>
            </div>
            <div className="p-3 rounded-xl bg-white/4 border border-white/8 flex items-center justify-between">
              <span>پتروس (مهندس هسته)</span>
              <span className="font-mono-tabular text-blue-300">
                {metrics.agentDistribution.petrosCore.toLocaleString('fa-IR')}
              </span>
            </div>
            <div className="p-3 rounded-xl bg-white/4 border border-white/8 flex items-center justify-between">
              <span>آریا (طراح رابط فضایی)</span>
              <span className="font-mono-tabular text-amber-300">
                {metrics.agentDistribution.ariaDesign.toLocaleString('fa-IR')}
              </span>
            </div>
            <div className="p-3 rounded-xl bg-white/4 border border-white/8 flex items-center justify-between">
              <span>کیان (استراتژیست محصول)</span>
              <span className="font-mono-tabular text-emerald-300">
                {metrics.agentDistribution.kianSystems.toLocaleString('fa-IR')}
              </span>
            </div>
          </div>
        </div>

        {/* Budget Cap Selector */}
        <div className="space-y-2">
          <span className="text-xs text-slate-400">سقف بودجه توکن نشست:</span>
          <div className="flex items-center gap-2">
            {[50000, 100000, 250000].map((budgetOpt) => (
              <button
                key={budgetOpt}
                type="button"
                onClick={() => onUpdateBudget(budgetOpt)}
                className={`flex-1 py-2 rounded-xl text-xs font-mono-tabular font-semibold border transition-colors cursor-pointer ${
                  metrics.tokenBudget === budgetOpt
                    ? 'bg-sky-500/20 border-sky-400 text-sky-300'
                    : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                {budgetOpt.toLocaleString('fa-IR')}
              </button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/10">
          <button
            type="button"
            onClick={handleOptimize}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/30 text-amber-300 text-xs font-semibold transition-colors cursor-pointer"
          >
            {optimizedNotice ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>حافظه کش توکن بهینه‌سازی شد</span>
              </>
            ) : (
              <>
                <Zap className="w-4 h-4" />
                <span>فشرده‌سازی و بهینه‌سازی مصرف توکن</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            تایید و بازگشت
          </button>
        </div>
      </div>
    </div>
  );
};
