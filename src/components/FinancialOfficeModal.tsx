import React, { useState } from 'react';
import {
  X,
  Wallet,
  Edit3,
  Trash2,
  ArrowUpRight,
  ArrowDownLeft,
  ShieldCheck,
  Check,
  Volume2,
  Plus,
  Building2,
} from 'lucide-react';
import type {
  PaidToolApprovalItem,
  WalletTransaction,
} from '../types/petros';
import { speakText, stopSpeech } from '../utils/soundEngine';

interface FinancialOfficeModalProps {
  isOpen: boolean;
  walletAddress: string | null;
  onUpdateWalletAddress: (newAddress: string | null) => void;
  transactions: WalletTransaction[];
  onAddTransaction: (tx: Omit<WalletTransaction, 'id' | 'timestamp'>) => void;
  toolApprovals: PaidToolApprovalItem[];
  onResolveToolApproval: (
    id: string,
    decision: 'approved' | 'free_active'
  ) => void;
  onEnter3DFinancialOffice: () => void;
  isInside3DFinancialOffice: boolean;
  onClose: () => void;
}

export const FinancialOfficeModal: React.FC<FinancialOfficeModalProps> = ({
  isOpen,
  walletAddress,
  onUpdateWalletAddress,
  transactions,
  onAddTransaction,
  toolApprovals,
  onResolveToolApproval,
  onEnter3DFinancialOffice,
  isInside3DFinancialOffice,
  onClose,
}) => {
  const [isEditingWallet, setIsEditingWallet] = useState(false);
  const [walletInput, setWalletInput] = useState(
    walletAddress || '0x71C9...89A4F2B'
  );
  const [newTxTitle, setNewTxTitle] = useState('');
  const [newTxAmount, setNewTxAmount] = useState('');
  const [newTxType, setNewTxType] = useState<'incoming' | 'outgoing'>('incoming');

  if (!isOpen) return null;

  const totalRevenue = transactions
    .filter((t) => t.type === 'incoming' || t.type === 'revenue')
    .reduce((acc, t) => acc + Math.abs(t.amountUsd), 0);
  const totalExpenses = transactions
    .filter((t) => t.type === 'outgoing' || t.type === 'expense')
    .reduce((acc, t) => acc + Math.abs(t.amountUsd), 0);
  const netBalance = totalRevenue - totalExpenses;

  const handleSaveWallet = (e: React.FormEvent) => {
    e.preventDefault();
    if (!walletInput.trim()) return;
    onUpdateWalletAddress(walletInput.trim());
    setIsEditingWallet(false);
  };

  const handleAddTxSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(newTxAmount);
    if (!newTxTitle.trim() || isNaN(amt) || amt <= 0) return;
    onAddTransaction({
      titleFa: newTxTitle.trim(),
      startupCategoryFa:
        newTxType === 'incoming' ? 'درآمد پروژه' : 'هزینه عملیاتی',
      amountUsd: newTxType === 'incoming' ? amt : -amt,
      type: newTxType,
      txHash: `0x${Math.random().toString(16).slice(2, 6)}...${Math.random()
        .toString(16)
        .slice(2, 6)}`,
      status: 'confirmed',
    });
    setNewTxTitle('');
    setNewTxAmount('');
  };

  const handleSohrabSpeak = () => {
    speakText(
      `درود، من سهراب، حسابدار ارشد دفتر مالی پتروس هستم. موجودی خالص خزانه شما ${netBalance.toLocaleString()} دلار است. تمامی ایجنت‌ها طبق سیاست اولویت ابزار رایگان تنظیم شده‌اند.`,
      'fa-IR'
    );
  };

  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-md animate-fadeIn"
    >
      <div
        className="w-full max-w-4xl max-h-[88vh] flex flex-col rounded-3xl border border-amber-400/30 shadow-[0_32px_90px_rgba(0,0,0,0.88)] overflow-hidden"
        style={{
          background:
            'linear-gradient(160deg, rgba(16, 14, 10, 0.94) 0%, rgba(8, 11, 20, 0.97) 100%)',
          backdropFilter: 'blur(28px)',
        }}
      >
        {/* Header with Sohrab (Permanent Accountant) */}
        <div className="p-5 sm:p-6 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300 font-bold text-lg shadow-inner">
              س
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-bold text-white">
                  دفتر مالی و حسابداری مشترک (سهراب — حسابدار ارشد)
                </h2>
                <button
                  type="button"
                  onClick={handleSohrabSpeak}
                  className="px-2.5 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/30 text-amber-200 text-xs flex items-center gap-1 transition-colors"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  گزارش صوتی سهراب
                </button>
              </div>
              <p className="text-xs text-slate-300 mt-1">
                مدیریت یکپارچه کیف‌پول، تراکنش‌های ورودی و خروجی، هزینه‌های استارتاپ و سیاست اولویت ابزارهای رایگان (Free-First Policy)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onEnter3DFinancialOffice();
                onClose();
              }}
              className={`px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                isInside3DFinancialOffice
                  ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200'
                  : 'bg-amber-500/20 hover:bg-amber-500/30 border-amber-400/40 text-amber-200'
              }`}
            >
              <Building2 className="w-4 h-4" />
              {isInside3DFinancialOffice
                ? 'در حال مشاهده اتاق سه‌بعدی مالی'
                : 'ورود به اتاق سه‌بعدی دفتر مالی'}
            </button>
            <button
              type="button"
              onClick={() => {
                stopSpeech();
                onClose();
              }}
              className="p-2 rounded-xl bg-white/5 hover:bg-rose-500/20 border border-white/10 text-slate-300 hover:text-rose-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6">
          {/* Wallet Management & Financial KPIs */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3.5">
            {/* Connected Wallet Card */}
            <div className="md:col-span-2 p-4 rounded-2xl bg-white/[0.04] border border-white/10 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400 flex items-center gap-1.5">
                  <Wallet className="w-4 h-4 text-amber-400" />
                  کیف‌پول متصل به استارتاپ
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setWalletInput(walletAddress || '');
                      setIsEditingWallet(true);
                    }}
                    className="px-2 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-[11px] text-cyan-300 flex items-center gap-1"
                  >
                    <Edit3 className="w-3 h-3" />
                    ویرایش
                  </button>
                  {walletAddress && (
                    <button
                      type="button"
                      onClick={() => onUpdateWalletAddress(null)}
                      className="px-2 py-1 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-[11px] text-rose-300 flex items-center gap-1"
                    >
                      <Trash2 className="w-3 h-3" />
                      حذف
                    </button>
                  )}
                </div>
              </div>

              {isEditingWallet ? (
                <form onSubmit={handleSaveWallet} className="mt-2 flex gap-2">
                  <input
                    type="text"
                    value={walletInput}
                    onChange={(e) => setWalletInput(e.target.value)}
                    placeholder="0x... آدرس کیف‌پول"
                    dir="ltr"
                    className="flex-1 bg-black/40 border border-amber-400/40 rounded-xl px-3 py-1.5 text-xs text-white font-mono"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 rounded-xl bg-amber-500/25 border border-amber-400/40 text-amber-200 text-xs font-semibold"
                  >
                    ذخیره
                  </button>
                </form>
              ) : (
                <div className="mt-2 flex items-center justify-between">
                  <span
                    dir="ltr"
                    className="font-mono text-sm font-bold text-white tracking-wider"
                  >
                    {walletAddress || 'کیف‌پولی متصل نیست (کلیک روی ویرایش)'}
                  </span>
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded-md ${
                      walletAddress
                        ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/30'
                        : 'bg-slate-700/40 text-slate-400'
                    }`}
                  >
                    {walletAddress ? 'متصل و فعال' : 'قطع شده'}
                  </span>
                </div>
              )}
            </div>

            {/* Balance & Revenue/Expense Cards */}
            <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-400/25">
              <span className="text-xs text-emerald-300">موجودی خالص خزانه</span>
              <p dir="ltr" className="text-xl font-bold text-white font-mono mt-1 text-right">
                ${netBalance.toLocaleString()}
              </p>
              <span className="text-[11px] text-emerald-400/80">
                ورودی کل: +${totalRevenue.toLocaleString()}
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-rose-950/20 border border-rose-400/25">
              <span className="text-xs text-rose-300">هزینه‌های استارتاپ و ابزارها</span>
              <p dir="ltr" className="text-xl font-bold text-white font-mono mt-1 text-right">
                -${totalExpenses.toLocaleString()}
              </p>
              <span className="text-[11px] text-amber-300">
                صرفه‌جویی با ابزار رایگان: ۹۴٪
              </span>
            </div>
          </div>

          {/* Free-First Tool Usage Policy & Paid Tool Approvals */}
          <div className="p-4 rounded-2xl bg-cyan-950/20 border border-cyan-400/25 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-cyan-400" />
                <h3 className="text-sm font-bold text-white">
                  سیاست مصرف ابزارها (Free-First Policy) و تاییدیه‌های مالی
                </h3>
              </div>
              <span className="text-[11px] px-2.5 py-0.5 rounded-md bg-cyan-500/15 border border-cyan-400/30 text-cyan-300">
                اجبار به اولویت ابزار رایگان فعال است
              </span>
            </div>
            <p className="text-xs text-slate-300">
              ایجنت‌های پتروس موظف هستند ابتدا از ابزارهای رایگان و متن‌باز استفاده کنند. در صورت نیاز به سرویس پولی، درخواست زیر برای تایید شما ارسال می‌شود:
            </p>

            <div className="space-y-2">
              {toolApprovals.map((item) => (
                <div
                  key={item.id}
                  className="p-3 rounded-xl bg-black/35 border border-white/10 flex flex-wrap items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-white">
                        {item.toolName}
                      </span>
                      <span className="text-[11px] px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 font-mono">
                        {item.costLabel}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 mt-1">{item.reasonFa}</p>
                    <p className="text-[11px] text-emerald-300 mt-0.5">
                      جایگزین رایگان پیشنهادی سهراب: {item.freeAlternativeFa}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {item.status === 'pending_approval' ? (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            onResolveToolApproval(item.id, 'free_active')
                          }
                          className="px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-200 text-xs font-semibold transition-colors"
                        >
                          استفاده از جایگزین رایگان ($0)
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onResolveToolApproval(item.id, 'approved')
                          }
                          className="px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-200 text-xs font-semibold transition-colors"
                        >
                          تایید پرداخت ({item.costLabel})
                        </button>
                      </>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-400/30 text-emerald-300">
                        <Check className="w-3.5 h-3.5" />
                        {item.status === 'free_active'
                          ? 'در حال استفاده از نسخه رایگان ($0)'
                          : 'پرداخت تایید شد'}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Ledger & Add Transaction */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-white">
                دفتر کل تراکنش‌های ورودی و خروجی استارتاپ
              </h3>
              <form onSubmit={handleAddTxSubmit} className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={newTxTitle}
                  onChange={(e) => setNewTxTitle(e.target.value)}
                  placeholder="عنوان تراکنش جدید..."
                  className="bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white"
                />
                <input
                  type="number"
                  value={newTxAmount}
                  onChange={(e) => setNewTxAmount(e.target.value)}
                  placeholder="مبلغ ($)"
                  className="w-24 bg-white/5 border border-white/10 rounded-xl px-2.5 py-1.5 text-xs text-white font-mono"
                />
                <select
                  value={newTxType}
                  onChange={(e) =>
                    setNewTxType(e.target.value as 'incoming' | 'outgoing')
                  }
                  className="bg-slate-900 border border-white/10 rounded-xl px-2.5 py-1.5 text-xs text-white"
                >
                  <option value="incoming">ورودی (درآمد)</option>
                  <option value="outgoing">خروجی (هزینه)</option>
                </select>
                <button
                  type="submit"
                  className="px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-200 text-xs font-semibold flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  ثبت در دفتر کل
                </button>
              </form>
            </div>

            <div className="space-y-2">
              {transactions.map((tx) => {
                const isPositive =
                  tx.type === 'incoming' || tx.type === 'revenue';
                return (
                  <div
                    key={tx.id}
                    className="p-3 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                          isPositive
                            ? 'bg-emerald-500/15 text-emerald-400'
                            : 'bg-rose-500/15 text-rose-400'
                        }`}
                      >
                        {isPositive ? (
                          <ArrowDownLeft className="w-4 h-4" />
                        ) : (
                          <ArrowUpRight className="w-4 h-4" />
                        )}
                      </div>
                      <div>
                        <p className="text-xs sm:text-sm font-medium text-white">
                          {tx.titleFa}
                        </p>
                        <span className="text-[11px] text-slate-400">
                          {tx.startupCategoryFa} • {tx.timestamp}
                        </span>
                      </div>
                    </div>
                    <span
                      dir="ltr"
                      className={`text-sm font-mono font-bold ${
                        isPositive ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {isPositive ? '+' : '-'}$
                      {Math.abs(tx.amountUsd).toLocaleString()}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default FinancialOfficeModal;
