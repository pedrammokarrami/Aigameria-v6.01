import { useState, useEffect, useRef, useCallback } from 'react';
import { AtelierScene3D } from './components/AtelierScene3D';
import { SpatialBottomDock } from './components/SpatialBottomDock';
import { LivePreviewModal } from './components/LivePreviewModal';
import { TokenManagerModal } from './components/TokenManagerModal';
import { TopNavigationHud } from './components/TopNavigationHud';
import { AgentInspectorPanel } from './components/AgentInspectorPanel';
import { StartupCategoryModal } from './components/StartupCategoryModal';
import { FinancialOfficeModal } from './components/FinancialOfficeModal';
import { ReportingAndOnboardingModal } from './components/ReportingAndOnboardingModal';
import { AigameriaHome } from './components/spatial/AigameriaHome';
import { AuthSession, SpatialModuleDefinition } from './types/spatial';
import {
  createAuthenticatedSession,
  loadHydratedModules,
  loadPersistedAuthSession,
  recordModuleLaunch,
  registerModuleInList,
  resetUsageStorageOnly,
  saveHydratedModules,
  savePersistedAuthSession,
  toggleModuleHiddenInList,
  unregisterModuleInList,
} from './engine/moduleRegistry';
import {
  CameraPresetId,
  DialogueTurn,
  EmployeeRoleId,
  ExtractedProjectIntent,
  PaidToolApprovalItem,
  ReportingPreferences,
  StartupCategoryId,
  StartupOnboardingAnswers,
  StudioThemeId,
  TokenMetrics,
  WalletTransaction,
} from './types/petros';
import {
  calculateNextTokenMetrics,
  detectStartupCategory,
  extractProjectIntent,
} from './utils/intentExtractor';
import {
  clearEnvironmentCache,
  getCachedEnvironmentIds,
  INITIAL_TOOL_APPROVALS,
  INITIAL_WALLET_TRANSACTIONS,
  isEnvironmentCached,
  markEnvironmentCached,
  STARTUP_CATEGORY_LIST,
  STARTUP_ENVIRONMENT_PACKAGES,
} from './utils/environmentCatalog';
import { soundEngine } from './utils/soundEngine';

const ALL_ROOM_IDS: StartupCategoryId[] = [
  ...STARTUP_CATEGORY_LIST,
  'financial_office',
];

const INITIAL_GREETING_TURN: DialogueTurn = {
  id: 'init-welcome',
  userText: '',
  layaText:
    'به اتاق فرماندهی سه‌بعدی پتروس خوش آمدید! از نوار لینک اتاق‌ها در بالا می‌توانید مستقیماً وارد هر یک از ۱۲ اتاق تخصصی و دفتر مالی مشترک شوید یا روی کاراکترها و ابزارهای سه‌بعدی کلیک کنید.',
  timestamp: Date.now(),
};

const INITIAL_TOKEN_METRICS: TokenMetrics = {
  sessionTokensUsed: 1450,
  tokenBudget: 100000,
  activeModel: 'Petros Cyber Command v4.5',
  cacheHitRatio: 96.4,
  buildsCompleted: 0,
  agentDistribution: {
    layaArchitect: 420,
    petrosCore: 530,
    ariaDesign: 310,
    kianSystems: 190,
  },
};

function parseRoomIdFromHash(hash: string): StartupCategoryId | null {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (cleaned.startsWith('room/')) {
    const roomSlug = cleaned.slice('room/'.length).trim() as StartupCategoryId;
    if (ALL_ROOM_IDS.includes(roomSlug)) {
      return roomSlug;
    }
  }
  return null;
}

