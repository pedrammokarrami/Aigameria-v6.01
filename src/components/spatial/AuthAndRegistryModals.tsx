import React, { useState } from 'react';
import {
  X,
  LogIn,
  LogOut,
  Plus,
  Trash2,
  Eye,
  EyeOff,
  RotateCcw,
  ShieldCheck,
  Sliders,
} from 'lucide-react';
import {
  AuthSession,
  ModuleShape,
  PackedModulePlacement,
  SpatialModuleDefinition,
} from '../../types/spatial';
import { createCustomModuleDefinition } from '../../engine/moduleRegistry';

interface AuthModalProps {
  isOpen: boolean;
  auth: AuthSession;
  onClose: () => void;
  onSignIn: (displayName: string, email: string) => void;
  onSignOut: () => void;
}

export const AuthSessionModal: React.FC<AuthModalProps> = ({
  isOpen,
  auth,
  onClose,
  onSignIn,
  onSignOut,
}) => {
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = displayName.trim();
    const cleanEmail = email.trim();
    if (cleanName.length < 2) {
      setError('لطفاً نام نمایشی معتبر (حداقل ۲ کاراکتر) وارد کنید.');
      return;
    }
    if (!cleanEmail.includes('@') || cleanEmail.length < 5) {
      setError('لطفاً یک نشانی ایمیل معتبر وارد کنید.');
      return;
    }
    setError('');
    onSignIn(cleanName, cleanEmail);
    setDisplayName('');
    setEmail('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
      <div
        dir="rtl"
        role="dialog"
        aria-modal="true"
        data-testid="auth-session-modal"
        className="liquid-glass-surface w-full max-w-md rounded-[26px] p-6 text-right space-y-5"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-sky-300" />
            <h2 className="text-base font-bold text-white">
              {auth.status === 'authenticated'
                ? 'وضعیت حساب کاربری فعال'
                : 'ورود به حساب کاربری AIGAMERIA'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="min-w-[40px] min-h-[40px] rounded-xl hover:bg-white/10 text-slate-300 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {auth.status === 'authenticated' ? (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-white/6 border border-white/12 space-y-1">
              <div className="text-sm font-bold text-white">{auth.user.displayName}</div>
              <div className="text-xs text-slate-300 font-mono-tabular">{auth.user.email}</div>
              <div className="text-[11px] text-emerald-300 pt-1">
                مجوزهای فعال: Social · Arena · Treasury · Cloud Sync
              </div>
            </div>
            <button
              type="button"
              data-testid="signout-button"
              onClick={() => {
                onSignOut();
                onClose();
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/40 text-rose-100 text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              خروج و بازگشت به حالت مهمان (Guest)
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <p className="text-xs text-slate-300 leading-relaxed">
              در حالت مهمان تنها بخش‌های عمومی فعال هستند. با ورود به حساب، ماژول‌های Social، Arena، خزانه مالی و پروفایل ابری بازگشایی و در چیدمان تطبیقی بازچینی می‌شوند.
            </p>

            <div>
              <label htmlFor="auth-name-input" className="block text-xs text-slate-200 mb-1">
                نام نمایشی
              </label>
              <input
                id="auth-name-input"
                data-testid="auth-name-input"
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="مثلاً: علی رضایی"
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/45 border border-white/15 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-sky-400"
              />
            </div>

            <div>
              <label htmlFor="auth-email-input" className="block text-xs text-slate-200 mb-1">
                ایمیل
              </label>
              <input
                id="auth-email-input"
                data-testid="auth-email-input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/45 border border-white/15 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-sky-400"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs text-rose-300">
                {error}
              </p>
            )}

            <button
              type="submit"
              data-testid="auth-submit-button"
              className="w-full py-2.5 px-4 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <LogIn className="w-4 h-4" />
              ورود و فعال‌سازی ماژول‌ها
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

interface ModuleRegistryModalProps {
  isOpen: boolean;
  modules: SpatialModuleDefinition[];
  placements: PackedModulePlacement[];
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
  onRegisterModule: (mod: SpatialModuleDefinition) => void;
  onUnregisterModule: (id: string) => void;
  onToggleModuleHidden: (id: string) => void;
  onResetUsage: () => void;
  onClose: () => void;
}

export const ModuleRegistryModal: React.FC<ModuleRegistryModalProps> = ({
  isOpen,
  modules,
  placements,
  reducedMotion,
  onToggleReducedMotion,
  onRegisterModule,
  onUnregisterModule,
  onToggleModuleHidden,
  onResetUsage,
  onClose,
}) => {
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [shape, setShape] = useState<ModuleShape>('portrait');
  const [priority, setPriority] = useState(84);
  const [requiresAuth, setRequiresAuth] = useState(false);
  const [destTarget, setDestTarget] = useState('games');
  const [formError, setFormError] = useState('');

  if (!isOpen) return null;

  const placementMap = new Map(placements.map((p) => [p.module.id, p]));

  const handleAddModule = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 2) {
      setFormError('عنوان ماژول باید حداقل ۲ کاراکتر باشد.');
      return;
    }
    setFormError('');
    const created = createCustomModuleDefinition({
      title,
      subtitle,
      shape,
      priority,
      requiresAuth,
      destinationTarget: destTarget,
      destinationType: destTarget.startsWith('#/') ? 'route' : 'view',
    });
    onRegisterModule(created);
    setTitle('');
    setSubtitle('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md overflow-y-auto">
      <div
        dir="rtl"
        role="dialog"
        aria-modal="true"
        data-testid="module-registry-modal"
        className="liquid-glass-surface w-full max-w-3xl max-h-[90dvh] overflow-y-auto rounded-[28px] p-5 sm:p-6 text-right space-y-5 my-auto"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-2.5">
            <Sliders className="w-5 h-5 text-sky-300" />
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white">
                مدیریت و ثبت ماژول‌های موتور فضایی
              </h2>
              <p className="text-xs text-slate-300/80">
                ثبت ماژول جدید با شکل دلخواه، کنترل نمایش و تنظیمات حرکت
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="بستن مدیریت ماژول‌ها"
            className="min-w-[44px] min-h-[44px] rounded-xl hover:bg-white/10 text-slate-300 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Register New App Module Form */}
        <form
          onSubmit={handleAddModule}
          className="p-4 rounded-2xl bg-white/5 border border-white/12 space-y-3"
        >
          <div className="text-xs font-bold text-white">ثبت اپلیکیشن یا ماژول جدید در صفحه اصلی</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="custom-mod-title" className="block text-[11px] text-slate-300 mb-1">
                عنوان ماژول
              </label>
              <input
                id="custom-mod-title"
                data-testid="custom-module-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="مثلاً: Retro Lab · کنسول کلاسیک"
                className="w-full px-3 py-2 rounded-xl bg-black/45 border border-white/15 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-sky-400"
              />
            </div>

            <div>
              <label htmlFor="custom-mod-shape" className="block text-[11px] text-slate-300 mb-1">
                شکل هندسی اولیه
              </label>
              <select
                id="custom-mod-shape"
                data-testid="custom-module-shape"
                value={shape}
                onChange={(e) => setShape(e.target.value as ModuleShape)}
                className="w-full px-3 py-2 rounded-xl bg-black/55 border border-white/15 text-xs text-white focus:outline-none focus:border-sky-400"
              >
                <option value="square">مربع (Square)</option>
                <option value="landscape">مستطیل افقی (Landscape)</option>
                <option value="portrait">مستطیل عمودی (Portrait)</option>
                <option value="wide">ماژول عریض (Wide)</option>
                <option value="tall">ماژول بلند (Tall)</option>
              </select>
            </div>

            <div>
              <label htmlFor="custom-mod-subtitle" className="block text-[11px] text-slate-300 mb-1">
                توضیح کوتاه
              </label>
              <input
                id="custom-mod-subtitle"
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="توضیح قابلیت این ماژول"
                className="w-full px-3 py-2 rounded-xl bg-black/45 border border-white/15 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-sky-400"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label htmlFor="custom-mod-dest" className="block text-[11px] text-slate-300 mb-1">
                  مقصد
                </label>
                <select
                  id="custom-mod-dest"
                  value={destTarget}
                  onChange={(e) => setDestTarget(e.target.value)}
                  className="w-full px-2.5 py-2 rounded-xl bg-black/55 border border-white/15 text-xs text-white focus:outline-none focus:border-sky-400"
                >
                  <option value="games">آرکید بازی‌ها</option>
                  <option value="#/room/software">استودیو ۳بعدی</option>
                  <option value="#/room/robotics">اتاق رباتیک</option>
                  <option value="arena">میدان رقابت</option>
                </select>
              </div>
              <div>
                <label htmlFor="custom-mod-prio" className="block text-[11px] text-slate-300 mb-1">
                  اولویت (۱۰–۱۰۰)
                </label>
                <input
                  id="custom-mod-prio"
                  type="number"
                  min={10}
                  max={100}
                  value={priority}
                  onChange={(e) => setPriority(Number(e.target.value) || 50)}
                  className="w-full px-2.5 py-2 rounded-xl bg-black/45 border border-white/15 text-xs text-white font-mono-tabular focus:outline-none focus:border-sky-400"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <label className="inline-flex items-center gap-2 text-xs text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={requiresAuth}
                onChange={(e) => setRequiresAuth(e.target.checked)}
                className="rounded border-white/25 bg-black/40"
              />
              نیازمند ورود به حساب کاربری
            </label>

            <button
              type="submit"
              data-testid="add-custom-module-button"
              className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-xs flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              افزودن به چیدمان تتریس
            </button>
          </div>
          {formError && <p className="text-xs text-rose-300">{formError}</p>}
        </form>

        {/* Active Registered Modules List */}
        <div className="space-y-2 max-h-60 overflow-y-auto">
          {modules.map((mod) => {
            const placed = placementMap.get(mod.id);
            return (
              <div
                key={mod.id}
                className="p-3 rounded-2xl bg-white/4 border border-white/10 flex flex-wrap items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-semibold text-white truncate">
                    {mod.title}
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono-tabular">
                    شکل: {placed?.effectiveShape || mod.shape} · اولویت:{' '}
                    {placed ? placed.effectivePriority : mod.priority} · اجرا: {mod.usage.launchCount}
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    data-testid={`toggle-hide-${mod.id}`}
                    onClick={() => onToggleModuleHidden(mod.id)}
                    aria-label={mod.hiddenByUser ? `نمایش ${mod.title}` : `مخفی کردن ${mod.title}`}
                    className="min-h-[38px] px-2.5 py-1.5 rounded-xl bg-white/6 hover:bg-white/12 text-xs text-slate-200 flex items-center gap-1 cursor-pointer"
                  >
                    {mod.hiddenByUser ? (
                      <>
                        <Eye className="w-3.5 h-3.5 text-sky-300" />
                        نمایش
                      </>
                    ) : (
                      <>
                        <EyeOff className="w-3.5 h-3.5 text-slate-300" />
                        مخفی
                      </>
                    )}
                  </button>

                  {mod.isCustom && (
                    <button
                      type="button"
                      data-testid={`remove-custom-${mod.id}`}
                      onClick={() => onUnregisterModule(mod.id)}
                      aria-label={`حذف ${mod.title}`}
                      className="min-h-[38px] px-2.5 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-xs text-rose-200 flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      حذف
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Accessibility & Usage Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3">
          <button
            type="button"
            data-testid="toggle-reduced-motion"
            onClick={onToggleReducedMotion}
            className={`px-3.5 py-2 rounded-xl border text-xs font-medium cursor-pointer transition-colors ${
              reducedMotion
                ? 'bg-sky-500/25 border-sky-400/50 text-sky-100'
                : 'bg-white/5 border-white/15 text-slate-300 hover:text-white'
            }`}
          >
            {reducedMotion ? 'کاهش حرکت فعال است' : 'فعال‌سازی کاهش حرکت (Reduced Motion)'}
          </button>

          <button
            type="button"
            data-testid="reset-usage-button"
            onClick={onResetUsage}
            className="px-3.5 py-2 rounded-xl bg-white/6 hover:bg-white/12 border border-white/12 text-xs text-slate-200 flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            بازنشانی سابقه استفاده
          </button>
        </div>
      </div>
    </div>
  );
};
