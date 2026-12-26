import React, { useState } from 'react';
import {
  X,
  Rocket,
  Sliders,
  CheckCircle2,
  Sparkles,
  Bell,
} from 'lucide-react';
import type {
  ReportingLevelId,
  ReportingPreferences,
  StartupCategoryId,
  StartupOnboardingAnswers,
} from '../types/petros';
import {
  STARTUP_CATEGORY_LIST,
  STARTUP_ENVIRONMENT_PACKAGES,
} from '../utils/environmentCatalog';

interface ReportingAndOnboardingModalProps {
  isOpen: boolean;
  initialTab: 'onboarding' | 'reporting';
  reportingPrefs: ReportingPreferences;
  onUpdateReportingPrefs: (prefs: ReportingPreferences) => void;
  onLaunchStartupOnboarding: (
    answers: StartupOnboardingAnswers,
    category: StartupCategoryId
  ) => void;
  onClose: () => void;
}

export const ReportingAndOnboardingModal: React.FC<
  ReportingAndOnboardingModalProps
> = ({
  isOpen,
  initialTab,
  reportingPrefs,
  onUpdateReportingPrefs,
  onLaunchStartupOnboarding,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'onboarding' | 'reporting'>(
    initialTab
  );
  const [selectedCategory, setSelectedCategory] =
    useState<StartupCategoryId>('software');
  const [answers, setAnswers] = useState<StartupOnboardingAnswers>({
    productName: 'پلتفرم هوشمند SaaS با ایجنت‌های خودکار',
    businessIdea: 'اتوماسیون فرآیندهای کسب‌وکار و تحلیل داده بی‌درنگ',
    targetMarket: 'استارتاپ‌ها و شرکت‌های متوسط فناوری (B2B)',
    budgetRange: '۵,۰۰۰ تا ۱۵,۰۰۰ دلار (اولویت با ابزارهای رایگان)',
    preferredApproach: 'معماری ماژولار ابری با تحویل سریع MVP',
    scaleType: 'full_startup',
  });

  if (!isOpen) return null;

  const handleLaunch = (e: React.FormEvent) => {
    e.preventDefault();
    onLaunchStartupOnboarding(answers, selectedCategory);
    onClose();
  };

  const setGranularity = (level: ReportingLevelId) => {
    onUpdateReportingPrefs({ ...reportingPrefs, level });
  };

  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-md animate-fadeIn"
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] flex flex-col rounded-3xl border border-cyan-400/25 shadow-[0_32px_90px_rgba(0,0,0,0.88)] overflow-hidden"
        style={{
          background:
            'linear-gradient(160deg, rgba(8, 16, 34, 0.94) 0%, rgba(5, 10, 22, 0.97) 100%)',
          backdropFilter: 'blur(28px)',
        }}
      >
        {/* Top Header & Tab Switcher */}
        <div className="p-5 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('onboarding')}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-colors ${
                activeTab === 'onboarding'
                  ? 'bg-cyan-500/25 border border-cyan-400/50 text-white'
                  : 'bg-white/5 border border-white/10 text-slate-300 hover:text-white'
              }`}
            >
              <Rocket className="w-4 h-4 text-cyan-400" />
              مشاور راه‌اندازی استارتاپ (۶ گام لیا)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('reporting')}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-colors ${
                activeTab === 'reporting'
                  ? 'bg-cyan-500/25 border border-cyan-400/50 text-white'
                  : 'bg-white/5 border border-white/10 text-slate-300 hover:text-white'
              }`}
            >
              <Sliders className="w-4 h-4 text-cyan-400" />
              تنظیمات گزارش‌دهی ایجنت‌ها
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/5 hover:bg-rose-500/20 border border-white/10 text-slate-300 hover:text-rose-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 overflow-y-auto">
          {activeTab === 'onboarding' ? (
            <form onSubmit={handleLaunch} className="space-y-4">
              <div className="p-3.5 rounded-2xl bg-cyan-950/25 border border-cyan-400/25">
                <p className="text-xs sm:text-sm text-cyan-200 leading-relaxed">
                  <strong className="text-white">لیا (رهبر ارشد و مشاور استارتاپ):</strong>{' '}
                  «برای اینکه تیم متخصصین ما دقیق‌ترین معماری، محصول و استراتژی بازار را برای شما بسازند، این ۶ شاخص کلیدی استارتاپ خود را مشخص کنید تا محیط سه‌بعدی تخصصی آن را فعال کنم.»
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs text-slate-300 mb-1 font-medium">
                    ۱. حوزه و محیط تخصصی استارتاپ (از ۱۲ صنعت)
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) =>
                      setSelectedCategory(e.target.value as StartupCategoryId)
                    }
                    className="w-full bg-slate-900/90 border border-white/15 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                  >
                    {STARTUP_CATEGORY_LIST.map((catId: StartupCategoryId) => (
                      <option key={catId} value={catId}>
                        {STARTUP_ENVIRONMENT_PACKAGES[catId].titleFa}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-slate-300 mb-1 font-medium">
                    ۲. مقیاس هدف (تست آزمایشی یا استارتاپ کامل؟)
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setAnswers({ ...answers, scaleType: 'experiment' })
                      }
                      className={`py-2 px-3 rounded-xl text-xs font-medium border transition-colors ${
                        answers.scaleType === 'experiment'
                          ? 'bg-cyan-500/25 border-cyan-400 text-white'
                          : 'bg-white/5 border-white/10 text-slate-400'
                      }`}
                    >
                      آزمایش سریع (MVP)
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setAnswers({ ...answers, scaleType: 'full_startup' })
                      }
                      className={`py-2 px-3 rounded-xl text-xs font-medium border transition-colors ${
                        answers.scaleType === 'full_startup'
                          ? 'bg-cyan-500/25 border-cyan-400 text-white'
                          : 'bg-white/5 border-white/10 text-slate-400'
                      }`}
                    >
                      استارتاپ کامل (Full-Scale)
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-slate-300 mb-1 font-medium">
                    ۳. چه محصول یا سامانه‌ای می‌خواهید بسازید؟
                  </label>
                  <input
                    type="text"
                    value={answers.productName}
                    onChange={(e) =>
                      setAnswers({ ...answers, productName: e.target.value })
                    }
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs text-slate-300 mb-1 font-medium">
                    ۴. ایده کسب‌وکار و ارزش پیشنهادی چیست؟
                  </label>
                  <input
                    type="text"
                    value={answers.businessIdea}
                    onChange={(e) =>
                      setAnswers({ ...answers, businessIdea: e.target.value })
                    }
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs text-slate-300 mb-1 font-medium">
                    ۵. بازار هدف و مشتریان اصلی چه کسانی هستند؟
                  </label>
                  <input
                    type="text"
                    value={answers.targetMarket}
                    onChange={(e) =>
                      setAnswers({ ...answers, targetMarket: e.target.value })
                    }
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs text-slate-300 mb-1 font-medium">
                    ۶. بودجه مدنظر و رویکرد فنی پیشنهادی
                  </label>
                  <input
                    type="text"
                    value={answers.budgetRange}
                    onChange={(e) =>
                      setAnswers({ ...answers, budgetRange: e.target.value })
                    }
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-2xl bg-gradient-to-l from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-sm shadow-lg shadow-cyan-500/20 transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                آغاز ساخت استارتاپ و احضار ایجنت‌های متخصص در محیط سه‌بعدی
              </button>
            </form>
          ) : (
            <div className="space-y-5">
              <div>
                <h3 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
                  <Bell className="w-4 h-4 text-cyan-400" />
                  سطح جزئیات گزارش‌دهی لیا (سرپرست تیم ایجنت‌ها)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    {
                      id: 'results_only' as ReportingLevelId,
                      title: 'فقط نتیجه نهایی',
                      desc: 'تنها زمانی که کل پروژه و خروجی‌ها کامل شدند گزارش بده.',
                    },
                    {
                      id: 'milestones' as ReportingLevelId,
                      title: 'نقاط عطف کلیدی (پیشنهادی)',
                      desc: 'در مراحل مهم معماری، طراحی و تکمیل ماژول‌ها گزارش بده.',
                    },
                    {
                      id: 'detailed' as ReportingLevelId,
                      title: 'گزارش‌های جزئی گام‌به‌گام',
                      desc: 'تمامی فعالیت‌های لحظه‌ای تک‌تک ایجنت‌ها را گزارش بده.',
                    },
                  ].map((opt) => (
                    <div
                      key={opt.id}
                      onClick={() => setGranularity(opt.id)}
                      className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                        reportingPrefs.level === opt.id
                          ? 'bg-cyan-500/20 border-cyan-400 text-white'
                          : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.06]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold">{opt.title}</span>
                        {reportingPrefs.level === opt.id && (
                          <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                        )}
                      </div>
                      <p className="text-[11px] text-slate-300 leading-relaxed">
                        {opt.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-white/10">
                <h4 className="text-xs font-bold text-slate-200">
                  اعلان‌های تخصصی سیستم:
                </h4>
                {[
                  {
                    key: 'notifyAgentActivity' as const,
                    label: 'اعلان ورود و شروع فعالیت هر ایجنت متخصص در اتاق سه‌بعدی',
                  },
                  {
                    key: 'notifyErrorsAndBlockers' as const,
                    label: 'هشدار فوری در صورت بروز خطا یا مانع فنی در روند ساخت',
                  },
                  {
                    key: 'requireToolApproval' as const,
                    label: 'درخواست تایید قبل از استفاده از هرگونه ابزار یا API غیررایگان',
                  },
                ].map((item) => (
                  <label
                    key={item.key}
                    className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/10 cursor-pointer hover:bg-white/[0.06]"
                  >
                    <span className="text-xs text-slate-200">{item.label}</span>
                    <input
                      type="checkbox"
                      checked={reportingPrefs[item.key]}
                      onChange={(e) =>
                        onUpdateReportingPrefs({
                          ...reportingPrefs,
                          [item.key]: e.target.checked,
                        })
                      }
                      className="w-4 h-4 accent-cyan-400 rounded"
                    />
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default ReportingAndOnboardingModal;