export default function App() {
  const [viewMode, setViewMode] = useState<'home' | 'studio'>(() => {
    if (typeof window !== 'undefined' && parseRoomIdFromHash(window.location.hash)) {
      return 'studio';
    }
    return 'home';
  });
  const [authSession, setAuthSession] = useState<AuthSession>(() =>
    loadPersistedAuthSession()
  );
  const [spatialModules, setSpatialModules] = useState<SpatialModuleDefinition[]>(() =>
    loadHydratedModules()
  );

  const [theme, setTheme] = useState<StudioThemeId>('obsidian');
  const [cameraPreset, setCameraPreset] = useState<CameraPresetId>('portrait');
  const [startupCategory, setStartupCategory] = useState<StartupCategoryId>(
    () => {
      if (typeof window !== 'undefined') {
        const fromHash = parseRoomIdFromHash(window.location.hash);
        if (fromHash) return fromHash;
      }
      return 'software';
    }
  );
  const [cachedCategoryIds, setCachedCategoryIds] = useState<
    StartupCategoryId[]
  >(() => getCachedEnvironmentIds());
  const [isConstructingHologram, setIsConstructingHologram] =
    useState<boolean>(false);
  const [hologramProgress, setHologramProgress] = useState<number>(100);

  const [selectedAgentId, setSelectedAgentId] =
    useState<EmployeeRoleId | null>(null);
  const [isAudioEnabled, setIsAudioEnabled] = useState<boolean>(false);

  const [latestTurn, setLatestTurn] = useState<DialogueTurn>(
    INITIAL_GREETING_TURN
  );
  const [completedIntent, setCompletedIntent] =
    useState<ExtractedProjectIntent | null>(null);
  const [spawnedAgentIds, setSpawnedAgentIds] = useState<EmployeeRoleId[]>([
    'laya',
  ]);
  const [activeJoiningLabel, setActiveJoiningLabel] = useState<string>('');
  const [isBuilding, setIsBuilding] = useState<boolean>(false);
  const [buildProgress, setBuildProgress] = useState<number>(0);

  // Modals State
  const [isPreviewOpen, setIsPreviewOpen] = useState<boolean>(false);
  const [isTokenModalOpen, setIsTokenModalOpen] = useState<boolean>(false);
  const [isCategoriesModalOpen, setIsCategoriesModalOpen] =
    useState<boolean>(false);
  const [isFinancialModalOpen, setIsFinancialModalOpen] =
    useState<boolean>(false);
  const [onboardingModalTab, setOnboardingModalTab] = useState<
    'onboarding' | 'reporting' | null
  >(null);

  // Wallet & Shared Financial Office State
  const [walletAddress, setWalletAddress] = useState<string | null>(
    '0x71C9...89A4F2B'
  );
  const [transactions, setTransactions] = useState<WalletTransaction[]>(
    INITIAL_WALLET_TRANSACTIONS
  );
  const [toolApprovals, setToolApprovals] = useState<PaidToolApprovalItem[]>(
    INITIAL_TOOL_APPROVALS
  );

  // Configurable Agent Reporting State
  const [reportingPrefs, setReportingPrefs] = useState<ReportingPreferences>({
    level: 'milestones',
    notifyAgentActivity: true,
    notifyErrorsAndBlockers: true,
    requireToolApproval: true,
    notifyCompletion: true,
    voiceResponsesEnabled: true,
  });

  const [tokenMetrics, setTokenMetrics] = useState<TokenMetrics>(
    INITIAL_TOKEN_METRICS
  );

  const timersRef = useRef<number[]>([]);
  const hologramIntervalRef = useRef<number | null>(null);

  const clearAllTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'vision') {
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
    }
  }, [theme]);

  useEffect(() => {
    soundEngine.updateWorkspaceState(spawnedAgentIds.length, isBuilding);
  }, [spawnedAgentIds.length, isBuilding]);

  useEffect(() => {
    return () => {
      clearAllTimers();
      if (hologramIntervalRef.current) {
        window.clearInterval(hologramIntervalRef.current);
      }
    };
  }, []);

  const handleToggleAudio = () => {
    const nextState = soundEngine.toggle();
    setIsAudioEnabled(nextState);
    if (nextState) {
      soundEngine.updateWorkspaceState(spawnedAgentIds.length, isBuilding);
    }
  };

  const triggerSelectStartupCategory = useCallback(
    (targetCat: StartupCategoryId) => {
      if (hologramIntervalRef.current) {
        window.clearInterval(hologramIntervalRef.current);
        hologramIntervalRef.current = null;
      }

      setStartupCategory(targetCat);
      setSelectedAgentId(null);

      const pkg = STARTUP_ENVIRONMENT_PACKAGES[targetCat];
      const routePath = pkg.roomRoutePath || `#/room/${targetCat}`;
      const toolsList = (
        pkg.toolsSummaryFa ?? pkg.equipmentProps.map((e) => e.labelFa)
      ).join('، ');

      if (
        typeof window !== 'undefined' &&
        window.location.hash !== routePath
      ) {
        window.history.replaceState(null, '', routePath);
      }

      if (isEnvironmentCached(targetCat)) {
        setIsConstructingHologram(false);
        setHologramProgress(100);
        setLatestTurn((prev) => ({
          ...prev,
          id: `cat-${Date.now()}`,
          layaText: `وارد «${pkg.titleFa}» شدید (${routePath}). ابزارهای سه‌بعدی اتاق: ${toolsList}.`,
        }));
        return;
      }

      // First-time visit: Play 3D Holographic Environment Construction Transition (0% -> 100%)
      setIsConstructingHologram(true);
      setHologramProgress(12);

      let currentProg = 12;
      hologramIntervalRef.current = window.setInterval(() => {
        currentProg += 18;
        soundEngine.playHologramPulse(currentProg / 100);
        if (currentProg >= 100) {
          if (hologramIntervalRef.current) {
            window.clearInterval(hologramIntervalRef.current);
            hologramIntervalRef.current = null;
          }
          setHologramProgress(100);
          setIsConstructingHologram(false);
          markEnvironmentCached(targetCat);
          setCachedCategoryIds(getCachedEnvironmentIds());
          setLatestTurn((prev) => ({
            ...prev,
            id: `holo-done-${Date.now()}`,
            layaText: `ساخت هولوگرافیک «${pkg.titleFa}» کامل شد و ابزارهای سه‌بعدی (${toolsList}) در اتاق مستقر شدند.`,
          }));
        } else {
          setHologramProgress(currentProg);
        }
      }, 140);
    },
    []
  );

  useEffect(() => {
    savePersistedAuthSession(authSession);
  }, [authSession]);

  useEffect(() => {
    saveHydratedModules(spatialModules);
  }, [spatialModules]);

  // Sync URL hash links (#/room/software, #/room/medical, ...) with active 3D room or Home
  useEffect(() => {
    const onHashChange = () => {
      const roomFromHash = parseRoomIdFromHash(window.location.hash);
      if (roomFromHash) {
        setViewMode('studio');
        if (roomFromHash !== startupCategory) {
          triggerSelectStartupCategory(roomFromHash);
        }
      } else {
        setViewMode('home');
      }
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [startupCategory, triggerSelectStartupCategory]);

  const handleEnter3DRoomRoute = useCallback(
    (roomPath: string) => {
      const roomId = parseRoomIdFromHash(roomPath) || 'software';
      setViewMode('studio');
      triggerSelectStartupCategory(roomId);
    },
    [triggerSelectStartupCategory]
  );

  const handleReturnAigameriaHome = useCallback(() => {
    setViewMode('home');
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', '#/');
    }
  }, []);

  const handleClearEnvironmentCache = () => {
    clearEnvironmentCache();
    setCachedCategoryIds(getCachedEnvironmentIds());
  };

  const handleSendPrompt = (userPrompt: string) => {
    clearAllTimers();

    const detectedStartupCat = detectStartupCategory(userPrompt);
    if (detectedStartupCat !== startupCategory) {
      triggerSelectStartupCategory(detectedStartupCat);
    }

    const extracted = extractProjectIntent(userPrompt);
    const requiredRoles = extracted.requiredRoleIds || ['laya'];

    setLatestTurn({
      id: `turn-${Date.now()}`,
      userText: userPrompt,
      layaText: extracted.layaFriendlyReply,
      timestamp: Date.now(),
      intent: extracted,
    });

    if (
      extracted.isGeneralConversation ||
      (requiredRoles.length === 1 && requiredRoles[0] === 'laya')
    ) {
      setSpawnedAgentIds(['laya']);
      setIsBuilding(false);
      setActiveJoiningLabel('');
      return;
    }

    if (requiredRoles.length === 2) {
      const specialistId = requiredRoles[1];
      const pkg = STARTUP_ENVIRONMENT_PACKAGES[detectedStartupCat];
      const specialistRole = pkg.agents[specialistId];
      const displayName =
        specialistRole.customNameFa ||
        (specialistId === 'petros'
          ? 'پتروس'
          : specialistId === 'aria'
            ? 'آریا'
            : 'کیان');
      const specialistName = `${displayName} (${specialistRole.roleTitleFa})`;

      setIsBuilding(true);
      setBuildProgress(25);
      setActiveJoiningLabel(
        `لایا درخواست را بررسی کرد · فراخوانی ${specialistName} به اتاق...`
      );

      const t1 = window.setTimeout(() => {
        soundEngine.playDoorChime();
        setSpawnedAgentIds(['laya', specialistId]);
        setBuildProgress(65);
        setActiveJoiningLabel(
          `${specialistName} از درِ اتاق وارد شد · روشن شدن سیستم کاری...`
        );
      }, 550);

      const t2 = window.setTimeout(() => {
        setBuildProgress(100);
        setIsBuilding(false);
        setActiveJoiningLabel('');
        setCompletedIntent(extracted);
        setTokenMetrics((prev) => calculateNextTokenMetrics(userPrompt, prev));
      }, 2900);

      timersRef.current = [t1, t2];
      return;
    }

    // Full End-to-End Multi-Disciplinary Platform Project
    setSpawnedAgentIds(['laya']);
    setIsBuilding(true);
    setBuildProgress(15);
    setActiveJoiningLabel(
      'لایا معماری پروژه را تحلیل کرد · فراخوانی تیم متخصصین به نوبت...'
    );

    const t1 = window.setTimeout(() => {
      soundEngine.playDoorChime();
      setSpawnedAgentIds(['laya', 'petros']);
      setBuildProgress(38);
      if (reportingPrefs.level !== 'results_only') {
        setActiveJoiningLabel(
          'لایا ایجنت مهندسی کدنویسی (پتروس) را فراخوانی کرد · ورود از درِ اتاق و فعال‌سازی سیستم...'
        );
      }
    }, 450);

    const t2 = window.setTimeout(() => {
      soundEngine.playDoorChime();
      setSpawnedAgentIds(['laya', 'petros', 'aria']);
      setBuildProgress(68);
      if (reportingPrefs.level !== 'results_only') {
        setActiveJoiningLabel(
          'لایا ایجنت طراحی رابط کاربری (آریا) را فراخوانی کرد · ورود از درِ اتاق و روشن شدن مانیتورها...'
        );
      }
    }, 1850);

    const t3 = window.setTimeout(() => {
      soundEngine.playDoorChime();
      setSpawnedAgentIds(['laya', 'petros', 'aria', 'kian']);
      setBuildProgress(92);
      if (reportingPrefs.level !== 'results_only') {
        setActiveJoiningLabel(
          'لایا ایجنت استراتژی و مارکتینگ (کیان) را فراخوانی کرد · استقرار در ایستگاه کاری...'
        );
      }
    }, 3250);

    const t4 = window.setTimeout(() => {
      setBuildProgress(100);
      setIsBuilding(false);
      setActiveJoiningLabel('');
      setCompletedIntent(extracted);
      setTokenMetrics((prev) => calculateNextTokenMetrics(userPrompt, prev));
    }, 5750);

    timersRef.current = [t1, t2, t3, t4];
  };

  const handleDirectMessageAgent = (
    agentId: EmployeeRoleId,
    message: string
  ) => {
    const pkg = STARTUP_ENVIRONMENT_PACKAGES[startupCategory];
    const agentRole = pkg.agents[agentId];
    const agentName =
      agentRole.customNameFa ||
      (agentId === 'laya'
        ? 'لایا'
        : agentId === 'petros'
          ? 'پتروس'
          : agentId === 'aria'
            ? 'آریا'
            : 'کیان');
    if (!spawnedAgentIds.includes(agentId)) {
      soundEngine.playDoorChime();
      setSpawnedAgentIds((prev) => [...prev, agentId]);
    }
    setLatestTurn({
      id: `direct-${Date.now()}`,
      userText: `پیام به ${agentName}: ${message}`,
      layaText: `${agentName} (${agentRole.roleTitleFa}): «درخواست شما برای "${message}" دریافت شد. در حال اعمال تغییرات روی ${agentRole.deliverablesFa[0]} هستم.»`,
      timestamp: Date.now(),
    });
  };

  const handleLaunchStartupOnboarding = (
    answers: StartupOnboardingAnswers,
    category: StartupCategoryId
  ) => {
    triggerSelectStartupCategory(category);
    const fullPrompt = `ساخت ${answers.productName} با ایده ${answers.businessIdea} برای بازار هدف ${answers.targetMarket} و بودجه ${answers.budgetRange}`;
    handleSendPrompt(fullPrompt);
  };

  const handleToggleAgents = () => {
    clearAllTimers();
    soundEngine.playDoorChime();
    if (spawnedAgentIds.length > 1) {
      setSpawnedAgentIds(['laya']);
      if (selectedAgentId && selectedAgentId !== 'laya') {
        setSelectedAgentId(null);
      }
    } else {
      setSpawnedAgentIds(['laya', 'petros', 'aria', 'kian']);
    }
  };

  const handleSelectAgentIn3D = (agentId: EmployeeRoleId | null) => {
    if (agentId && !spawnedAgentIds.includes(agentId)) {
      soundEngine.playDoorChime();
      setSpawnedAgentIds((prev) => [...prev, agentId]);
    }
    setSelectedAgentId(agentId);
  };

  const handleAddTransaction = (
    tx: Omit<WalletTransaction, 'id' | 'timestamp'>
  ) => {
    const newTx: WalletTransaction = {
      ...tx,
      id: `tx-${Date.now()}`,
      timestamp: 'هم‌اکنون',
    };
    setTransactions((prev) => [newTx, ...prev]);
  };

  const handleResolveToolApproval = (
    id: string,
    decision: 'approved' | 'free_active'
  ) => {
    setToolApprovals((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        if (decision === 'approved') {
          handleAddTransaction({
            titleFa: `تایید اشتراک ابزار: ${item.toolName}`,
            startupCategoryFa: 'ابزارهای هوش مصنوعی و کلود',
            amountUsd: -29,
            type: 'expense',
            txHash: '0x7c12...49e1',
            status: 'confirmed',
          });
        }
        return { ...item, status: decision };
      })
    );
  };

  const handleOptimizeCache = () => {
    setTokenMetrics((prev) => ({
      ...prev,
      sessionTokensUsed: Math.max(
        400,
        Math.round(prev.sessionTokensUsed * 0.65)
      ),
      cacheHitRatio: 99.1,
    }));
  };

  const handleUpdateBudget = (newBudget: number) => {
    setTokenMetrics((prev) => ({
      ...prev,
      tokenBudget: newBudget,
    }));
  };

  const activeCategory =
    latestTurn.intent?.category ?? completedIntent?.category ?? null;
  const areAllEmployeesSummoned = spawnedAgentIds.length === 4;

  const netBalanceUsd =
    transactions
      .filter((t) => t.type === 'incoming' || t.type === 'revenue')
      .reduce((s, t) => s + Math.abs(t.amountUsd), 0) -
    transactions
      .filter((t) => t.type === 'outgoing' || t.type === 'expense')
      .reduce((s, t) => s + Math.abs(t.amountUsd), 0);

  return (
    <>
      {viewMode === 'home' ? (
        <AigameriaHome
          auth={authSession}
          modules={spatialModules}
          onSignIn={(name, email) => setAuthSession(createAuthenticatedSession(name, email))}
          onSignOut={() => setAuthSession({ status: 'guest' })}
          onRecordLaunch={(moduleId) =>
            setSpatialModules((prev) => recordModuleLaunch(prev, moduleId))
          }
          onRegisterModule={(mod) =>
            setSpatialModules((prev) => registerModuleInList(prev, mod))
          }
          onUnregisterModule={(id) =>
            setSpatialModules((prev) => unregisterModuleInList(prev, id))
          }
          onToggleModuleHidden={(id) =>
            setSpatialModules((prev) => toggleModuleHiddenInList(prev, id))
          }
          onResetUsage={() =>
            setSpatialModules((prev) => resetUsageStorageOnly(prev))
          }
          onEnter3DRoom={handleEnter3DRoomRoute}
          onOpenExistingModal={(modalKey) => {
            if (modalKey === 'categories') setIsCategoriesModalOpen(true);
            if (modalKey === 'financial') setIsFinancialModalOpen(true);
            if (modalKey === 'onboarding') setOnboardingModalTab('onboarding');
            if (modalKey === 'tokens') setIsTokenModalOpen(true);
          }}
        />
      ) : (
        <main
          dir="rtl"
          data-state={
            isBuilding ? 'building' : completedIntent ? 'project-ready' : 'idle'
          }
          data-employees={
            areAllEmployeesSummoned ? 'inside-at-desks' : 'laya-first-ready'
          }
          className="relative w-screen h-screen overflow-hidden select-none"
        >
          {/* Top Navigation HUD: Return Home + Wallet & Financial Office + Room Selector */}
          <TopNavigationHud
            startupCategory={startupCategory}
            cachedIds={cachedCategoryIds}
            walletAddress={walletAddress}
            netBalanceUsd={netBalanceUsd}
            isAudioEnabled={isAudioEnabled}
            onToggleAudio={handleToggleAudio}
            onSelectCategory={triggerSelectStartupCategory}
            onOpenCategoriesModal={() => setIsCategoriesModalOpen(true)}
            onOpenFinancialModal={() => setIsFinancialModalOpen(true)}
            onEditWalletQuick={() => setIsFinancialModalOpen(true)}
            onRemoveWalletQuick={() => setWalletAddress(null)}
            onOpenOnboardingModal={() => setOnboardingModalTab('onboarding')}
            onOpenReportingModal={() => setOnboardingModalTab('reporting')}
            onOpenTokenModal={() => setIsTokenModalOpen(true)}
            onOpenArtifactDrawer={() => setIsPreviewOpen(true)}
            onFocusRoomTools={() => {
              setSelectedAgentId(null);
              setCameraPreset((prev) => (prev === 'table' ? 'portrait' : 'table'));
            }}
            onReturnHome={handleReturnAigameriaHome}
            hasBlueprint={Boolean(completedIntent)}
            spawnedAgentIds={spawnedAgentIds}
            selectedAgentId={selectedAgentId}
            onSelectAgent={handleSelectAgentIn3D}
            isConstructingHologram={isConstructingHologram}
            hologramProgress={hologramProgress}
          />

          {/* 1. Live 3D Luxury Enclosed Studio (Atelier) Background Canvas */}
          <AtelierScene3D
            theme={theme}
            isBuilding={isBuilding}
            areEmployeesSummoned={areAllEmployeesSummoned}
            spawnedAgentIds={spawnedAgentIds}
            cameraPreset={cameraPreset}
            activeTopic={completedIntent?.topicTitle}
            activeCategory={activeCategory}
            startupCategory={startupCategory}
            selectedAgentId={selectedAgentId}
            onSelectAgent={handleSelectAgentIn3D}
            isConstructingHologram={isConstructingHologram}
            hologramProgress={hologramProgress}
          />

          {/* Interactive 3D Agent Inspector Panel */}
          <AgentInspectorPanel
            agentId={selectedAgentId}
            startupCategory={startupCategory}
            isProcessing={isBuilding}
            completedIntent={completedIntent}
            onClose={() => setSelectedAgentId(null)}
            onSelectAgent={(id) => handleSelectAgentIn3D(id)}
            onDirectMessageAgent={handleDirectMessageAgent}
            onOpenArtifactDrawer={() => setIsPreviewOpen(true)}
            spawnedAgentIds={spawnedAgentIds}
          />

          {/* 2. Spatial Glass Subtitle Card & Bottom Voice/Text Composer */}
          <SpatialBottomDock
            latestTurn={latestTurn}
            isBuilding={isBuilding}
            buildProgress={buildProgress}
            activeJoiningLabel={activeJoiningLabel}
            spawnedCount={spawnedAgentIds.length}
            completedIntent={completedIntent}
            areEmployeesSummoned={areAllEmployeesSummoned}
            theme={theme}
            cameraPreset={cameraPreset}
            onSendPrompt={handleSendPrompt}
            onToggleEmployeesSummoned={handleToggleAgents}
            onOpenPreview={() => setIsPreviewOpen(true)}
            onOpenTokenModal={() => setIsTokenModalOpen(true)}
            onChangeTheme={setTheme}
            onChangeCamera={setCameraPreset}
          />
        </main>
      )}

      {/* 3. 12 Startup Categories Selector & Holographic Cache Manager Modal */}
      <StartupCategoryModal
        isOpen={isCategoriesModalOpen}
        activeStartupCategory={startupCategory}
        cachedIds={cachedCategoryIds}
        onSelectCategory={(cat) => {
          setViewMode('studio');
          triggerSelectStartupCategory(cat);
        }}
        onClearCache={handleClearEnvironmentCache}
        onClose={() => setIsCategoriesModalOpen(false)}
      />

      {/* 4. Shared Financial Office & Wallet Modal */}
      <FinancialOfficeModal
        isOpen={isFinancialModalOpen}
        walletAddress={walletAddress}
        onUpdateWalletAddress={setWalletAddress}
        transactions={transactions}
        onAddTransaction={handleAddTransaction}
        toolApprovals={toolApprovals}
        onResolveToolApproval={handleResolveToolApproval}
        onEnter3DFinancialOffice={() => {
          setViewMode('studio');
          triggerSelectStartupCategory('financial_office');
        }}
        isInside3DFinancialOffice={
          viewMode === 'studio' && startupCategory === 'financial_office'
        }
        onClose={() => setIsFinancialModalOpen(false)}
      />

      {/* 5. Startup Creation Onboarding Flow & Configurable Agent Reporting Modal */}
      <ReportingAndOnboardingModal
        isOpen={onboardingModalTab !== null}
        initialTab={onboardingModalTab || 'onboarding'}
        reportingPrefs={reportingPrefs}
        onUpdateReportingPrefs={setReportingPrefs}
        onLaunchStartupOnboarding={(answers, cat) => {
          setViewMode('studio');
          handleLaunchStartupOnboarding(answers, cat);
        }}
        onClose={() => setOnboardingModalTab(null)}
      />

      {/* 6. Dynamic Topic Interactive Live Preview Modal */}
      <LivePreviewModal
        isOpen={isPreviewOpen}
        intent={completedIntent}
        onClose={() => setIsPreviewOpen(false)}
      />

      {/* 7. Token & Agent Compute Management Modal */}
      <TokenManagerModal
        isOpen={isTokenModalOpen}
        metrics={tokenMetrics}
        onClose={() => setIsTokenModalOpen(false)}
        onOptimizeCache={handleOptimizeCache}
        onUpdateBudget={handleUpdateBudget}
      />
    </>
  );
}
