import React, { useState } from 'react';
import {
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  X,
  CheckCircle2,
  Cpu,
  Send,
  FileCode2,
  Layers,
  Sparkles,
} from 'lucide-react';
import type {
  EmployeeRoleId,
  ExtractedProjectIntent,
  StartupCategoryId,
} from '../types/petros';
import { STARTUP_ENVIRONMENT_PACKAGES } from '../utils/environmentCatalog';
import { STUDIO_EMPLOYEES } from '../utils/intentExtractor';
import { speakText, stopSpeech } from '../utils/soundEngine';

interface AgentInspectorPanelProps {
  agentId: EmployeeRoleId | null;
  startupCategory: StartupCategoryId;
  isProcessing: boolean;
  completedIntent: ExtractedProjectIntent | null;
  onClose: () => void;
  onSelectAgent: (id: EmployeeRoleId) => void;
  onDirectMessageAgent: (agentId: EmployeeRoleId, message: string) => void;
  onOpenArtifactDrawer: () => void;
  spawnedAgentIds: EmployeeRoleId[];
}

export const AgentInspectorPanel: React.FC<AgentInspectorPanelProps> = ({
  agentId,
  startupCategory,
  isProcessing,
  completedIntent,
  onClose,
  onSelectAgent,
  onDirectMessageAgent,
  onOpenArtifactDrawer,
  spawnedAgentIds,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [directMessage, setDirectMessage] = useState('');

  if (!agentId) return null;

  const pkg =
    STARTUP_ENVIRONMENT_PACKAGES[startupCategory] ||
    STARTUP_ENVIRONMENT_PACKAGES.software;
  const domainRole = pkg.agents[agentId];
  const basePersona =
    STUDIO_EMPLOYEES.find((e) => e.id === agentId) || STUDIO_EMPLOYEES[0];

  const agentDisplayName = domainRole.customNameFa || basePersona.nameFa;
  const baseHex = `#${basePersona.accentHex.toString(16).padStart(6, '0')}`;

  const handleToggleSpeech = () => {
    if (isSpeaking) {
      stopSpeech();
      setIsSpeaking(false);
      return;
    }
    setIsSpeaking(true);
    speakText(
      `${agentDisplayName}، ${domainRole.roleTitleFa}. ${domainRole.spokenExplanationFa}`,
      'fa-IR',
      () => setIsSpeaking(false)
    );
  };

  const handleSendDirect = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = directMessage.trim();
    if (!trimmed) return;
    onDirectMessageAgent(agentId, trimmed);
    setDirectMessage('');
  };

  return (
    <div
      dir="rtl"
      className={`fixed z-40 transition-all duration-300 ${
        isExpanded
          ? 'top-16 bottom-24 right-4 left-4 md:left-auto md:w-[460px]'
          : 'top-20 right-4 w-[calc(100vw-2rem)] sm:w-[370px]'
      }`}
    >
      <div
        className="h-full flex flex-col justify-between overflow-hidden rounded-2xl border border-cyan-400/25 shadow-[0_24px_64px_rgba(0,0,0,0.65)]"
        style={{
          background:
            'linear-gradient(155deg, rgba(8, 16, 32, 0.86) 0%, rgba(5, 10, 22, 0.92) 100%)',
          backdropFilter: 'blur(24px)',
        }}
      >
        {/* Top Header */}
        <div className="p-4 border-b border-white/10 flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center border border-white/20 text-white font-bold text-base shadow-inner"
              style={{
                background: `linear-gradient(135deg, ${baseHex}44, ${baseHex}15)`,
                boxShadow: `0 0 20px ${baseHex}33`,
              }}
            >
              {agentDisplayName.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-white font-bold text-sm sm:text-base">
                  {agentDisplayName}
                </h3>
                <span className="text-[11px] px-2 py-0.5 rounded-md bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 font-medium">
                  {isProcessing ? 'در حال پردازش فعال' : 'آماده به کار'}
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                {domainRole.roleTitleFa}
              </p>
              <p className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">
                {domainRole.roleTitleEn}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleToggleSpeech}
              title={isSpeaking ? 'توقف گزارش صوتی' : 'پخش گزارش صوتی ایجنت'}
              className={`p-2 rounded-lg border transition-colors ${
                isSpeaking
                  ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200'
                  : 'bg-white/5 border-white/10 text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              {isSpeaking ? (
                <VolumeX className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setIsExpanded((prev) => !prev)}
              title={isExpanded ? 'نمای فشرده' : 'باز کردن جزئیات کامل'}
              className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            >
              {isExpanded ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                stopSpeech();
                onClose();
              }}
              title="بستن پنل ایجنت"
              className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-rose-300 hover:bg-rose-500/15 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Agent Switcher Bar */}
        <div className="px-4 py-2 bg-black/25 border-b border-white/5 flex items-center gap-1.5 overflow-x-auto">
          <span className="text-[11px] text-slate-400 ml-1 shrink-0">
            متخصصین حاضر:
          </span>
          {STUDIO_EMPLOYEES.map((emp) => {
            const isInside = spawnedAgentIds.includes(emp.id);
            const isCurrent = emp.id === agentId;
            const empColor = `#${emp.accentHex.toString(16).padStart(6, '0')}`;
            return (
              <button
                key={emp.id}
                type="button"
                onClick={() => onSelectAgent(emp.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 shrink-0 ${
                  isCurrent
                    ? 'bg-cyan-500/25 border border-cyan-400/50 text-white shadow-sm'
                    : isInside
                      ? 'bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10'
                      : 'bg-white/[0.02] border border-white/5 text-slate-500 hover:text-slate-300'
                }`}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{
                    backgroundColor: isInside ? empColor : '#475569',
                  }}
                />
                <span>{emp.nameFa}</span>
              </button>
            );
          })}
        </div>

        {/* Body Content */}
        <div className="p-4 space-y-3.5 overflow-y-auto flex-1">
          {/* Current Task Card */}
          <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10">
            <div className="flex items-center justify-between text-xs text-cyan-300 mb-1">
              <span className="flex items-center gap-1.5 font-semibold">
                <Cpu className="w-3.5 h-3.5" />
                مسئولیت فعلی در {pkg.titleFa}
              </span>
              <span className="text-[11px] text-emerald-400 font-mono">ACTIVE</span>
            </div>
            <p className="text-xs sm:text-sm text-white font-medium leading-relaxed">
              {domainRole.currentTaskFa}
            </p>
          </div>

          {/* Spoken Explanation / Status Report */}
          <div className="p-3 rounded-xl bg-cyan-950/25 border border-cyan-400/20">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] text-cyan-300 font-semibold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                توضیحات مستقیم {agentDisplayName}
              </span>
              <button
                type="button"
                onClick={handleToggleSpeech}
                className="text-[11px] text-cyan-300 hover:text-cyan-100 underline cursor-pointer"
              >
                {isSpeaking ? 'توقف صدا' : 'شنیدن صدای ایجنت'}
              </button>
            </div>
            <p className="text-xs text-slate-200 leading-relaxed">
              «{domainRole.spokenExplanationFa}»
            </p>
          </div>

          {/* Connected Free AI Tools & APIs for this Room */}
          {pkg.freeToolsFa && pkg.freeToolsFa.length > 0 && (
            <div className="p-2.5 rounded-xl bg-emerald-950/20 border border-emerald-500/20">
              <span className="text-[10px] text-emerald-300 font-semibold flex items-center gap-1 mb-1">
                <Cpu className="w-3 h-3 text-emerald-400" />
                ابزارها و هوش مصنوعی رایگان متصل (Free-First):
              </span>
              <div className="flex flex-wrap gap-1">
                {pkg.freeToolsFa.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-black/40 border border-emerald-500/25 text-emerald-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Expanded Section: Deliverables, Artifacts & Blueprint */}
          {isExpanded && (
            <div className="space-y-3 pt-1 animate-fadeIn">
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                <h4 className="text-xs font-semibold text-slate-200 mb-2 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-cyan-400" />
                  خروجی‌ها و ماژول‌های تحویلی ایجنت
                </h4>
                <ul className="space-y-1.5">
                  {domainRole.deliverablesFa.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 text-xs text-slate-300 bg-black/25 px-2.5 py-1.5 rounded-lg border border-white/5"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {domainRole.artifacts.length > 0 && (
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                  <h4 className="text-xs font-semibold text-slate-200 mb-2">
                    فایل‌ها و آرتیفکت‌های تولیدشده:
                  </h4>
                  <div className="space-y-1.5">
                    {domainRole.artifacts.map((art, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between text-xs bg-black/30 px-2.5 py-1.5 rounded-lg border border-white/5"
                      >
                        <span className="font-mono text-cyan-300">
                          {art.name}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          {art.type} •{' '}
                          {art.status === 'completed' ? 'تکمیل‌شده' : 'در حال ساخت'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {completedIntent && (
                <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-400/25 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-emerald-300">
                      معماری و پیش‌نمایش زنده پروژه آماده است
                    </p>
                    <p className="text-[11px] text-slate-300 mt-0.5">
                      {completedIntent.topicTitle}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenArtifactDrawer}
                    className="px-3 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs font-semibold hover:bg-emerald-500/30 transition-colors flex items-center gap-1.5 shrink-0"
                  >
                    <FileCode2 className="w-3.5 h-3.5" />
                    مشاهده کد و خروجی
                  </button>
                </div>
              )}
            </div>
          )}

          {!isExpanded && (
            <button
              type="button"
              onClick={() => setIsExpanded(true)}
              className="w-full py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs text-cyan-300 font-medium transition-colors flex items-center justify-center gap-1.5"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              مشاهده جزئیات کامل، فایل‌های خروجی و گفتگوی مستقیم
            </button>
          )}
        </div>

        {/* Direct Agent Instruction Input */}
        <form
          onSubmit={handleSendDirect}
          className="p-3 bg-black/40 border-t border-white/10 flex items-center gap-2"
        >
          <input
            type="text"
            value={directMessage}
            onChange={(e) => setDirectMessage(e.target.value)}
            placeholder={`دستور یا سوال مستقیم از ${agentDisplayName}...`}
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-400/50"
          />
          <button
            type="submit"
            disabled={!directMessage.trim()}
            className="p-2 rounded-xl bg-cyan-500/25 border border-cyan-400/40 text-cyan-200 hover:bg-cyan-500/35 disabled:opacity-40 transition-colors"
            title="ارسال پیام مستقیم به ایجنت"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
export default AgentInspectorPanel;
