import React, { useEffect, useState } from 'react';
import {
  X,
  Gamepad2,
  Users,
  Trophy,
  Cloud,
  Play,
  RotateCcw,
  CheckCircle2,
  Send,
  Sparkles,
  ExternalLink,
  Search,
  ArrowRight,
} from 'lucide-react';
import {
  AuthSession,
  PackedModulePlacement,
  SpatialModuleDefinition,
} from '../../types/spatial';
import {
  STARTUP_CATEGORY_LIST,
  STARTUP_ENVIRONMENT_PACKAGES,
} from '../../utils/environmentCatalog';

interface ActiveViewModalProps {
  activeView: string | null;
  auth: AuthSession;
  modules: SpatialModuleDefinition[];
  placements: PackedModulePlacement[];
  initialSearchQuery?: string;
  onClose: () => void;
  onEnter3DRoom: (roomPath: string) => void;
  onOpenAuthModal: () => void;
}

const CONSOLE_UI_PRESETS = [
  { id: 'ps5', name: 'PlayStation 5 Shell', era: '9th Gen · Spatial Cards', accent: '#60a5fa' },
  { id: 'switch', name: 'Horizon Carousel', era: 'Handheld · Touch Grid', accent: '#38bdf8' },
  { id: 'wii', name: 'Wii Channel Matrix', era: '7th Gen · Gloss Tiles', accent: '#94a3b8' },
  { id: 'ps2', name: 'PS2 OSDSYS Towers', era: '6th Gen · Monolith Clock', accent: '#818cf8' },
];

const ARENA_MATCHES = [
  { id: 'm1', title: 'لیگ سرعت فضایی', mode: 'تک‌نفره', players: 128, prize: '۱,۲۰۰ امتیاز', tier: 'طلایی' },
  { id: 'm2', title: 'چالش معماری تیمی', mode: 'تیمی', players: 64, prize: '۲,۵۰۰ امتیاز', tier: 'پلاتینیوم' },
  { id: 'm3', title: 'رکورد واکنش نوری', mode: 'تک‌نفره', players: 312, prize: '۶۵۰ امتیاز', tier: 'نقره‌ای' },
];

const SQUAD_FEED_STORAGE = 'aigameria_squad_posts_v1';
const GAME_BEST_SCORE_STORAGE = 'aigameria_reflex_best_v1';

