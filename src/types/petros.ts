export type StudioThemeId = 'obsidian' | 'vision' | 'amber';

export type ProjectDomainCategory =
  | 'sports'
  | 'beauty'
  | 'realestate'
  | 'crypto'
  | 'cafe'
  | 'medical'
  | 'ecommerce'
  | 'custom';

/**
 * 12 Main Startup Categories + Dedicated Shared Financial Office
 */
export type StartupCategoryId =
  | 'software'
  | 'medical'
  | 'industrial'
  | 'entertainment'
  | 'biotech'
  | 'agriculture'
  | 'energy'
  | 'finance'
  | 'construction'
  | 'commerce'
  | 'education'
  | 'robotics'
  | 'financial_office';

export type EmployeeRoleId = 'laya' | 'petros' | 'aria' | 'kian';

export type EmployeeAnimationState =
  | 'outside_idle'
  | 'walking_in'
  | 'sitting_down'
  | 'working'
  | 'walking_out';

export interface EmployeePersona {
  id: EmployeeRoleId;
  nameFa: string;
  roleFa: string;
  personalityTraitFa: string;
  gender: 'female' | 'male';
  skinHex: number;
  hairHex: number;
  hairStyle: 'bun' | 'textured_short' | 'bob' | 'side_part';
  jacketHex: number;
  shirtHex: number;
  accentHex: number;
  workStyle: 'director' | 'coder' | 'designer' | 'strategist';
  deskPosition: [number, number, number];
  deskRotationY: number;
  outsidePosition: [number, number, number];
}

export interface RoomEnvironmentDecor {
  category: ProjectDomainCategory;
  environmentNameFa: string;
  ambientAccentHex: number;
  secondaryAccentHex: number;
  wallArtStyle:
    | 'athletic_rings'
    | 'botanical_arch'
    | 'skyline_grid'
    | 'quantum_nodes'
    | 'roastery_crest'
    | 'helix_pulse'
    | 'atelier_halo';
  propsListFa: string[];
}

export interface ProductItem {
  id: string;
  title: string;
  subtitle: string;
  price: string;
  numericPrice: number;
  tag: string;
  metrics: string;
  image?: string;
}

export interface InteractiveScheduleItem {
  id: string;
  title: string;
  instructorOrSpec: string;
  timeSlot: string;
  capacity: string;
  intensity: string;
}

export interface ExtractedProjectIntent {
  rawPrompt: string;
  topicTitle: string;
  category: ProjectDomainCategory;
  startupCategory?: StartupCategoryId;
  previewButtonLabel: string;
  layaFriendlyReply: string;
  brandName: string;
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  primaryCta: string;
  secondaryCta: string;
  heroImage: string;
  secondaryImage: string;
  accentHex: string;
  roomDecor: RoomEnvironmentDecor;
  stats: { label: string; value: string }[];
  products: ProductItem[];
  programs: InteractiveScheduleItem[];
  isGeneralConversation?: boolean;
  requiredRoleIds?: EmployeeRoleId[];
}

export interface DialogueTurn {
  id: string;
  userText: string;
  layaText: string;
  timestamp: number;
  intent?: ExtractedProjectIntent;
}

export interface TokenMetrics {
  sessionTokensUsed: number;
  tokenBudget: number;
  activeModel: string;
  cacheHitRatio: number;
  buildsCompleted: number;
  agentDistribution: {
    layaArchitect: number;
    petrosCore: number;
    ariaDesign: number;
    kianSystems: number;
  };
}

export type CameraPresetId = 'portrait' | 'wide' | 'laya' | 'table';

/**
 * Specialist Agent Task & Deliverable Metadata per Startup Environment
 */
export interface AgentEnvironmentAssignment {
  agentId: EmployeeRoleId;
  customNameFa?: string;
  roleTitleFa: string;
  roleTitleEn: string;
  currentTaskFa: string;
  spokenExplanationFa: string;
  deliverablesFa: string[];
  artifacts: Array<{
    name: string;
    type: string;
    status: 'completed' | 'in_progress';
  }>;
}

/**
 * Downloadable 3D Startup Environment Definition
 */
export interface StartupEnvironmentPackage {
  id: StartupCategoryId;
  indexNumber: number;
  shortTitleFa?: string;
  roomRoutePath?: string;
  toolsSummaryFa?: string[];
  titleFa: string;
  titleEn: string;
  subtitleFa: string;
  descriptionFa: string;
  version: string;
  packageSizeMb: number;
  accentHex: number;
  secondaryHex: number;
  floorHex: number;
  wallHex: number;
  screenHeaderEn: string;
  screenSubEn: string;
  architectureHighlightsFa: string[];
  freeToolsFa?: string[];
  openSourceModelsFa?: string[];
  freeSourcesFa?: Array<{
    name: string;
    source: string;
    license: string;
    url: string;
  }>;
  equipmentProps: Array<{
    url: string;
    height: number;
    pos: [number, number, number];
    rotY: number;
    labelFa: string;
  }>;
  agents: Record<EmployeeRoleId, AgentEnvironmentAssignment>;
}

/**
 * Configurable Agent Reporting Preferences
 */
export type ReportingLevelId =
  | 'results_only'
  | 'milestones'
  | 'detailed'
  | 'all_activity';

export interface ReportingPreferences {
  level: ReportingLevelId;
  notifyAgentActivity: boolean;
  notifyErrorsAndBlockers: boolean;
  requireToolApproval: boolean;
  notifyCompletion: boolean;
  voiceResponsesEnabled: boolean;
}

/**
 * Shared Wallet & Financial System Types
 */
export interface WalletTransaction {
  id: string;
  timestamp: string;
  type: 'incoming' | 'outgoing' | 'expense' | 'revenue';
  titleFa: string;
  startupCategoryFa: string;
  amountUsd: number;
  txHash: string;
  status: 'confirmed' | 'pending';
}

export interface PaidToolApprovalItem {
  id: string;
  toolName: string;
  provider: string;
  reasonFa: string;
  benefitFa: string;
  costLabel: string;
  freeAlternativeFa: string;
  status: 'free_active' | 'pending_approval' | 'approved';
}

export interface StartupOnboardingAnswers {
  productName: string;
  businessIdea: string;
  targetMarket: string;
  budgetRange: string;
  preferredApproach: string;
  scaleType: 'experiment' | 'full_startup';
}
