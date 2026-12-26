import React, { useState, useRef } from 'react';
import {
  Send,
  Sparkles,
  Coins,
  Sun,
  Moon,
  Flame,
  Camera,
  ChevronDown,
  ChevronUp,
  Loader2,
  Users,
  Mic,
  MicOff,
  Volume2,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import {
  CameraPresetId,
  DialogueTurn,
  ExtractedProjectIntent,
  StudioThemeId,
} from '../types/petros';
import { sanitizeLayaResponse } from '../utils/intentExtractor';
import { speakText } from '../utils/soundEngine';

interface SpatialBottomDockProps {
  latestTurn: DialogueTurn;
  isBuilding: boolean;
  buildProgress: number;
  activeJoiningLabel?: string;
  spawnedCount?: number;
  completedIntent: ExtractedProjectIntent | null;
  areEmployeesSummoned: boolean;
  theme: StudioThemeId;
  cameraPreset: CameraPresetId;
  onSendPrompt: (prompt: string) => void;
  onToggleEmployeesSummoned: () => void;
  onOpenPreview: () => void;
  onOpenTokenModal: () => void;
  onChangeTheme: (theme: StudioThemeId) => void;
  onChangeCamera: (preset: CameraPresetId) => void;
}

const THEME_LABELS: Record<StudioThemeId, string> = {
  obsidian: 'مرمر تیره دلوس',
  vision: 'روشن ویژن',
  amber: 'کهربایی گرم',
};

const CAMERA_LABELS: Record<CameraPresetId, string> = {
  portrait: 'تله‌فوتو پرتره',
  laya: 'نمای بسته لایا',
  wide: 'نمای کامل اتاق و در ورودی',
  table: 'نمای ابزارها و میزهای تخصصی',
};

export const SpatialBottomDock: React.FC<SpatialBottomDockProps> = ({
  latestTurn,
  isBuilding,
  buildProgress,
  activeJoiningLabel,
  spawnedCount = 1,
  completedIntent,
  areEmployeesSummoned,
  theme,
  cameraPreset,
  onSendPrompt,
  onToggleEmployeesSummoned,
  onOpenPreview,
  onOpenTokenModal,
  onChangeTheme,
  onChangeCamera,
}) => {
  const [inputValue, setInputValue] = useState('');
  const [isCollapsed, setIsCollapsed] = useState(true);
  const [isSubtitleExpanded, setIsSubtitleExpanded] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<{ stop: () => void } | null>(null);

  const isVisionLight = theme === 'vision';
  const activeDecor = latestTurn.intent?.roomDecor ?? completedIntent?.roomDecor;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed || isBuilding) return;
    onSendPrompt(trimmed);
    setInputValue('');
  };

  const handleToggleVoiceInput = () => {
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const SpeechRecognitionCtor =
      (window as unknown as Record<string, unknown>).SpeechRecognition ||
      (window as unknown as Record<string, unknown>).webkitSpeechRecognition;

    if (!SpeechRecognitionCtor || typeof SpeechRecognitionCtor !== 'function') {
      setInputValue((prev) =>
        prev || 'یک پلتفرم هوشمند استارتاپی با داشبورد مدیریتی بساز'
      );
      return;
    }

    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const recognition = new (SpeechRecognitionCtor as any)();
      recognition.lang = 'fa-IR';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      recognition.onresult = (event: any) => {
        const transcript = event?.results?.[0]?.[0]?.transcript;
        if (transcript) {
          setInputValue((prev) => (prev ? `${prev} ${transcript}` : transcript));
        }
        setIsListening(false);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);

      recognitionRef.current = recognition;
      setIsListening(true);
      recognition.start();
    } catch {
      setIsListening(false);
    }
  };

  const cycleTheme = () => {
    const order: StudioThemeId[] = ['obsidian', 'vision', 'amber'];
    const next = order[(order.indexOf(theme) + 1) % order.length];
    onChangeTheme(next);
  };

  const cycleCamera = () => {
    const order: CameraPresetId[] = ['portrait', 'laya', 'wide', 'table'];
    const next = order[(order.indexOf(cameraPreset) + 1) % order.length];
    onChangeCamera(next);
  };

  const glassSurfaceClass = isVisionLight
    ? 'bg-white/84 text-slate-900 border-slate-900/12 shadow-[0_18px_45px_rgba(15,23,42,0.16)]'
    : 'bg-[#090D16]/82 text-slate-100 border-white/14 shadow-[0_18px_50px_rgba(0,0,0,0.68)]';

  const pillButtonClass = isVisionLight
    ? 'bg-white/88 hover:bg-white text-slate-900 border-slate-900/15 shadow-lg'
    : 'bg-[#0D1322]/88 hover:bg-[#131C31]/95 text-slate-100 border-white/18 shadow-[0_12px_32px_rgba(0,0,0,0.55)]';

  const cleanLayaText = sanitizeLayaResponse(latestTurn.layaText);

  return (
    <section
      aria-label="پنل گفتگوی فضایی لایا"
      className="fixed bottom-2 sm:bottom-3.5 left-1/2 -translate-x-1/2 z-20 w-full max-w-[780px] px-2.5 sm:px-4 select-none transition-transform duration-300"
    >
      {/* Floating Quick-Access Glass Buttons — Strictly visible ONLY after project completion */}
      {completedIntent && !isBuilding && !isCollapsed && (
        <div
          data-testid="floating-quick-actions"
          className="flex items-center justify-center gap-1.5 sm:gap-2.5 mb-1.5 animate-fadeIn max-w-full overflow-x-auto no-scrollbar"
        >
          <button
            type="button"
            onClick={onOpenPreview}
            data-testid="live-preview-button"
            className="group relative flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-semibold text-white bg-gradient-to-r from-sky-500/90 via-blue-600/90 to-indigo-600/90 hover:from-sky-400 hover:to-indigo-500 border border-sky-300/40 shadow-[0_12px_34px_rgba(14,165,233,0.38)] transition-all duration-200 cursor-pointer whitespace-nowrap shrink min-w-0 truncate"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-200 shrink-0" />
            <span className="truncate">{completedIntent.previewButtonLabel}</span>
          </button>

          <button
            type="button"
            onClick={onOpenTokenModal}
            data-testid="token-manager-button"
            className={`flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-medium border transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${pillButtonClass}`}
          >
            <Coins className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>مدیریت توکن</span>
          </button>
        </div>
      )}

      {/* Collapse / Expand Handle for Unobstructed 3D Atelier Inspection */}
      <div className="flex justify-center mb-1">
        <button
          type="button"
          onClick={() => setIsCollapsed((prev) => !prev)}
          aria-label={isCollapsed ? 'نمایش پنل گفتگو' : 'مخفی کردن پنل گفتگو'}
          className={`flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[10px] sm:text-[11px] font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 backdrop-blur-md ${
            isVisionLight
              ? 'bg-white/80 text-slate-700 border-slate-900/10 hover:bg-white'
              : 'bg-[#090D16]/80 text-slate-300 border-white/12 hover:text-white'
          }`}
        >
          {isCollapsed ? (
            <>
              <ChevronUp className="w-3 h-3" />
              <span>نمایش کادر گفتگو</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-3 h-3" />
              <span>نمای کامل استودیو</span>
            </>
          )}
        </button>
      </div>

      {!isCollapsed && (
        <div
          className={`rounded-2xl sm:rounded-[22px] border p-2.5 sm:p-3.5 backdrop-blur-xl transition-colors duration-200 ${glassSurfaceClass}`}
        >
          {/* 1. Compact Latest Conversation Subtitle Card (User & Laya) */}
          <div
            data-testid="subtitle-conversation-card"
            className={`mb-2 pb-2 border-b ${
              isVisionLight ? 'border-slate-900/10' : 'border-white/10'
            }`}
          >
            {latestTurn.userText && (
              <div className="flex items-baseline gap-1.5 mb-1 text-[11px] sm:text-xs">
                <span
                  className={`font-semibold shrink-0 ${
                    isVisionLight ? 'text-sky-700' : 'text-sky-400'
                  }`}
                >
                  شما:
                </span>
                <p
                  data-testid="latest-user-message"
                  className={`line-clamp-1 ${
                    isVisionLight ? 'text-slate-700' : 'text-slate-300'
                  }`}
                >
                  {latestTurn.userText}
                </p>
              </div>
            )}

            <div className="flex items-start gap-2">
              <span
                className={`text-[11px] sm:text-xs font-bold shrink-0 mt-0.5 ${
                  isVisionLight ? 'text-indigo-700' : 'text-amber-300'
                }`}
              >
                لایا:
              </span>

              {isBuilding ? (
                <div className="flex-1 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-medium text-sky-400">
                    <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                    <span className="truncate">
                      {activeJoiningLabel ||
                        `ایجاد ایجنت‌های تخصصی و ورود از درِ اتاق (${buildProgress}٪)...`}
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-500/20 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-sky-400 to-indigo-500 transition-all duration-150"
                      style={{ width: `${buildProgress}%` }}
                    />
                  </div>
                </div>
              ) : (
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-start justify-between gap-1.5">
                    <p
                      data-testid="laya-subtitle-response"
                      className={`text-[11px] sm:text-[13px] leading-snug font-normal ${
                        isSubtitleExpanded ? '' : 'line-clamp-2'
                      } ${isVisionLight ? 'text-slate-800' : 'text-slate-100'}`}
                    >
                      {cleanLayaText}
                    </p>
                    <div className="flex items-center gap-1 shrink-0">
                      {cleanLayaText.length > 90 && (
                        <button
                          type="button"
                          onClick={() => setIsSubtitleExpanded((prev) => !prev)}
                          title={isSubtitleExpanded ? 'بستن متن کامل' : 'نمایش متن کامل'}
                          className="p-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 transition-colors cursor-pointer"
                        >
                          {isSubtitleExpanded ? (
                            <Minimize2 className="w-3 h-3" />
                          ) : (
                            <Maximize2 className="w-3 h-3" />
                          )}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => speakText(cleanLayaText, 'fa-IR')}
                        title="پخش صوتی پاسخ لایا"
                        className="p-1 rounded-lg bg-white/5 hover:bg-white/10 text-cyan-300 shrink-0 transition-colors cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Quiet inline studio & team state line */}
                  <div
                    data-testid="studio-status-line"
                    className={`flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] sm:text-[11px] ${
                      isVisionLight ? 'text-slate-500' : 'text-slate-400'
                    }`}
                  >
                    <span className="truncate">
                      ایجنت‌های فعال:{' '}
                      <strong className={isVisionLight ? 'text-slate-700' : 'text-slate-200'}>
                        {areEmployeesSummoned
                          ? '۴ ایجنت تخصصی پشت سیستم‌ها'
                          : `${spawnedCount} ایجنت فعال در اتاق`}
                      </strong>
                    </span>
                    {activeDecor && (
                      <>
                        <span>•</span>
                        <span data-testid="active-room-decor-title" className="truncate">
                          چیدمان:{' '}
                          <strong className="text-sky-400">{activeDecor.environmentNameFa}</strong>
                        </span>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 2. Bottom Composer Input + Integrated Studio Controls */}
          <form onSubmit={handleSubmit} className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={cycleTheme}
              title={`تم فعلی: ${THEME_LABELS[theme]} (کلیک برای تغییر تم پویا)`}
              aria-label={`تغییر تم استودیو: ${THEME_LABELS[theme]}`}
              data-testid="theme-switcher-button"
              className={`flex items-center gap-1.5 px-2 sm:px-2.5 py-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isVisionLight
                  ? 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300'
                  : 'bg-white/6 hover:bg-white/12 text-slate-200 border-white/10'
              }`}
            >
              {theme === 'obsidian' && <Moon className="w-3.5 h-3.5 text-sky-400" />}
              {theme === 'vision' && <Sun className="w-3.5 h-3.5 text-amber-500" />}
              {theme === 'amber' && <Flame className="w-3.5 h-3.5 text-amber-400" />}
              <span className="hidden lg:inline">{THEME_LABELS[theme]}</span>
            </button>

            <button
              type="button"
              onClick={cycleCamera}
              title={`زاویه دوربین: ${CAMERA_LABELS[cameraPreset]}`}
              aria-label={`تغییر زاویه دوربین: ${CAMERA_LABELS[cameraPreset]}`}
              data-testid="camera-preset-button"
              className={`flex items-center gap-1.5 px-2 sm:px-2.5 py-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isVisionLight
                  ? 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300'
                  : 'bg-white/6 hover:bg-white/12 text-slate-200 border-white/10'
              }`}
            >
              <Camera className="w-3.5 h-3.5 text-sky-400" />
              <span className="hidden md:inline">{CAMERA_LABELS[cameraPreset]}</span>
            </button>

            <button
              type="button"
              onClick={onToggleEmployeesSummoned}
              title={
                areEmployeesSummoned
                  ? 'مرخص کردن ایجنت‌های کمکی (فقط لایا در اتاق بماند)'
                  : 'فراخوانی همه ایجنت‌ها از درِ اتاق و روشن شدن سیستم‌ها'
              }
              aria-label={
                areEmployeesSummoned
                  ? 'خروج ایجنت‌های کمکی'
                  : 'ورود ایجنت‌ها از درِ اتاق'
              }
              data-testid="toggle-employees-button"
              className={`flex items-center gap-1.5 px-2 sm:px-2.5 py-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                areEmployeesSummoned
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/25'
                  : isVisionLight
                    ? 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300'
                    : 'bg-white/6 hover:bg-white/12 text-slate-200 border-white/10'
              }`}
            >
              <Users className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">
                {areEmployeesSummoned ? '۴ ایجنت فعال' : 'فقط لایا'}
              </span>
            </button>

            {/* Voice Recognition Microphone Button */}
            <button
              type="button"
              onClick={handleToggleVoiceInput}
              title={
                isListening
                  ? 'در حال شنیدن صدای شما... (کلیک برای توقف)'
                  : 'فرمان صوتی به لایا (میکروفون)'
              }
              className={`flex items-center justify-center p-2 rounded-xl border transition-all cursor-pointer shrink-0 ${
                isListening
                  ? 'bg-rose-500/25 border-rose-400 text-rose-200 animate-pulse'
                  : isVisionLight
                    ? 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300'
                    : 'bg-white/6 hover:bg-white/12 text-cyan-300 border-white/10'
              }`}
            >
              {isListening ? (
                <MicOff className="w-3.5 h-3.5" />
              ) : (
                <Mic className="w-3.5 h-3.5" />
              )}
            </button>

            <label htmlFor="petros-chat-input" className="sr-only">
              پیام خود را برای لایا بنویسید
            </label>
            <input
              id="petros-chat-input"
              data-testid="chat-input"
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isBuilding}
              placeholder="پروژه را به لایا بگویید..."
              className={`flex-1 min-w-0 px-3 sm:px-3.5 py-2 rounded-xl text-xs sm:text-sm border focus:outline-none transition-colors ${
                isVisionLight
                  ? 'bg-slate-100/90 focus:bg-white text-slate-900 placeholder-slate-500 border-slate-300 focus:border-sky-600'
                  : 'bg-black/40 focus:bg-black/60 text-white placeholder-slate-400 border-white/12 focus:border-sky-400'
              }`}
            />

            <button
              type="submit"
              data-testid="chat-submit-button"
              disabled={!inputValue.trim() || isBuilding}
              aria-label="ارسال پیام به لایا"
              className="flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white bg-sky-600 hover:bg-sky-500 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>ارسال</span>
              <Send className="w-3.5 h-3.5 rtl:-scale-x-100" />
            </button>
          </form>
        </div>
      )}
    </section>
  );
};
