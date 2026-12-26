import React, { useState } from 'react';
import {
  X,
  CheckCircle2,
  DownloadCloud,
  Sparkles,
  RotateCcw,
  Layers,
  HardDrive,
  Cpu,
  Boxes,
  ExternalLink,
  ShieldCheck,
  Bot,
} from 'lucide-react';
import type { StartupCategoryId } from '../types/petros';
import {
  STARTUP_CATEGORY_LIST,
  STARTUP_ENVIRONMENT_PACKAGES,
} from '../utils/environmentCatalog';

interface StartupCategoryModalProps {
  isOpen: boolean;
  activeStartupCategory: StartupCategoryId;
  cachedIds: StartupCategoryId[];
  onSelectCategory: (categoryId: StartupCategoryId) => void;
  onClearCache: () => void;
  onClose: () => void;
}

export const StartupCategoryModal: React.FC<StartupCategoryModalProps> = ({
  isOpen,
  activeStartupCategory,
  cachedIds,
  onSelectCategory,
  onClearCache,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'rooms' | 'free_ai_ecosystem'>('rooms');
  const [selectedFilterCategory, setSelectedFilterCategory] = useState<StartupCategoryId | 'all'>('all');

  if (!isOpen) return null;

  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-5 bg-black/75 backdrop-blur-md animate-fadeIn"
    >
      <div
        className="w-full max-w-6xl max-h-[90vh] flex flex-col rounded-3xl border border-cyan-400/25 shadow-[0_32px_90px_rgba(0,0,0,0.85)] overflow-hidden"
        style={{
          background:
            'linear-gradient(160deg, rgba(8, 16, 34, 0.94) 0%, rgba(4, 9, 20, 0.97) 100%)',
          backdropFilter: 'blur(28px)',
        }}
      >
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-cyan-400" />
              <h2 className="text-base sm:text-xl font-bold text-white">
                اکوسیستم سه‌بعدی و ابزارهای رایگان پتروس (PETROS Free-First)
              </h2>
            </div>
            <p className="text-[11px] sm:text-xs text-slate-300 mt-1 max-w-3xl leading-relaxed">
              سیستم مستقل پتروس با بهره‌گیری از ابزارهای هوش مصنوعی رایگان، مدل‌های متن‌باز کلاینت‌سایدی و دارایی‌های سه‌بعدی CC0/MIT، کلیه نیازهای استارتاپ شما را با هزینه صفر مدیریت می‌کند.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClearCache}
              title="پاک‌سازی حافظه کش جهت مشاهده مجدد ساخت هولوگرافیک سه‌بعدی"
              className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-cyan-400" />
              <span>بازنشانی کش ({cachedIds.length}/12)</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-white/5 hover:bg-rose-500/20 border border-white/10 text-slate-300 hover:text-rose-200 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="px-4 sm:px-6 pt-3 pb-2 border-b border-white/10 bg-black/20 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('rooms')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'rooms'
                  ? 'bg-cyan-500/25 border border-cyan-400/60 text-cyan-200 shadow-sm'
                  : 'bg-white/5 border border-white/10 text-slate-300 hover:text-white'
              }`}
            >
              <Boxes className="w-3.5 h-3.5" />
              <span>۱۲ اتاق و ابزارهای سه‌بعدی (3D Worlds)</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('free_ai_ecosystem')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'free_ai_ecosystem'
                  ? 'bg-emerald-500/25 border border-emerald-400/60 text-emerald-200 shadow-sm'
                  : 'bg-white/5 border border-white/10 text-slate-300 hover:text-white'
              }`}
            >
              <Cpu className="w-3.5 h-3.5 text-emerald-400" />
              <span>تجهیزات و هوش مصنوعی رایگان ایجنت‌ها (Free Tools & APIs)</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>مجوزهای رسمی CC0 / MIT / Public Domain و لایه رایگان</span>
          </div>
        </div>

        {/* TAB 1: 12 ROOMS & 3D WORLDS */}
        {activeTab === 'rooms' && (
          <div className="p-4 sm:p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
            {STARTUP_CATEGORY_LIST.map((id) => {
              const pkg = STARTUP_ENVIRONMENT_PACKAGES[id];
              const isCached = cachedIds.includes(id);
              const isSelected = activeStartupCategory === id;

              return (
                <div
                  key={id}
                  onClick={() => {
                    onSelectCategory(id);
                    onClose();
                  }}
                  className={`group cursor-pointer rounded-2xl p-4 border transition-all duration-200 flex flex-col justify-between ${
                    isSelected
                      ? 'bg-cyan-500/15 border-cyan-400/60 shadow-[0_0_30px_rgba(0,240,255,0.18)]'
                      : 'bg-white/[0.03] hover:bg-white/[0.07] border-white/10 hover:border-cyan-400/35'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-black/40 border border-white/10 text-cyan-300 truncate max-w-[180px]">
                        {pkg.titleEn}
                      </span>
                      {isCached ? (
                        <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 shrink-0">
                          <HardDrive className="w-3 h-3" />
                          کش شده
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-md bg-amber-500/15 border border-amber-400/30 text-amber-300 shrink-0">
                          <DownloadCloud className="w-3 h-3" />
                          دانلود هولوگرافیک ({pkg.packageSizeMb}MB)
                        </span>
                      )}
                    </div>

                    <h3 className="text-white font-bold text-sm sm:text-base group-hover:text-cyan-200 transition-colors">
                      {pkg.titleFa}
                    </h3>
                    <p className="text-[11px] font-mono text-cyan-300/90 mt-0.5">
                      لینک مستقیم: {pkg.roomRoutePath || `#/room/${id}`}
                    </p>
                    <p className="text-xs text-slate-300 mt-1.5 leading-relaxed line-clamp-2">
                      {pkg.descriptionFa}
                    </p>

                    {/* 3D Tools Preview */}
                    {pkg.toolsSummaryFa && pkg.toolsSummaryFa.length > 0 && (
                      <div className="mt-2.5 pt-2.5 border-t border-white/10">
                        <p className="text-[11px] text-amber-300 font-semibold mb-1">
                          ابزارها و تجهیزات سه‌بعدی این اتاق:
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {pkg.toolsSummaryFa.map((tool, tIdx) => (
                            <span
                              key={tIdx}
                              className="text-[10px] px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-slate-200"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Free AI Engine & APIs */}
                    {pkg.freeToolsFa && pkg.freeToolsFa.length > 0 && (
                      <div className="mt-2 pt-2 border-t border-white/5">
                        <p className="text-[10px] text-emerald-300 font-semibold mb-1 flex items-center gap-1">
                          <Cpu className="w-3 h-3" />
                          موتورهای AI و ابزارهای رایگان متصل:
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {pkg.freeToolsFa.map((tool, fIdx) => (
                            <span
                              key={fIdx}
                              className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-950/40 border border-emerald-500/25 text-emerald-200"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Specialist Roles Preview */}
                    <div className="mt-2.5 pt-2 border-t border-white/10 space-y-1">
                      <p className="text-[10px] text-slate-400 font-medium">
                        تیم متخصصین مستقر (۴ ایجنت انسان‌نما):
                      </p>
                      <div className="grid grid-cols-2 gap-1 text-[10px] text-slate-200">
                        <span className="truncate">• {pkg.agents.laya.roleTitleFa}</span>
                        <span className="truncate">• {pkg.agents.petros.roleTitleFa}</span>
                        <span className="truncate">• {pkg.agents.aria.roleTitleFa}</span>
                        <span className="truncate">• {pkg.agents.kian.roleTitleFa}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3.5 pt-2 border-t border-white/5 flex items-center justify-between">
                    <span className="text-[10px] text-slate-400">
                      {isSelected ? 'اتاق سه‌بعدی فعلی' : 'کلیک جهت ورود به این اتاق'}
                    </span>
                    <span
                      className={`text-xs font-semibold flex items-center gap-1 ${
                        isSelected ? 'text-cyan-300' : 'text-slate-300 group-hover:text-cyan-300'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          فعال
                        </>
                      ) : isCached ? (
                        <>
                          <Sparkles className="w-3.5 h-3.5" />
                          ورود فوری
                        </>
                      ) : (
                        <>
                          <DownloadCloud className="w-3.5 h-3.5" />
                          دانلود و ساخت
                        </>
                      )}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 2: FREE AI ECOSYSTEM, APIS & 3D ASSETS CATALOG */}
        {activeTab === 'free_ai_ecosystem' && (
          <div className="p-4 sm:p-6 overflow-y-auto space-y-4">
            {/* Filter by Room */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              <button
                type="button"
                onClick={() => setSelectedFilterCategory('all')}
                className={`px-3 py-1 rounded-xl text-xs font-medium transition-all shrink-0 cursor-pointer ${
                  selectedFilterCategory === 'all'
                    ? 'bg-cyan-500/25 border border-cyan-400/50 text-cyan-200'
                    : 'bg-white/5 border border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                همه اتاق‌ها (۱۳ اتاق)
              </button>
              {STARTUP_CATEGORY_LIST.map((cId) => {
                const p = STARTUP_ENVIRONMENT_PACKAGES[cId];
                return (
                  <button
                    key={cId}
                    type="button"
                    onClick={() => setSelectedFilterCategory(cId)}
                    className={`px-2.5 py-1 rounded-xl text-xs font-medium transition-all shrink-0 cursor-pointer ${
                      selectedFilterCategory === cId
                        ? 'bg-cyan-500/25 border border-cyan-400/50 text-cyan-200'
                        : 'bg-white/5 border border-white/10 text-slate-400 hover:text-white'
                    }`}
                  >
                    {p.shortTitleFa || p.titleFa.split(' ')[0]}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {STARTUP_CATEGORY_LIST.filter(
                (cId) => selectedFilterCategory === 'all' || selectedFilterCategory === cId
              ).map((catId) => {
                const pkg = STARTUP_ENVIRONMENT_PACKAGES[catId];
                return (
                  <div
                    key={catId}
                    className="rounded-2xl p-4 bg-white/[0.03] border border-white/10 flex flex-col justify-between space-y-3"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2">
                        <div className="flex items-center gap-2">
                          <Bot className="w-4 h-4 text-cyan-400" />
                          <h4 className="text-sm font-bold text-white">{pkg.titleFa}</h4>
                        </div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950/40 border border-cyan-500/30 text-cyan-300">
                          {pkg.titleEn}
                        </span>
                      </div>

                      {/* Free AI APIs and Engine */}
                      <div className="mt-3 space-y-1.5">
                        <p className="text-xs text-emerald-300 font-semibold flex items-center gap-1.5">
                          <Cpu className="w-3.5 h-3.5" />
                          ابزارها، مدل‌ها و وب‌سرویس‌های رایگان (Free-First):
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {pkg.freeToolsFa?.map((tool, i) => (
                            <span
                              key={i}
                              className="text-[11px] px-2 py-0.5 rounded-lg bg-emerald-950/35 border border-emerald-500/30 text-emerald-200"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Open Source Models */}
                      {pkg.openSourceModelsFa && pkg.openSourceModelsFa.length > 0 && (
                        <div className="mt-2.5 space-y-1">
                          <p className="text-[11px] text-sky-300 font-semibold">
                            مدل‌های هوش مصنوعی سبک و کلاینت‌ساید (On-Device WebGPU / WebLLM):
                          </p>
                          <div className="flex flex-wrap gap-1">
                            {pkg.openSourceModelsFa.map((m, mi) => (
                              <span
                                key={mi}
                                className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/40 border border-white/10 text-sky-200"
                              >
                                {m}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* 3D Assets Sourcing Info */}
                      {pkg.freeSourcesFa && pkg.freeSourcesFa.length > 0 && (
                        <div className="mt-3 pt-2.5 border-t border-white/5 space-y-1.5">
                          <p className="text-[11px] text-amber-300 font-semibold flex items-center gap-1.5">
                            <Boxes className="w-3.5 h-3.5" />
                            منابع و لایسنس مدل‌های سه‌بعدی (3D Asset Sourcing):
                          </p>
                          <div className="space-y-1">
                            {pkg.freeSourcesFa.map((src, sIdx) => (
                              <div
                                key={sIdx}
                                className="flex items-center justify-between text-[11px] bg-black/30 px-2.5 py-1 rounded-lg border border-white/5"
                              >
                                <span className="text-slate-200 font-medium">{src.name}</span>
                                <div className="flex items-center gap-2">
                                  <span className="text-[10px] font-mono text-cyan-300">
                                    {src.source}
                                  </span>
                                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/15 text-amber-300 border border-amber-500/25">
                                    {src.license}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                      <span className="text-[10px] text-slate-400">
                        مسیریاب: <code className="text-cyan-300">{pkg.roomRoutePath}</code>
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectCategory(catId);
                          onClose();
                        }}
                        className="text-xs text-cyan-300 hover:text-cyan-100 font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <span>ورود به این اتاق</span>
                        <ExternalLink className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default StartupCategoryModal;
