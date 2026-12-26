import React, { useState } from 'react';
import {
  X,
  ShoppingBag,
  Check,
  Calendar,
  Sparkles,
  Monitor,
  Smartphone,
  SlidersHorizontal,
  ArrowUpLeft,
} from 'lucide-react';
import { ExtractedProjectIntent } from '../types/petros';

interface LivePreviewModalProps {
  isOpen: boolean;
  intent: ExtractedProjectIntent | null;
  onClose: () => void;
}

export const LivePreviewModal: React.FC<LivePreviewModalProps> = ({
  isOpen,
  intent,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'showcase' | 'programs' | 'interactive'>('showcase');
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');
  const [cartIds, setCartIds] = useState<string[]>([]);
  const [reservedIds, setReservedIds] = useState<string[]>([]);
  const [selectedGoal, setSelectedGoal] = useState<string>('high');
  const [imageErrorMap, setImageErrorMap] = useState<Record<string, boolean>>({});

  if (!isOpen || !intent) return null;

  const isBeauty = intent.category === 'beauty';
  const isSports = intent.category === 'sports';

  const toggleCartItem = (id: string) => {
    setCartIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const toggleReservation = (id: string) => {
    setReservedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const totalCartPrice = intent.products
    .filter((p) => cartIds.includes(p.id))
    .reduce((sum, item) => sum + item.numericPrice, 0);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`پیش‌نمایش زنده ${intent.topicTitle}`}
      data-testid="live-preview-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 animate-fadeIn"
    >
      <div
        className={`relative flex flex-col w-full h-[90vh] rounded-[28px] border border-white/15 bg-[#0B0F19] text-slate-100 shadow-[0_32px_90px_rgba(0,0,0,0.85)] overflow-hidden transition-all duration-300 ${
          viewportMode === 'mobile' ? 'max-w-[430px]' : 'max-w-[1220px]'
        }`}
      >
        {/* Top Modal Studio Control Bar */}
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-[#070A12] border-b border-white/10 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <Sparkles className="w-4 h-4 text-sky-400 shrink-0" />
            <h2
              data-testid="preview-modal-title"
              className="text-sm sm:text-base font-bold text-white truncate"
            >
              پیش‌نمایش زنده: {intent.topicTitle}
            </h2>
            <span className="hidden md:inline text-xs text-slate-400">
              · {intent.brandName}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Viewport Switcher */}
            <div className="hidden sm:flex items-center gap-1 p-1 rounded-xl bg-white/5 border border-white/10">
              <button
                type="button"
                onClick={() => setViewportMode('desktop')}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  viewportMode === 'desktop'
                    ? 'bg-sky-500 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                <span>دسکتاپ</span>
              </button>
              <button
                type="button"
                onClick={() => setViewportMode('mobile')}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  viewportMode === 'mobile'
                    ? 'bg-sky-500 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>موبایل</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="بستن پیش‌نمایش زنده"
              data-testid="close-preview-modal"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-rose-500/20 text-slate-200 hover:text-rose-200 border border-white/10 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>بستن</span>
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Live Rendered Application Workspace */}
        <div
          className={`flex-1 overflow-y-auto ${
            isBeauty ? 'bg-[#FAF7F2] text-slate-900' : 'bg-[#090D16] text-slate-100'
          }`}
        >
          {/* Generated Product Internal Header (3-Zone Contract) */}
          <header
            className={`flex items-center justify-between gap-8 px-6 py-4 border-b ${
              isBeauty
                ? 'bg-[#FAF7F2]/95 border-stone-200 text-stone-900'
                : 'bg-[#090D16]/95 border-white/10 text-white'
            }`}
          >
            <span className="text-base sm:text-lg font-bold tracking-tight whitespace-nowrap shrink-0">
              {intent.brandName}
            </span>

            <nav className="hidden md:flex items-center gap-6 text-xs sm:text-sm font-medium">
              <button
                type="button"
                onClick={() => setActiveTab('showcase')}
                className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'showcase'
                    ? isBeauty
                      ? 'text-amber-800 font-bold underline underline-offset-8'
                      : 'text-sky-400 font-bold underline underline-offset-8'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                ویترین و محصولات
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('programs')}
                className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'programs'
                    ? isBeauty
                      ? 'text-amber-800 font-bold underline underline-offset-8'
                      : 'text-sky-400 font-bold underline underline-offset-8'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                {isSports
                  ? 'برنامه تمرینات'
                  : isBeauty
                  ? 'روتین‌های مراقبت پوست'
                  : 'برنامه‌ها و خدمات'}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('interactive')}
                className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'interactive'
                    ? isBeauty
                      ? 'text-amber-800 font-bold underline underline-offset-8'
                      : 'text-sky-400 font-bold underline underline-offset-8'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                مشاور هوشمند آنلاین
              </button>
            </nav>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setActiveTab('showcase')}
                data-testid="preview-cart-counter"
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isBeauty
                    ? 'bg-stone-900 text-white hover:bg-stone-800'
                    : 'bg-sky-500 text-white hover:bg-sky-400'
                }`}
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>سبد خرید ({cartIds.length})</span>
              </button>
            </div>
          </header>

          {/* Hero Split Section */}
          <div className="p-6 sm:p-10 max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <p
                    className={`text-xs font-medium ${
                      isBeauty ? 'text-amber-800' : 'text-sky-400'
                    }`}
                  >
                    {intent.tagline} · نسخه تعاملی زنده
                  </p>
                  <h1
                    className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight"
                    style={{ textWrap: 'balance' }}
                  >
                    {intent.heroTitle}
                  </h1>
                  <p
                    className={`text-sm sm:text-base leading-relaxed max-w-xl ${
                      isBeauty ? 'text-stone-600' : 'text-slate-300'
                    }`}
                  >
                    {intent.heroSubtitle}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab('programs')}
                    className={`flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      isBeauty
                        ? 'bg-stone-900 text-white hover:bg-stone-800'
                        : 'bg-sky-500 text-white hover:bg-sky-400'
                    }`}
                  >
                    <span>{intent.primaryCta}</span>
                    <ArrowUpLeft className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('interactive')}
                    className={`px-5 py-3 rounded-xl text-xs sm:text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                      isBeauty
                        ? 'border-stone-300 text-stone-800 hover:bg-stone-200/60'
                        : 'border-white/15 text-slate-200 hover:bg-white/10'
                    }`}
                  >
                    {intent.secondaryCta}
                  </button>
                </div>

                {/* Quantitative Stats Row */}
                <div
                  className={`grid grid-cols-3 gap-4 pt-6 border-t ${
                    isBeauty ? 'border-stone-200' : 'border-white/10'
                  }`}
                >
                  {intent.stats.map((st, idx) => (
                    <div key={idx}>
                      <div className="text-lg sm:text-2xl font-bold font-mono-tabular">
                        {st.value}
                      </div>
                      <div
                        className={`text-xs mt-0.5 ${
                          isBeauty ? 'text-stone-500' : 'text-slate-400'
                        }`}
                      >
                        {st.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hero Image Showcase with Resilient Fallback */}
              <div className="lg:col-span-5 relative rounded-2xl overflow-hidden min-h-[260px] border border-white/10 shadow-xl">
                {!imageErrorMap['hero'] ? (
                  <img
                    src={intent.heroImage}
                    alt={intent.topicTitle}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setImageErrorMap((prev) => ({ ...prev, hero: true }))
                    }
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-slate-800 to-slate-950 text-white text-center">
                    <Sparkles className="w-10 h-10 text-sky-400 mb-3" />
                    <span className="font-bold text-base">{intent.topicTitle}</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex items-end p-5">
                  <div className="text-white">
                    <p className="text-xs text-slate-300">{intent.brandName}</p>
                    <p className="text-sm font-semibold mt-0.5">
                      طراحی اختصاصی شده توسط تیم چهارنفره استودیوی پتروس
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Segmented View Switcher for Mobile & Quick Navigation */}
            <div className="flex items-center gap-2 mt-10 mb-6">
              <button
                type="button"
                onClick={() => setActiveTab('showcase')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'showcase'
                    ? isBeauty
                      ? 'bg-stone-900 text-white'
                      : 'bg-sky-500 text-white'
                    : isBeauty
                    ? 'bg-stone-200/70 text-stone-700'
                    : 'bg-white/5 text-slate-300'
                }`}
              >
                محصولات و پکیج‌ها ({intent.products.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('programs')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'programs'
                    ? isBeauty
                      ? 'bg-stone-900 text-white'
                      : 'bg-sky-500 text-white'
                    : isBeauty
                    ? 'bg-stone-200/70 text-stone-700'
                    : 'bg-white/5 text-slate-300'
                }`}
              >
                رزرو و زمان‌بندی ({intent.programs.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('interactive')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'interactive'
                    ? isBeauty
                      ? 'bg-stone-900 text-white'
                      : 'bg-sky-500 text-white'
                    : isBeauty
                    ? 'bg-stone-200/70 text-stone-700'
                    : 'bg-white/5 text-slate-300'
                }`}
              >
                تنظیمات هوشمند محصول
              </button>
            </div>

            {/* Tab 1: Interactive Products & Cart Showcase */}
            {activeTab === 'showcase' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {intent.products.map((product) => {
                    const inCart = cartIds.includes(product.id);
                    return (
                      <div
                        key={product.id}
                        className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition-all ${
                          isBeauty
                            ? 'bg-white border-stone-200/90 shadow-sm'
                            : 'bg-[#111726] border-white/10'
                        }`}
                      >
                        <div>
                          <div className="h-44 overflow-hidden relative bg-slate-900">
                            {product.image && !imageErrorMap[product.id] ? (
                              <img
                                src={product.image}
                                alt={product.title}
                                referrerPolicy="no-referrer"
                                onError={() =>
                                  setImageErrorMap((prev) => ({
                                    ...prev,
                                    [product.id]: true,
                                  }))
                                }
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-slate-800 text-slate-300 text-xs">
                                {product.title}
                              </div>
                            )}
                          </div>

                          <div className="p-5 space-y-2">
                            <div
                              className={`text-xs ${
                                isBeauty ? 'text-amber-700' : 'text-sky-400'
                              }`}
                            >
                              {product.tag} · {product.metrics}
                            </div>
                            <h3 className="text-base font-bold leading-snug">
                              {product.title}
                            </h3>
                            <p
                              className={`text-xs leading-relaxed ${
                                isBeauty ? 'text-stone-600' : 'text-slate-400'
                              }`}
                            >
                              {product.subtitle}
                            </p>
                          </div>
                        </div>

                        <div
                          className={`p-5 pt-3 border-t flex items-center justify-between gap-2 ${
                            isBeauty ? 'border-stone-100' : 'border-white/5'
                          }`}
                        >
                          <span className="text-sm font-bold font-mono-tabular">
                            {product.price}
                          </span>

                          <button
                            type="button"
                            onClick={() => toggleCartItem(product.id)}
                            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                              inCart
                                ? 'bg-emerald-600 text-white'
                                : isBeauty
                                ? 'bg-stone-900 text-white hover:bg-stone-700'
                                : 'bg-sky-500 text-white hover:bg-sky-400'
                            }`}
                          >
                            {inCart ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>در سبد خرید</span>
                              </>
                            ) : (
                              <>
                                <ShoppingBag className="w-3.5 h-3.5" />
                                <span>افزودن به سبد</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {cartIds.length > 0 && (
                  <div
                    className={`p-5 rounded-2xl border flex flex-wrap items-center justify-between gap-4 ${
                      isBeauty
                        ? 'bg-stone-900 text-white border-stone-800'
                        : 'bg-sky-950/50 text-sky-100 border-sky-500/30'
                    }`}
                  >
                    <div>
                      <span className="text-xs opacity-80">
                        مجموع سبد خرید شما ({cartIds.length} مورد انتخاب‌شده):
                      </span>
                      <div className="text-lg font-bold font-mono-tabular mt-0.5">
                        {totalCartPrice.toLocaleString('fa-IR')} تومان
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setCartIds([])}
                      className="px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      تکمیل و ثبت نهایی سفارش
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Tab 2: Interactive Programs & Schedule Booking */}
            {activeTab === 'programs' && (
              <div className="space-y-4">
                {intent.programs.map((prog) => {
                  const isReserved = reservedIds.includes(prog.id);
                  return (
                    <div
                      key={prog.id}
                      className={`p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                        isBeauty
                          ? 'bg-white border-stone-200'
                          : 'bg-[#111726] border-white/10'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="text-xs opacity-75">
                          {prog.timeSlot} · {prog.capacity}
                        </div>
                        <h3 className="text-base font-bold">{prog.title}</h3>
                        <p className="text-xs opacity-80">
                          {prog.instructorOrSpec} · {prog.intensity}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleReservation(prog.id)}
                        className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          isReserved
                            ? 'bg-emerald-600 text-white'
                            : isBeauty
                            ? 'bg-stone-900 text-white hover:bg-stone-700'
                            : 'bg-sky-500 text-white hover:bg-sky-400'
                        }`}
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{isReserved ? 'رزرو شما ثبت شد' : 'رزرو آنلاین نوبت'}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Tab 3: Domain-Specific Interactive Recommender */}
            {activeTab === 'interactive' && (
              <div
                className={`p-6 rounded-2xl border space-y-5 ${
                  isBeauty
                    ? 'bg-white border-stone-200'
                    : 'bg-[#111726] border-white/10'
                }`}
              >
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-sky-400" />
                  <h3 className="text-base font-bold">
                    {isSports
                      ? 'محاسبه‌گر هوشمند برنامه تمرینی و کالری'
                      : isBeauty
                      ? 'مشاور هوشمند انتخاب سرم و روتین پوست'
                      : `پیکربندی هوشمند ${intent.topicTitle}`}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {[
                    {
                      id: 'high',
                      label: isSports
                        ? 'چربی‌سوزی و رکوردشکنی'
                        : isBeauty
                        ? 'پوست خشک و نیازمند آبرسانی'
                        : 'حداکثر سرعت و کارایی',
                    },
                    {
                      id: 'medium',
                      label: isSports
                        ? 'عضله‌سازی و فرم‌دهی'
                        : isBeauty
                        ? 'پوست مختلط و روشن‌سازی'
                        : 'تعادل امکانات و هزینه',
                    },
                    {
                      id: 'recovery',
                      label: isSports
                        ? 'استقامت و ریکاوری'
                        : isBeauty
                        ? 'جوان‌سازی و ضدچروک شبانه'
                        : 'پکیج اختصاصی سازمانی',
                    },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedGoal(opt.id)}
                      className={`px-4 py-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                        selectedGoal === opt.id
                          ? 'bg-sky-500 text-white border-sky-400'
                          : 'border-slate-500/30 opacity-75 hover:opacity-100'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <div
                  className={`p-4 rounded-xl text-xs sm:text-sm leading-relaxed ${
                    isBeauty ? 'bg-stone-100 text-stone-800' : 'bg-black/40 text-slate-200'
                  }`}
                >
                  {selectedGoal === 'high' &&
                    (isSports
                      ? 'پیشنهاد هوش مصنوعی: ۴ جلسه تمرین HIIT Titanium در هفته به همراه کفش کربنی Neo-Flux Pro با هدف سوزاندن ۳,۲۰۰ کیلوکالری هفتگی.'
                      : isBeauty
                      ? 'پیشنهاد درماتولوژیست: استفاده روزانه از سرم طلایی Aura Botanical به همراه کرم روز Luminosity برای حفظ رطوبت ۷۲ ساعته.'
                      : `پیکربندی بهینه برای ${intent.topicTitle}: فعال‌سازی همزمان کش توزیع‌شده و داشبورد تحلیلی زنده.`)}
                  {selectedGoal === 'medium' &&
                    (isSports
                      ? 'پیشنهاد هوش مصنوعی: ترکیب ۳ جلسه تمرین قدرتی و ۲ جلسه دویدن استقامتی با پایش ضربان قلب توسط ساعت Titan Pulse.'
                      : isBeauty
                      ? 'پیشنهاد درماتولوژیست: تونر گیاهی Verdant Essence هر صبح و شب برای توازن کامل pH و شفافیت پوست.'
                      : `پیکربندی متوازن برای ${intent.topicTitle}: اشتراک حرفه‌ای با پشتیبانی خودکار ۲۴ ساعته.`)}
                  {selectedGoal === 'recovery' &&
                    (isSports
                      ? 'پیشنهاد هوش مصنوعی: برنامه موبیلیتی و بازسازی عصبی-عضلانی چهارشنبه‌ها به همراه آنالیز خواب و ریکاوری.'
                      : isBeauty
                      ? 'پیشنهاد درماتولوژیست: روتین شبانه کلاژن‌ساز به همراه مشاوره اختصاصی آنلاین با متخصصین استودیو.'
                      : `پیکربندی VIP برای ${intent.topicTitle}: زیرساخت اختصاصی با ظرفیت نامحدود کاربران همزمان.`)}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