export const SpatialModuleViews: React.FC<ActiveViewModalProps> = ({
  activeView,
  auth,
  modules,
  placements,
  initialSearchQuery = '',
  onClose,
  onEnter3DRoom,
  onOpenAuthModal,
}) => {
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  useEffect(() => {
    setSearchQuery(initialSearchQuery);
  }, [initialSearchQuery, activeView]);

  // Games Reflex Mini-Experience State
  const [selectedConsole, setSelectedConsole] = useState(CONSOLE_UI_PRESETS[0].id);
  const [targetTile, setTargetTile] = useState<number>(4);
  const [reflexScore, setReflexScore] = useState<number>(0);
  const [bestScore, setBestScore] = useState<number>(() => {
    if (typeof window === 'undefined') return 0;
    return Number(window.localStorage.getItem(GAME_BEST_SCORE_STORAGE) || '0');
  });

  // Social Feed State
  const [squadStatus, setSquadStatus] = useState<'آماده بازی' | 'در حال ساخت' | 'مرور'>('آماده بازی');
  const [postDraft, setPostDraft] = useState('');
  const [squadPosts, setSquadPosts] = useState<Array<{ id: string; author: string; text: string; time: string }>>(() => {
    if (typeof window !== 'undefined') {
      try {
        const raw = window.localStorage.getItem(SQUAD_FEED_STORAGE);
        if (raw) return JSON.parse(raw);
      } catch {
        // fallback below
      }
    }
    return [
      { id: 'p1', author: 'کیان', text: 'تورنمنت امشب روی نقشه ابسیدین باز شد.', time: '۱۲ دقیقه پیش' },
      { id: 'p2', author: 'آریا', text: 'چیدمان ماژول بازی‌ها در حالت افقی فوق‌العاده نرم کار می‌کند.', time: '۳۵ دقیقه پیش' },
    ];
  });

  // Arena Filter & Registration State
  const [arenaFilter, setArenaFilter] = useState<'همه' | 'تک‌نفره' | 'تیمی'>('همه');
  const [joinedArenaIds, setJoinedArenaIds] = useState<string[]>([]);

  if (!activeView) return null;

  const isAuthRequiredView =
    activeView === 'social' || activeView === 'arena' || activeView === 'cloud-sync';
  if (isAuthRequiredView && auth.status !== 'authenticated') {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
        <div
          dir="rtl"
          role="dialog"
          aria-modal="true"
          className="liquid-glass-surface w-full max-w-md rounded-3xl p-6 text-right space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white">نیازمند ورود به حساب</h3>
            <button
              type="button"
              onClick={onClose}
              aria-label="بستن"
              className="p-2 rounded-xl hover:bg-white/10 text-slate-300 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            دسترسی به این ماژول در وضعیت مهمان قفل است. برای فعال‌سازی واقعی آن وارد حساب خود شوید.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenAuthModal();
              }}
              className="flex-1 py-2.5 px-4 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm transition-colors cursor-pointer"
            >
              ورود به حساب
            </button>
            <button
              type="button"
              onClick={onClose}
              className="py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/15 text-slate-200 text-sm transition-colors cursor-pointer"
            >
              انصراف
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleHitReflexTile = (idx: number) => {
    if (idx === targetTile) {
      const nextScore = reflexScore + 10;
      setReflexScore(nextScore);
      if (nextScore > bestScore) {
        setBestScore(nextScore);
        window.localStorage.setItem(GAME_BEST_SCORE_STORAGE, String(nextScore));
      }
      const nextTarget = (idx + Math.floor(Math.random() * 8) + 1) % 9;
      setTargetTile(nextTarget);
    } else {
      setReflexScore(0);
    }
  };

  const handleAddSquadPost = (e: React.FormEvent) => {
    e.preventDefault();
    const text = postDraft.trim();
    if (!text || auth.status !== 'authenticated') return;
    const next = [
      {
        id: `post-${Date.now()}`,
        author: auth.user.displayName,
        text,
        time: 'هم‌اکنون',
      },
      ...squadPosts,
    ];
    setSquadPosts(next);
    setPostDraft('');
    window.localStorage.setItem(SQUAD_FEED_STORAGE, JSON.stringify(next));
  };

  const filteredMatches = ARENA_MATCHES.filter(
    (m) => arenaFilter === 'همه' || m.mode === arenaFilter
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-md overflow-y-auto">
      <div
        dir="rtl"
        role="dialog"
        aria-modal="true"
        data-testid={`module-view-${activeView}`}
        className="liquid-glass-surface w-full max-w-3xl max-h-[90dvh] overflow-y-auto rounded-[28px] p-5 sm:p-6 text-right space-y-5 my-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-sky-300">
              {activeView === 'games' && <Gamepad2 className="w-5 h-5" />}
              {activeView === 'social' && <Users className="w-5 h-5 text-emerald-300" />}
              {activeView === 'arena' && <Trophy className="w-5 h-5 text-amber-300" />}
              {activeView === 'search' && <Search className="w-5 h-5 text-cyan-300" />}
              {activeView === 'cloud-sync' && <Cloud className="w-5 h-5 text-sky-300" />}
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white">
                {activeView === 'games' && 'GAME SUB · آرکید و لانچر کنسول‌های فضایی'}
                {activeView === 'social' && 'SOCIAL · مرکز اسکواد و تعامل'}
                {activeView === 'arena' && 'ARENA · میدان رقابت و لیگ‌ها'}
                {activeView === 'search' && 'SEARCH · جستجوی بازی‌ها، کنسول‌ها و اتاق‌ها'}
                {activeView === 'cloud-sync' && 'CLOUD SYNC · پروفایل و حافظه تطبیقی'}
              </h2>
              <p className="text-xs text-slate-300/80">
                {activeView === 'games' && 'تجربه تعاملی شبکه واکنش + پیش‌نمایش محیط‌های کنسول'}
                {activeView === 'social' &&
                  `متصل به عنوان ${auth.status === 'authenticated' ? auth.user.displayName : 'مهمان'}`}
                {activeView === 'arena' && 'مسابقات فعال و ثبت‌نام مستقیم در چالش‌ها'}
                {activeView === 'search' && 'جستجوی همزمان بین کنسول‌ها، ماژول‌های صفحه اصلی و ۱۳ اتاق سه‌بعدی پتروس'}
                {activeView === 'cloud-sync' && 'آمار واقعی استفاده و اولویت ماژول‌های ذخیره‌شده'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="بستن پنجره"
            data-testid="close-module-view"
            className="min-w-[44px] min-h-[44px] rounded-xl bg-white/8 hover:bg-white/15 flex items-center justify-center text-slate-200 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* GAMES VIEW */}
        {activeView === 'games' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span className="font-semibold text-white">آزمون سرعت نوری ۳×۳</span>
                <span className="font-mono-tabular">
                  امتیاز: <strong className="text-sky-300">{reflexScore}</strong> · رکورد:{' '}
                  <strong className="text-amber-300">{bestScore}</strong>
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2.5 p-3 rounded-2xl bg-black/35 border border-white/10">
                {Array.from({ length: 9 }, (_, idx) => {
                  const isTarget = idx === targetTile;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleHitReflexTile(idx)}
                      aria-label={`خانه بازی ${idx + 1}`}
                      className={`h-16 rounded-xl border transition-all flex items-center justify-center cursor-pointer ${
                        isTarget
                          ? 'bg-sky-500/35 border-sky-300/80 text-white shadow-[0_8px_24px_rgba(56,189,248,0.3)]'
                          : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-400'
                      }`}
                    >
                      {isTarget ? <Play className="w-5 h-5" /> : <span className="text-xs font-mono-tabular">{idx + 1}</span>}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => setReflexScore(0)}
                className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                شروع مجدد امتیاز
              </button>
            </div>

            <div className="space-y-3">
              <div className="text-xs font-semibold text-white">پوسته‌های رابط کنسولی AIGAMERIA</div>
              <div className="space-y-2">
                {CONSOLE_UI_PRESETS.map((preset) => {
                  const active = selectedConsole === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setSelectedConsole(preset.id)}
                      className={`w-full p-3 rounded-2xl border text-right transition-all flex items-center justify-between cursor-pointer ${
                        active
                          ? 'bg-white/12 border-white/35'
                          : 'bg-white/4 hover:bg-white/8 border-white/10'
                      }`}
                    >
                      <div>
                        <div className="text-sm font-semibold text-white">{preset.name}</div>
                        <div className="text-[11px] text-slate-300/80">{preset.era}</div>
                      </div>
                      <span
                        className="w-3 h-3 rounded-full shrink-0"
                        style={{ backgroundColor: preset.accent }}
                      />
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onEnter3DRoom('#/room/entertainment');
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/40 text-sky-100 text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
              >
                <ExternalLink className="w-4 h-4" />
                ورود به اتاق سه‌بعدی بازی و سرگرمی
              </button>
            </div>
          </div>
        )}

        {/* SOCIAL VIEW */}
        {activeView === 'social' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-white/5 border border-white/10">
              <span className="text-xs text-slate-300">وضعیت حضور شما:</span>
              <div className="flex items-center gap-1.5">
                {(['آماده بازی', 'در حال ساخت', 'مرور'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setSquadStatus(st)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                      squadStatus === st
                        ? 'bg-emerald-500/30 text-emerald-100 border border-emerald-400/50'
                        : 'bg-white/5 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleAddSquadPost} className="flex items-center gap-2">
              <label htmlFor="squad-post-input" className="sr-only">
                ارسال پیام به اسکواد
              </label>
              <input
                id="squad-post-input"
                type="text"
                value={postDraft}
                onChange={(e) => setPostDraft(e.target.value)}
                placeholder="پیام کوتاه برای اعضای اسکواد بنویسید..."
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/15 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-emerald-400"
              />
              <button
                type="submit"
                disabled={!postDraft.trim()}
                className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-slate-950 font-semibold text-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                ارسال
              </button>
            </form>

            <div className="space-y-2 max-h-60 overflow-y-auto">
              {squadPosts.map((post) => (
                <div
                  key={post.id}
                  className="p-3 rounded-2xl bg-white/5 border border-white/10 flex items-start justify-between gap-3"
                >
                  <div>
                    <div className="text-xs font-semibold text-emerald-300">{post.author}</div>
                    <p className="text-sm text-slate-200 mt-0.5">{post.text}</p>
                  </div>
                  <span className="text-[11px] text-slate-400 shrink-0">{post.time}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ARENA VIEW */}
        {activeView === 'arena' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              {(['همه', 'تک‌نفره', 'تیمی'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setArenaFilter(tab)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                    arenaFilter === tab
                      ? 'bg-amber-500/30 text-amber-100 border border-amber-400/50'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="space-y-2.5">
              {filteredMatches.map((match) => {
                const isJoined = joinedArenaIds.includes(match.id);
                return (
                  <div
                    key={match.id}
                    className="p-3.5 rounded-2xl bg-white/5 border border-white/12 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-sm font-bold text-white">{match.title}</div>
                      <div className="text-xs text-slate-300/80 font-mono-tabular mt-0.5">
                        {match.mode} · {match.players} شرکت‌کننده · جایزه: {match.prize}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setJoinedArenaIds((prev) =>
                          prev.includes(match.id)
                            ? prev.filter((id) => id !== match.id)
                            : [...prev, match.id]
                        )
                      }
                      className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
                        isJoined
                          ? 'bg-emerald-500/25 text-emerald-200 border border-emerald-400/40'
                          : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                      }`}
                    >
                      {isJoined ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          ثبت‌نام شد
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-3.5 h-3.5" />
                          شرکت در رقابت
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* CLOUD SYNC / TELEMETRY PROFILE VIEW */}
        {activeView === 'cloud-sync' && auth.status === 'authenticated' && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-sm font-bold text-white">{auth.user.displayName}</div>
                <div className="text-xs text-slate-400 font-mono-tabular">{auth.user.email}</div>
              </div>
              <div className="text-xs text-sky-300 font-mono-tabular">
                ماژول‌های فعال: {placements.filter((p) => !p.isLocked).length} از {modules.length}
              </div>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full text-right text-xs">
                <thead className="bg-white/5 text-slate-300">
                  <tr>
                    <th className="p-3 font-medium">ماژول</th>
                    <th className="p-3 font-medium">شکل فعلی</th>
                    <th className="p-3 font-medium">تعداد اجرا</th>
                    <th className="p-3 font-medium">اولویت محاسبه‌شده</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/8 text-slate-200 font-mono-tabular">
                  {placements.map((p) => (
                    <tr key={p.module.id}>
                      <td className="p-3 font-sans font-medium">{p.module.title}</td>
                      <td className="p-3">{p.effectiveShape}</td>
                      <td className="p-3">{p.module.usage.launchCount}</td>
                      <td className="p-3 text-sky-300">{p.effectivePriority}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TACTICAL SEARCH VIEW */}
        {activeView === 'search' && (() => {
          const q = searchQuery.trim().toLowerCase();
          const matchedConsoles = CONSOLE_UI_PRESETS.filter(
            (c) =>
              !q ||
              c.name.toLowerCase().includes(q) ||
              c.era.toLowerCase().includes(q)
          );
          const matchedRooms = STARTUP_CATEGORY_LIST.map(
            (id) => STARTUP_ENVIRONMENT_PACKAGES[id]
          ).filter(
            (pkg) =>
              !q ||
              pkg.titleFa.toLowerCase().includes(q) ||
              pkg.subtitleFa.toLowerCase().includes(q) ||
              pkg.id.toLowerCase().includes(q)
          );

          return (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <label htmlFor="modal-search-input" className="sr-only">
                  جستجوی کنسول یا اتاق
                </label>
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-cyan-300 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="modal-search-input"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="نام کنسول، بازی یا اتاق سه‌بعدی را بنویسید..."
                    className="w-full pr-9 pl-3 py-2.5 rounded-xl bg-black/45 border border-cyan-300/30 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-cyan-300"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-cyan-200">پوسته‌های کنسول ({matchedConsoles.length})</div>
                  {matchedConsoles.length === 0 ? (
                    <div className="p-3 rounded-xl bg-white/4 text-xs text-slate-400">موردی یافت نشد.</div>
                  ) : (
                    matchedConsoles.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => {
                          setSelectedConsole(c.id);
                          onClose();
                          onEnter3DRoom('#/room/entertainment');
                        }}
                        className="w-full p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-between text-right cursor-pointer"
                      >
                        <div>
                          <div className="text-xs font-bold text-white">{c.name}</div>
                          <div className="text-[11px] text-slate-400">{c.era}</div>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-cyan-300 rotate-180" />
                      </button>
                    ))
                  )}
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-semibold text-cyan-200">اتاق‌های سه‌بعدی پتروس ({matchedRooms.length})</div>
                  <div className="space-y-2 max-h-56 overflow-y-auto">
                    {matchedRooms.length === 0 ? (
                      <div className="p-3 rounded-xl bg-white/4 text-xs text-slate-400">اتاقی با این عبارت یافت نشد.</div>
                    ) : (
                      matchedRooms.slice(0, 6).map((pkg) => (
                        <button
                          key={pkg.id}
                          type="button"
                          onClick={() => {
                            onClose();
                            onEnter3DRoom(pkg.roomRoutePath || `#/room/${pkg.id}`);
                          }}
                          className="w-full p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-between text-right cursor-pointer"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-white truncate">{pkg.titleFa}</div>
                            <div className="text-[11px] text-slate-400 truncate">{pkg.subtitleFa}</div>
                          </div>
                          <ExternalLink className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                        </button>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
};
