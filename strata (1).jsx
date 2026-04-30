import React, { useState, useMemo } from 'react';
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
  RadialBarChart, RadialBar, PolarAngleAxis,
} from 'recharts';
import {
  LayoutGrid, Users, Layers, FileBarChart, Settings, Bell, Search,
  ChevronDown, ChevronRight, ChevronUp, ArrowRight, ArrowUp, ArrowDown,
  AlertTriangle, Flame, Zap, Activity, TrendingUp, TrendingDown,
  Award, DollarSign, Heart, Coffee, Eye, MessageSquare, Clock, Target,
  Sparkles, Shield, Building2, Briefcase, MapPin, Filter, Download,
  Calendar, MoreHorizontal, ArrowUpRight, Play, RefreshCw, Info, X,
  Database, GitBranch, Brain, Crosshair, Compass, BookOpenCheck,
  CheckCircle2, Hash, ChevronsRight, CornerDownRight,
} from 'lucide-react';

// ============================================================
// BRAND + DESIGN TOKENS — STRATA enterprise system
// ============================================================
const C = {
  // Sidebar (dark)
  navBg: '#161227',
  navBgHi: '#1F1A36',
  navBorder: '#2A2447',
  navText: '#E4E0F2',
  navMuted: '#9089AC',
  navDim: '#5C557A',

  // Canvas (light)
  canvas: '#F4F4F7',
  canvasHi: '#FAFAFC',
  surface: '#FFFFFF',
  border: '#E6E6EC',
  borderHi: '#D6D6DE',
  ink: '#0E0B1F',
  inkSoft: '#3D3955',
  muted: '#6B6880',
  dim: '#9D9AB0',
  faint: '#C7C5D1',

  // Brand
  brand: '#6D44F2',
  brandHi: '#7C5AF5',
  brandSoft: '#EFEAFE',
  brandFaint: '#F7F4FF',
  teal: '#0EA5A5',
  tealSoft: '#DCFAFA',
  amber: '#E89614',
  amberSoft: '#FCF1DF',
  rose: '#E04062',
  roseSoft: '#FCE5EA',
  emerald: '#15A36E',
  emeraldSoft: '#DCF5E9',

  // Risk levels
  rCrit: '#E04062',
  rCritSoft: '#FCE5EA',
  rHigh: '#E89614',
  rHighSoft: '#FCF1DF',
  rMed: '#5B8FF0',
  rMedSoft: '#E5EEFC',
  rLow: '#15A36E',
  rLowSoft: '#DCF5E9',

  // 5-layer system colors
  L1: '#5B8FF0',  // Raw — blue
  L2: '#15A36E',  // Derived — green
  L3: '#E89614',  // Flags — amber
  L4: '#A855F7',  // Patterns — purple
  L5: '#161227',  // Final — navy
};

const riskMeta = (s) => {
  if (s >= 70) return { label: 'High', color: C.rCrit, soft: C.rCritSoft, key: 'high' };
  if (s >= 40) return { label: 'Medium', color: C.rHigh, soft: C.rHighSoft, key: 'medium' };
  return { label: 'Low', color: C.rLow, soft: C.rLowSoft, key: 'low' };
};

// ============================================================
// PERSONAS — five hierarchy levels
// ============================================================
const PERSONAS = [
  {
    id: 'ceo', label: 'CEO / Board', name: 'Sarah Mitchell', initials: 'SM',
    scope: 'Enterprise · 12,847 employees',
    headline: 'Workforce stability is the single biggest risk to our 2026 plan.',
    focus: 'enterprise',
  },
  {
    id: 'chro', label: 'CHRO', name: 'Priya Krishnan', initials: 'PK', current: true,
    scope: 'All BUs · 12,847 employees · 47 leaders',
    headline: '128 employees are at high risk of leaving in the next 6 months.',
    focus: 'org',
  },
  {
    id: 'vp', label: 'VP Engineering', name: 'David Park', initials: 'DP',
    scope: 'Engineering · 4,212 employees',
    headline: 'Platform group risk is climbing faster than other engineering orgs.',
    focus: 'bu',
  },
  {
    id: 'dir', label: 'Director', name: 'Marcus Liu', initials: 'ML',
    scope: 'Platform Group · 412 employees',
    headline: 'Auth Team has 4 critical-risk reports — manager intervention needed.',
    focus: 'group',
  },
  {
    id: 'mgr', label: 'People Manager', name: 'Anita Rao', initials: 'AR',
    scope: 'Auth Team · 8 direct reports',
    headline: '2 of your direct reports are at critical risk this week.',
    focus: 'team',
  },
];

// ============================================================
// 5-LAYER FRAMEWORK — the core architecture
// ============================================================
const FRAMEWORK = [
  {
    n: 1, label: 'Raw Metrics', sub: 'What is happening?',
    color: C.L1, count: 32,
    examples: ['Login Time', 'Active Time', 'Idle Time', 'Tenure', 'Salary', 'Rating', 'Survey Score', 'Leaves'],
  },
  {
    n: 2, label: 'Derived Signals', sub: 'What changed?',
    color: C.L2, count: 14,
    examples: ['Activity Δ', 'Productivity Δ', 'Idle Ratio', 'AAC vs Benchmark', 'Salary vs Market', 'Promo Delay'],
  },
  {
    n: 3, label: 'Indicators / Flags', sub: 'Is this signal risky?',
    color: C.L3, count: 21,
    examples: ['Activity Drop > 20%', 'Idle Ratio > 25%', 'No Promo > 18mo', 'Engagement < 60', 'Mgr Rating < 3/5'],
  },
  {
    n: 4, label: 'Risk Patterns', sub: 'What type of risk?',
    color: C.L4, count: 4,
    examples: ['Burnout', 'Disengagement', 'Opportunity', 'Instability'],
  },
  {
    n: 5, label: 'Final Risk Score', sub: 'How likely to leave?',
    color: C.L5, count: 1,
    examples: ['0–100 score', 'Probability of exit', 'Confidence band', 'Time horizon'],
  },
];

// ============================================================
// EXECUTIVE KPIs (for CHRO view)
// ============================================================
const EXEC_KPIS = {
  riskIndex: 34,
  riskTrend: +2.4,
  critical: 128,
  criticalDelta: +18,
  high: 487,
  predicted12mo: 11.2,
  predictedDelta: +0.8,
  backfillCost: 47.3, // millions
  savedYTD: 8.1, // millions
  savedFromExits: 31,
  interventionsActive: 142,
};

// ============================================================
// ORG HIERARCHY — for cascade view
// ============================================================
const ORG = {
  name: 'GlobalCorp Inc',
  headcount: 12847,
  risk: 34,
  atRisk: 615,
  children: [
    {
      name: 'Engineering', head: 'David Park', headcount: 4212, risk: 41,
      atRisk: 287, trend: +5,
      children: [
        { name: 'Platform Group', head: 'Marcus Liu', headcount: 412, risk: 58, atRisk: 64, trend: +9, isHotspot: true },
        { name: 'Product Group', head: 'Sara Chen', headcount: 1840, risk: 38, atRisk: 102, trend: +2 },
        { name: 'Infrastructure', head: 'Yuki Tanaka', headcount: 1124, risk: 34, atRisk: 58, trend: -1 },
        { name: 'ML / AI', head: 'Olivia Brennan', headcount: 836, risk: 31, atRisk: 63, trend: 0 },
      ],
    },
    {
      name: 'Sales', head: 'Maria Santos', headcount: 2812, risk: 47,
      atRisk: 198, trend: +7, isHotspot: true,
      children: [
        { name: 'Enterprise Sales', head: 'Roberto Silva', headcount: 940, risk: 54, atRisk: 78, trend: +11, isHotspot: true },
        { name: 'Mid-Market', head: 'Carmen Diaz', headcount: 1240, risk: 44, atRisk: 84, trend: +5 },
        { name: 'SDR / BDR', head: 'Jonas Lindqvist', headcount: 632, risk: 41, atRisk: 36, trend: +3 },
      ],
    },
    {
      name: 'Operations', head: 'Alex Thompson', headcount: 2104, risk: 28,
      atRisk: 71, trend: -2,
      children: [
        { name: 'Customer Ops', head: 'Fatima Al-Rashid', headcount: 1280, risk: 31, atRisk: 48, trend: 0 },
        { name: 'Supply Chain', head: 'Pedro Alvarez', headcount: 824, risk: 24, atRisk: 23, trend: -4 },
      ],
    },
    {
      name: 'Customer Success', head: 'Kenji Watanabe', headcount: 1547, risk: 25,
      atRisk: 32, trend: -3,
      children: [],
    },
    {
      name: 'Marketing', head: 'Jordan Chen', headcount: 812, risk: 22,
      atRisk: 14, trend: -1,
      children: [],
    },
    {
      name: 'Finance', head: 'Robert Williams', headcount: 614, risk: 19,
      atRisk: 8, trend: -2,
      children: [],
    },
    {
      name: 'HR / Legal / Other', head: 'Hannah Schmidt', headcount: 746, risk: 17,
      atRisk: 5, trend: 0,
      children: [],
    },
  ],
};

// ============================================================
// 4 RISK PATTERNS
// ============================================================
const PATTERNS = [
  {
    id: 'burnout', label: 'Burnout Risk', color: C.rCrit, soft: C.rCritSoft,
    icon: Flame, count: 184, confidence: 82, sevenDayDelta: +12,
    desc: 'High workload, declining productivity, irregular activity',
    flags: ['Activity Δ < −20%', 'Idle Ratio > 25%', 'Hours > 10/day', 'Leave balance unused'],
    topAction: 'Reduce workload + mandatory time-off',
  },
  {
    id: 'disengage', label: 'Disengagement', color: C.amber, soft: C.amberSoft,
    icon: Heart, count: 142, confidence: 67, sevenDayDelta: +6,
    desc: 'Activity declining, idle time increasing, low consistency',
    flags: ['Engagement < 60', 'Calendar density ↓', 'Survey score < 3', 'Skipped 1:1s'],
    topAction: 'Stay interview within 14 days',
  },
  {
    id: 'opportunity', label: 'Opportunity', color: C.brand, soft: C.brandSoft,
    icon: Award, count: 98, confidence: 71, sevenDayDelta: +3,
    desc: 'High performer, low salary growth, no promotion',
    flags: ['Rating top quartile', 'No promo > 18mo', 'Salary < market', 'High peer-quit pull'],
    topAction: 'Comp review + promotion case',
  },
  {
    id: 'instability', label: 'Instability', color: C.L4, soft: '#F4ECFF',
    icon: Zap, count: 63, confidence: 58, sevenDayDelta: -2,
    desc: 'Irregular patterns, fluctuating behavior, attendance issues',
    flags: ['Login pattern changed', 'Attendance < 80%', 'Mgr rating ↓', 'Peer cluster exits'],
    topAction: 'Manager 1:1 + role-fit review',
  },
];

// ============================================================
// HOTSPOTS — top 5 places to focus attention
// ============================================================
const HOTSPOTS = [
  { team: 'Enterprise Sales · West', leader: 'Roberto Silva', initials: 'RS', headcount: 312, atRisk: 41, pct: 13.1, score: 62, pattern: 'Opportunity', trend: +14 },
  { team: 'Auth Team', leader: 'Anita Rao', initials: 'AR', headcount: 8, atRisk: 4, pct: 50.0, score: 67, pattern: 'Burnout', trend: +21 },
  { team: 'Platform Storage', leader: 'Marcus Liu', initials: 'ML', headcount: 24, atRisk: 8, pct: 33.3, score: 58, pattern: 'Disengagement', trend: +12 },
  { team: 'Mid-Market APAC', leader: 'Carmen Diaz', initials: 'CD', headcount: 184, atRisk: 28, pct: 15.2, score: 51, pattern: 'Opportunity', trend: +8 },
  { team: 'ML Research', leader: 'Olivia Brennan', initials: 'OB', headcount: 96, atRisk: 11, pct: 11.5, score: 47, pattern: 'Instability', trend: +6 },
];

// ============================================================
// 6-MONTH TREND DATA
// ============================================================
const TREND = [
  { month: 'May', risk: 28, predicted: 28, attrition: 9.4 },
  { month: 'Jun', risk: 29, predicted: 29, attrition: 9.6 },
  { month: 'Jul', risk: 30, predicted: 30, attrition: 9.9, event: 'Q2 reviews' },
  { month: 'Aug', risk: 32, predicted: 31, attrition: 10.4 },
  { month: 'Sep', risk: 33, predicted: 32, attrition: 10.7, event: 'Comp cycle' },
  { month: 'Oct', risk: 34, predicted: 33, attrition: 11.2 },
];

// RISK DISTRIBUTION
const DIST = [
  { range: '0–9', count: 4280, level: 'low' },
  { range: '10–19', count: 3140, level: 'low' },
  { range: '20–29', count: 2380, level: 'low' },
  { range: '30–39', count: 1240, level: 'medium' },
  { range: '40–49', count: 980, level: 'medium' },
  { range: '50–59', count: 600, level: 'medium' },
  { range: '60–69', count: 487, level: 'high' },
  { range: '70–79', count: 280, level: 'high' },
  { range: '80–89', count: 124, level: 'high' },
  { range: '90–100', count: 36, level: 'high' },
];

// ============================================================
// THREE DETAILED TABLES — Individual / Team / Business Unit
// ============================================================
const INDIVIDUALS = [
  {
    id: 'EMP10234', name: 'Arjun Singh', initials: 'AS', role: 'Senior SWE', dept: 'Platform · Auth',
    manager: 'Anita Rao', tenure: 4.2, lastPromo: 26, salaryVsMarket: -18,
    rating: 3.8, engagement: 52, burnout: 78, activityChange: -28,
    idleRatio: 32, score: 78, pattern: 'Burnout', topDriver: 'High Workload',
    horizon: '< 60 days', status: 'In review',
  },
  {
    id: 'EMP10412', name: 'Meera Iyer', initials: 'MI', role: 'Staff Engineer', dept: 'Platform · Storage',
    manager: 'Marcus Liu', tenure: 6.8, lastPromo: 22, salaryVsMarket: -22,
    rating: 4.4, engagement: 61, burnout: 54, activityChange: -12,
    idleRatio: 18, score: 71, pattern: 'Opportunity', topDriver: 'Comp Gap',
    horizon: '60–90 days', status: 'Comp review',
  },
  {
    id: 'EMP10847', name: 'Rajesh Patel', initials: 'RP', role: 'Account Executive', dept: 'Enterprise Sales · West',
    manager: 'Roberto Silva', tenure: 2.4, lastPromo: 0, salaryVsMarket: -8,
    rating: 4.1, engagement: 48, burnout: 42, activityChange: -8,
    idleRatio: 14, score: 64, pattern: 'Opportunity', topDriver: 'No Promo',
    horizon: '90+ days', status: 'New flag',
  },
  {
    id: 'EMP11203', name: 'Sneha Kapoor', initials: 'SK', role: 'Software Engineer', dept: 'Platform · Auth',
    manager: 'Anita Rao', tenure: 1.4, lastPromo: 0, salaryVsMarket: -3,
    rating: 3.6, engagement: 41, burnout: 38, activityChange: -22,
    idleRatio: 28, score: 58, pattern: 'Disengagement', topDriver: 'Low Engagement',
    horizon: '90+ days', status: 'Stay interview',
  },
  {
    id: 'EMP09876', name: 'Vikram Joshi', initials: 'VJ', role: 'Engineering Manager', dept: 'Platform · Storage',
    manager: 'Marcus Liu', tenure: 5.1, lastPromo: 14, salaryVsMarket: -11,
    rating: 4.0, engagement: 64, burnout: 48, activityChange: -6,
    idleRatio: 16, score: 51, pattern: 'Instability', topDriver: 'Peer Exits',
    horizon: '90+ days', status: 'Monitoring',
  },
];

const TEAMS = [
  {
    name: 'Auth Team', leader: 'Anita Rao', initials: 'AR', dept: 'Platform · Engineering',
    headcount: 8, atRisk: 4, atRiskPct: 50.0, avgScore: 67, trend90: +21,
    pattern: 'Burnout', topDriver: 'Workload', predicted: 1.8, action: 'Urgent intervention',
  },
  {
    name: 'Enterprise Sales · West', leader: 'Roberto Silva', initials: 'RS', dept: 'Sales',
    headcount: 312, atRisk: 41, atRiskPct: 13.1, avgScore: 62, trend90: +14,
    pattern: 'Opportunity', topDriver: 'Comp Gap', predicted: 38, action: 'Comp + promo plan',
  },
  {
    name: 'Platform Storage', leader: 'Marcus Liu', initials: 'ML', dept: 'Platform · Engineering',
    headcount: 24, atRisk: 8, atRiskPct: 33.3, avgScore: 58, trend90: +12,
    pattern: 'Disengagement', topDriver: 'Mgr Change', predicted: 5, action: 'Manager coaching',
  },
  {
    name: 'Mid-Market APAC', leader: 'Carmen Diaz', initials: 'CD', dept: 'Sales',
    headcount: 184, atRisk: 28, atRiskPct: 15.2, avgScore: 51, trend90: +8,
    pattern: 'Opportunity', topDriver: 'No Promo', predicted: 22, action: 'Career path review',
  },
  {
    name: 'ML Research', leader: 'Olivia Brennan', initials: 'OB', dept: 'ML / AI',
    headcount: 96, atRisk: 11, atRiskPct: 11.5, avgScore: 47, trend90: +6,
    pattern: 'Instability', topDriver: 'Peer Exits', predicted: 9, action: 'Stabilize team',
  },
  {
    name: 'Customer Ops', leader: 'Fatima Al-Rashid', initials: 'FA', dept: 'Operations',
    headcount: 1280, atRisk: 48, atRiskPct: 3.7, avgScore: 31, trend90: 0,
    pattern: 'Mixed', topDriver: 'Tenure-stage', predicted: 134, action: 'Monitor',
  },
];

const BUSINESS_UNITS = [
  {
    name: 'Engineering', head: 'David Park', initials: 'DP', headcount: 4212,
    riskScore: 41, atRiskPct: 6.8, trend: +5, predicted: 472, backfill: 18.4,
    pattern: 'Burnout', action: 'Workload audit', status: 'critical',
  },
  {
    name: 'Sales', head: 'Maria Santos', initials: 'MS', headcount: 2812,
    riskScore: 47, atRiskPct: 7.0, trend: +7, predicted: 197, backfill: 12.8,
    pattern: 'Opportunity', action: 'Comp realignment', status: 'critical',
  },
  {
    name: 'Operations', head: 'Alex Thompson', initials: 'AT', headcount: 2104,
    riskScore: 28, atRiskPct: 3.4, trend: -2, predicted: 71, backfill: 4.2,
    pattern: 'Mixed', action: 'Maintain', status: 'stable',
  },
  {
    name: 'Customer Success', head: 'Kenji Watanabe', initials: 'KW', headcount: 1547,
    riskScore: 25, atRiskPct: 2.1, trend: -3, predicted: 32, backfill: 2.1,
    pattern: 'Stable', action: 'Maintain', status: 'stable',
  },
  {
    name: 'Marketing', head: 'Jordan Chen', initials: 'JC', headcount: 812,
    riskScore: 22, atRiskPct: 1.7, trend: -1, predicted: 14, backfill: 1.4,
    pattern: 'Stable', action: 'Maintain', status: 'stable',
  },
  {
    name: 'Finance', head: 'Robert Williams', initials: 'RW', headcount: 614,
    riskScore: 19, atRiskPct: 1.3, trend: -2, predicted: 8, backfill: 0.9,
    pattern: 'Stable', action: 'Maintain', status: 'stable',
  },
];

// ============================================================
// EXECUTIVE ACTIONS — what the CHRO should DO this week
// ============================================================
const EXEC_ACTIONS = [
  {
    priority: 'P0',
    headline: 'Approve out-of-cycle comp adjustments for 47 high-performers',
    detail: 'Compensation gap is the #1 driver across Sales and Engineering. ML model predicts $3.2M in retained productivity vs $1.8M in adjustment cost.',
    impact: '−21 risk pts',
    owner: 'CHRO + CFO',
    icon: DollarSign, color: C.rCrit,
  },
  {
    priority: 'P0',
    headline: 'Schedule 1:1 with VP Sales — Enterprise West cluster',
    detail: '41 of 312 reps are flagged. Pattern matches "Opportunity" cluster — same compensation lag with strong performance ratings. Single skip-level meeting expected to surface specifics.',
    impact: '−14 risk pts',
    owner: 'CHRO',
    icon: MessageSquare, color: C.rHigh,
  },
  {
    priority: 'P1',
    headline: 'Workload audit for Platform Auth Team',
    detail: '50% of team flagged as burnout risk. Manager (Anita Rao) has 11.2hr/day average across all reports. Reallocate two new initiatives away from this team for 90 days.',
    impact: '−18 risk pts',
    owner: 'CHRO + VP Eng',
    icon: Flame, color: C.rHigh,
  },
  {
    priority: 'P2',
    headline: 'Roll out Stay Interview program org-wide',
    detail: 'Pilot showed 34% reduction in early-tenure attrition. Operationalize across all teams with tenure < 18 months as a standing manager workflow.',
    impact: '−6 risk pts',
    owner: 'CHRO',
    icon: BookOpenCheck, color: C.brand,
  },
];

// ============================================================
// HELPERS
// ============================================================
const cn = (...c) => c.filter(Boolean).join(' ');
const fmt = (n) => n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 1 : 2)}K` : n.toLocaleString();

const Pill = ({ children, color, soft, size = 'sm', dot = false }) => (
  <span
    style={{
      display: 'inline-flex', alignItems: 'center', gap: dot ? 5 : 0,
      background: soft, color, borderRadius: 5, fontWeight: 600,
      fontSize: size === 'xs' ? 9 : 10,
      padding: size === 'xs' ? '2px 6px' : '3px 8px',
      letterSpacing: '0.04em', textTransform: 'uppercase', whiteSpace: 'nowrap',
      lineHeight: 1.4,
    }}
  >
    {dot && <span style={{ width: 5, height: 5, borderRadius: '50%', background: color }} />}
    {children}
  </span>
);

const Avatar = ({ initials, size = 30, tone = 'brand' }) => {
  const palettes = {
    brand: [C.brand, C.brandSoft],
    teal: [C.teal, C.tealSoft],
    amber: [C.amber, C.amberSoft],
    rose: [C.rose, C.roseSoft],
    emerald: [C.emerald, C.emeraldSoft],
  };
  const tones = ['brand', 'teal', 'amber', 'rose', 'emerald'];
  const t = palettes[tone === 'auto' ? tones[initials.charCodeAt(0) % 5] : tone];
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: t[1], color: t[0], display: 'flex',
      alignItems: 'center', justifyContent: 'center',
      fontSize: size <= 28 ? 10 : size <= 36 ? 11 : 13,
      fontWeight: 600, letterSpacing: 0.4, flexShrink: 0,
    }}>
      {initials}
    </div>
  );
};

const Mono = ({ children, size = 13, weight = 600, color }) => (
  <span style={{
    fontFamily: '"JetBrains Mono", ui-monospace, monospace',
    fontSize: size, fontWeight: weight, fontVariantNumeric: 'tabular-nums',
    letterSpacing: '-0.02em', color: color,
  }}>
    {children}
  </span>
);

const Trend = ({ value, inverted = false }) => {
  if (value === 0) return <span style={{ color: C.dim, fontSize: 10, fontFamily: 'JetBrains Mono' }}>— 0</span>;
  const up = value > 0;
  const isBad = inverted ? !up : up;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 2,
      color: isBad ? C.rose : C.emerald, fontFamily: 'JetBrains Mono',
      fontSize: 10, fontWeight: 600,
    }}>
      {up ? <ArrowUp size={9} strokeWidth={2.5} /> : <ArrowDown size={9} strokeWidth={2.5} />}
      {Math.abs(value).toFixed(value % 1 === 0 ? 0 : 1)}
    </span>
  );
};

const Sparkline = ({ data, color, width = 60, height = 18 }) => {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const r = max - min || 1;
  const pts = data.map((d, i) => `${(i / (data.length - 1)) * width},${height - ((d - min) / r) * height}`).join(' ');
  return (
    <svg width={width} height={height} style={{ display: 'block' }}>
      <polyline fill="none" stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" points={pts} />
      <circle cx={width} cy={height - ((data[data.length - 1] - min) / r) * height} r={2} fill={color} />
    </svg>
  );
};

const RiskBar = ({ value, max = 100, color, height = 6 }) => (
  <div style={{ height, background: '#F0F0F4', borderRadius: 3, overflow: 'hidden', flex: 1 }}>
    <div style={{
      height: '100%', width: `${(value / max) * 100}%`,
      background: color, borderRadius: 3,
      transformOrigin: 'left', animation: 'grow 0.8s cubic-bezier(0.22,1,0.36,1) backwards',
    }} />
  </div>
);

const Eyebrow = ({ children, color = C.muted }) => (
  <div style={{
    fontSize: 9, fontWeight: 700, letterSpacing: '0.10em',
    textTransform: 'uppercase', color,
  }}>{children}</div>
);

// ============================================================
// SIDEBAR
// ============================================================
function Sidebar({ persona, setPersona, navItem, setNavItem }) {
  return (
    <aside style={{
      width: 240, background: C.navBg, color: C.navText,
      borderRight: `1px solid ${C.navBorder}`, display: 'flex',
      flexDirection: 'column', position: 'sticky', top: 0, height: '100vh',
    }}>
      {/* Logo */}
      <div style={{ padding: '18px 18px 16px', borderBottom: `1px solid ${C.navBorder}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 30, height: 30, borderRadius: 8, position: 'relative',
            background: `linear-gradient(135deg, ${C.brand}, #4D2EBE)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 4px 12px -2px ${C.brand}50`,
          }}>
            <Layers size={15} color="#fff" strokeWidth={2.2} />
          </div>
          <div>
            <div style={{
              fontFamily: '"Bricolage Grotesque", serif', fontSize: 17,
              fontWeight: 700, letterSpacing: '-0.02em', color: '#fff',
            }}>STRATA</div>
            <div style={{ fontSize: 9, color: C.navMuted, letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: -2 }}>
              Retention Intelligence
            </div>
          </div>
        </div>
      </div>

      {/* Persona / Role switcher — KEY hierarchy feature */}
      <div style={{ padding: '14px 12px 4px' }}>
        <div style={{ fontSize: 9, color: C.navDim, letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 600, padding: '0 6px 8px' }}>
          View as
        </div>
        {PERSONAS.map((p) => {
          const active = p.id === persona.id;
          return (
            <button
              key={p.id}
              onClick={() => setPersona(p)}
              style={{
                width: '100%', textAlign: 'left', padding: '8px 10px', borderRadius: 7,
                background: active ? C.navBgHi : 'transparent',
                border: 'none', color: 'inherit', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 9, marginBottom: 2,
                fontFamily: 'inherit', position: 'relative',
                transition: 'background 0.12s',
              }}
              onMouseEnter={(e) => !active && (e.currentTarget.style.background = C.navBgHi)}
              onMouseLeave={(e) => !active && (e.currentTarget.style.background = 'transparent')}
            >
              {active && <span style={{ position: 'absolute', left: -1, top: 8, bottom: 8, width: 2, background: C.brand, borderRadius: 2 }} />}
              <Avatar initials={p.initials} size={26} tone={active ? 'brand' : 'auto'} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: active ? 600 : 500, color: active ? '#fff' : C.navText }}>
                  {p.label}
                </div>
                <div style={{ fontSize: 10, color: C.navMuted, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {p.name}
                </div>
              </div>
              {active && <Mono size={9} weight={600} color={C.brandHi}>● LIVE</Mono>}
            </button>
          );
        })}
      </div>

      {/* Navigation */}
      <nav style={{ padding: '14px 12px 0', flex: 1, borderTop: `1px solid ${C.navBorder}`, marginTop: 14 }}>
        <div style={{ fontSize: 9, color: C.navDim, letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 600, padding: '4px 6px 8px' }}>
          Workspace
        </div>
        {[
          { id: 'overview', label: 'Overview', icon: LayoutGrid, badge: null },
          { id: 'framework', label: 'Risk Framework', icon: Layers, badge: '5' },
          { id: 'patterns', label: 'Risk Patterns', icon: Crosshair, badge: '4' },
          { id: 'hierarchy', label: 'Org Hierarchy', icon: GitBranch, badge: null },
          { id: 'people', label: 'People', icon: Users, badge: '128' },
          { id: 'interventions', label: 'Interventions', icon: Compass, badge: '23' },
          { id: 'reports', label: 'Reports', icon: FileBarChart, badge: null },
        ].map((item) => {
          const Icon = item.icon;
          const active = item.id === navItem;
          return (
            <button
              key={item.id}
              onClick={() => setNavItem(item.id)}
              style={{
                width: '100%', textAlign: 'left', padding: '8px 10px', borderRadius: 7,
                background: active ? C.brand : 'transparent',
                border: 'none', color: active ? '#fff' : C.navText, cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 10, marginBottom: 2,
                fontFamily: 'inherit', fontSize: 12, fontWeight: active ? 600 : 500,
                transition: 'all 0.12s',
              }}
              onMouseEnter={(e) => !active && (e.currentTarget.style.background = C.navBgHi)}
              onMouseLeave={(e) => !active && (e.currentTarget.style.background = 'transparent')}
            >
              <Icon size={14} strokeWidth={2} />
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.badge && (
                <span style={{
                  background: active ? 'rgba(255,255,255,0.22)' : C.navBgHi,
                  color: active ? '#fff' : C.navMuted,
                  fontSize: 9, fontWeight: 600, padding: '2px 6px', borderRadius: 4,
                  fontFamily: 'JetBrains Mono',
                }}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* User */}
      <div style={{ padding: 12, borderTop: `1px solid ${C.navBorder}` }}>
        <div style={{
          background: C.navBgHi, borderRadius: 8, padding: 10,
          display: 'flex', alignItems: 'center', gap: 9,
        }}>
          <Avatar initials={persona.initials} size={32} tone="brand" />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {persona.name}
            </div>
            <div style={{ fontSize: 10, color: C.navMuted, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {persona.label}
            </div>
          </div>
          <Settings size={13} color={C.navMuted} />
        </div>
      </div>
    </aside>
  );
}

// ============================================================
// TOP BAR
// ============================================================
function TopBar({ navItem = 'overview' }) {
  const labels = {
    overview: 'Overview', framework: 'Risk Framework', patterns: 'Risk Patterns',
    hierarchy: 'Org Hierarchy', people: 'People', interventions: 'Interventions', reports: 'Reports',
  };
  return (
    <div style={{
      background: C.surface, borderBottom: `1px solid ${C.border}`,
      padding: '12px 28px', display: 'flex', alignItems: 'center', gap: 14,
      position: 'sticky', top: 0, zIndex: 40,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: C.muted, fontSize: 12 }}>
        <span>GlobalCorp Inc</span>
        <ChevronRight size={11} />
        <span>Retention</span>
        <ChevronRight size={11} />
        <span style={{ color: C.ink, fontWeight: 600 }}>{labels[navItem]}</span>
      </div>
      <div style={{ flex: 1 }} />
      <div style={{ position: 'relative' }}>
        <Search size={12} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: C.dim }} />
        <input className="input-bare" placeholder="Search employees, teams, BUs…" />
      </div>
      <button className="btn-ghost"><Calendar size={12} /> Last 90 days</button>
      <button className="btn-ghost"><Filter size={12} /> Filters</button>
      <button className="btn-ghost"><Download size={12} /> Export</button>
      <div style={{ width: 1, height: 22, background: C.border }} />
      <button className="btn-ghost icon-only" style={{ position: 'relative' }}>
        <Bell size={13} />
        <span style={{ position: 'absolute', top: 4, right: 4, width: 6, height: 6, background: C.rose, borderRadius: '50%' }} />
      </button>
    </div>
  );
}

// ============================================================
// HERO — persona-aware executive briefing
// ============================================================
function Hero({ persona }) {
  return (
    <section style={{
      background: `linear-gradient(135deg, ${C.navBg} 0%, #2A1F50 50%, ${C.brand} 200%)`,
      borderRadius: 14, padding: '28px 32px', color: '#fff',
      position: 'relative', overflow: 'hidden', marginBottom: 22,
    }}>
      {/* Decorative orbs */}
      <div style={{
        position: 'absolute', top: -80, right: -40, width: 280, height: 280,
        background: `radial-gradient(circle, ${C.brandHi}40, transparent 70%)`, pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: -100, right: 200, width: 300, height: 300,
        background: `radial-gradient(circle, ${C.teal}25, transparent 70%)`, pointerEvents: 'none',
      }} />

      <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr auto', gap: 32, alignItems: 'center' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <Pill color="#fff" soft="rgba(255,255,255,0.14)">{persona.label.toUpperCase()} VIEW</Pill>
            <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)' }}>{persona.scope}</span>
          </div>
          <h1 style={{
            fontFamily: '"Bricolage Grotesque", serif', fontSize: 28,
            fontWeight: 600, letterSpacing: '-0.025em', margin: 0,
            color: '#fff', lineHeight: 1.2,
          }}>
            Good morning, <span style={{ background: `linear-gradient(90deg, ${C.brandHi}, ${C.teal})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{persona.name.split(' ')[0]}</span>
          </h1>
          <p style={{
            fontSize: 14, color: 'rgba(255,255,255,0.78)', margin: '8px 0 0',
            maxWidth: 560, lineHeight: 1.5,
          }}>
            {persona.headline}
          </p>

          <div style={{ display: 'flex', gap: 8, marginTop: 18, flexWrap: 'wrap' }}>
            <button className="btn-hero-primary">
              <Sparkles size={12} /> Generate executive brief
            </button>
            <button className="btn-hero-ghost">
              <Play size={11} /> Walk through 4 priorities
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 18, alignItems: 'center' }}>
          {/* Workforce Risk Index gauge */}
          <div style={{ textAlign: 'center', position: 'relative' }}>
            <Eyebrow color="rgba(255,255,255,0.6)">Workforce Risk</Eyebrow>
            <div style={{ position: 'relative', width: 130, height: 130, marginTop: 6 }}>
              <ResponsiveContainer>
                <RadialBarChart innerRadius="78%" outerRadius="100%" startAngle={90} endAngle={90 - (EXEC_KPIS.riskIndex / 100) * 360} data={[{ value: EXEC_KPIS.riskIndex }]}>
                  <PolarAngleAxis type="number" domain={[0, 100]} dataKey="value" tick={false} />
                  <RadialBar background={{ fill: 'rgba(255,255,255,0.1)' }} dataKey="value" fill={C.amber} cornerRadius={10} />
                </RadialBarChart>
              </ResponsiveContainer>
              <div style={{
                position: 'absolute', inset: 0, display: 'flex',
                flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              }}>
                <Mono size={32} weight={600} color="#fff">{EXEC_KPIS.riskIndex}</Mono>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.6)', marginTop: -2 }}>/ 100</div>
              </div>
            </div>
            <div style={{ fontSize: 10, color: C.amber, marginTop: 4, fontWeight: 600 }}>
              <ArrowUp size={9} style={{ display: 'inline' }} strokeWidth={2.5} /> {EXEC_KPIS.riskTrend} vs last quarter
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// FRAMEWORK BANNER — the 5 layers visualised
// ============================================================
function FrameworkBanner() {
  return (
    <section className="card" style={{ padding: 20, marginBottom: 22 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 }}>
        <div>
          <Eyebrow color={C.brand}>HOW STRATA THINKS</Eyebrow>
          <h2 style={{
            fontFamily: '"Bricolage Grotesque", serif', fontSize: 17, fontWeight: 600,
            margin: '6px 0 4px', color: C.ink, letterSpacing: '-0.02em',
          }}>
            Five layers from raw data to executive action
          </h2>
          <p style={{ fontSize: 12, color: C.muted, margin: 0, maxWidth: 600 }}>
            Every employee score traces back to specific raw signals. No black box — click any layer to drill down.
          </p>
        </div>
        <button className="btn-ghost"><Info size={11} /> Methodology</button>
      </div>

      {/* Layer cards in a flow */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr) auto', gap: 0, alignItems: 'stretch', marginTop: 8 }}>
        {FRAMEWORK.map((layer, i) => (
          <React.Fragment key={layer.n}>
            <div style={{
              background: C.canvasHi, borderRadius: 10, padding: 14,
              borderTop: `3px solid ${layer.color}`,
              display: 'flex', flexDirection: 'column', minHeight: 140,
              animation: `fadeUp 0.5s ${i * 80}ms backwards`,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                <div style={{
                  width: 24, height: 24, borderRadius: 6,
                  background: layer.color, color: '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 11, fontWeight: 700,
                }}>
                  {layer.n}
                </div>
                <Mono size={11} weight={600} color={C.muted}>{layer.count} {layer.count === 1 ? 'output' : 'metrics'}</Mono>
              </div>
              <div style={{ fontSize: 13, fontWeight: 600, color: C.ink, marginBottom: 2 }}>{layer.label}</div>
              <div style={{ fontSize: 10, color: C.dim, marginBottom: 10, fontStyle: 'italic' }}>{layer.sub}</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 'auto' }}>
                {layer.examples.slice(0, 4).map((ex) => (
                  <span key={ex} style={{
                    background: '#fff', border: `1px solid ${C.border}`,
                    fontSize: 9, padding: '2px 6px', borderRadius: 4, color: C.inkSoft,
                    fontWeight: 500,
                  }}>{ex}</span>
                ))}
                {layer.examples.length > 4 && (
                  <span style={{ fontSize: 9, color: C.dim, padding: '2px 4px', fontWeight: 500 }}>
                    +{layer.examples.length - 4}
                  </span>
                )}
              </div>
            </div>
            {i < FRAMEWORK.length - 1 && (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px' }}>
                <ChevronsRight size={14} color={C.faint} />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}

// ============================================================
// KPI STRIP — six executive numbers
// ============================================================
function KpiStrip() {
  const items = [
    { label: 'Workforce risk index', value: EXEC_KPIS.riskIndex, suffix: '/100', delta: `+${EXEC_KPIS.riskTrend}`, deltaColor: C.rose, accent: C.amber, sub: 'vs last quarter', icon: Shield },
    { label: 'Critical risk', value: EXEC_KPIS.critical, delta: `+${EXEC_KPIS.criticalDelta}`, deltaColor: C.rose, accent: C.rose, sub: 'in last 30 days', icon: Flame, alert: true },
    { label: 'High risk', value: EXEC_KPIS.high, delta: '+34', deltaColor: C.rose, accent: C.amber, sub: 'in last 30 days', icon: AlertTriangle },
    { label: 'Predicted attrition', value: `${EXEC_KPIS.predicted12mo}%`, delta: `+${EXEC_KPIS.predictedDelta}`, deltaColor: C.rose, accent: C.rose, sub: 'next 12 months', icon: TrendingUp },
    { label: 'Backfill cost exposure', value: `$${EXEC_KPIS.backfillCost}M`, delta: '+$5.2M', deltaColor: C.rose, accent: C.amber, sub: 'projected 12mo', icon: DollarSign },
    { label: 'Saved YTD', value: `$${EXEC_KPIS.savedYTD}M`, delta: `+${EXEC_KPIS.savedFromExits}`, deltaColor: C.emerald, accent: C.emerald, sub: 'employees retained', icon: Heart, positive: true },
  ];

  return (
    <section style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 12, marginBottom: 22 }}>
      {items.map((k, i) => {
        const Icon = k.icon;
        return (
          <div key={k.label} className="card" style={{
            padding: 14, borderTop: `2px solid ${k.accent}`,
            animation: `fadeUp 0.5s ${i * 50}ms backwards`,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <div style={{
                width: 22, height: 22, borderRadius: 5,
                background: k.accent + '15',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon size={11} color={k.accent} strokeWidth={2} />
              </div>
              <Mono size={10} weight={600} color={k.deltaColor}>{k.delta}</Mono>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 3, marginBottom: 4 }}>
              <Mono size={22} weight={600} color={C.ink}>{k.value}</Mono>
              {k.suffix && <span style={{ fontSize: 11, color: C.dim, fontFamily: 'JetBrains Mono' }}>{k.suffix}</span>}
            </div>
            <div style={{ fontSize: 11, color: C.ink, fontWeight: 500, marginBottom: 1 }}>{k.label}</div>
            <div style={{ fontSize: 10, color: C.dim }}>{k.sub}</div>
          </div>
        );
      })}
    </section>
  );
}

// ============================================================
// TREND + DISTRIBUTION row
// ============================================================
function TrendRow() {
  return (
    <section style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 14, marginBottom: 22 }}>
      {/* TREND */}
      <div className="card" style={{ padding: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
          <div>
            <Eyebrow>WORKFORCE RISK · 6 MONTHS</Eyebrow>
            <h3 style={{ fontFamily: '"Bricolage Grotesque", serif', fontSize: 15, fontWeight: 600, margin: '6px 0 0', color: C.ink, letterSpacing: '-0.02em' }}>
              Risk is climbing — predicted attrition up to 11.2%
            </h3>
          </div>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <span style={{ fontSize: 10, color: C.muted, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <span style={{ width: 10, height: 2, background: C.brand }} /> Risk index
            </span>
            <span style={{ fontSize: 10, color: C.muted, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <span style={{ width: 10, height: 2, background: C.faint, borderTop: `1px dashed ${C.faint}` }} /> Predicted
            </span>
          </div>
        </div>
        <div style={{ height: 220, marginTop: 10, marginLeft: -12 }}>
          <ResponsiveContainer>
            <AreaChart data={TREND} margin={{ top: 18, right: 16, left: 0, bottom: 4 }}>
              <defs>
                <linearGradient id="riskFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={C.brand} stopOpacity={0.25} />
                  <stop offset="100%" stopColor={C.brand} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke={C.border} strokeDasharray="2 4" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: C.dim, fontSize: 10, fontFamily: 'JetBrains Mono' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: C.dim, fontSize: 10, fontFamily: 'JetBrains Mono' }} domain={[24, 38]} />
              <Tooltip contentStyle={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 8, fontSize: 11 }} />
              <Area type="monotone" dataKey="risk" stroke={C.brand} strokeWidth={2} fill="url(#riskFill)" />
              <Line type="monotone" dataKey="predicted" stroke={C.faint} strokeWidth={1} strokeDasharray="3 3" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* DISTRIBUTION */}
      <div className="card" style={{ padding: 18 }}>
        <Eyebrow>DISTRIBUTION</Eyebrow>
        <h3 style={{ fontFamily: '"Bricolage Grotesque", serif', fontSize: 15, fontWeight: 600, margin: '6px 0 16px', color: C.ink, letterSpacing: '-0.02em' }}>
          {fmt(12847)} employees by risk score
        </h3>
        <div style={{ height: 168 }}>
          <ResponsiveContainer>
            <BarChart data={DIST} margin={{ top: 8, right: 4, left: -22, bottom: 0 }}>
              <XAxis dataKey="range" axisLine={false} tickLine={false} tick={{ fill: C.dim, fontSize: 9, fontFamily: 'JetBrains Mono' }} interval={1} />
              <YAxis hide />
              <Tooltip contentStyle={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 8, fontSize: 11 }} cursor={{ fill: C.canvasHi }} />
              <Bar dataKey="count" radius={[3, 3, 0, 0]}>
                {DIST.map((d, i) => (
                  <Cell key={i} fill={
                    d.level === 'low' ? C.faint :
                    d.level === 'medium' ? C.rMed :
                    d.level === 'high' ? C.rHigh : C.rCrit
                  } />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, paddingTop: 12, borderTop: `1px solid ${C.border}`, fontSize: 10 }}>
          <span style={{ color: C.muted }}><span style={{ color: C.faint, fontWeight: 700 }}>● </span>Low <Mono size={10} color={C.ink}>9,800</Mono></span>
          <span style={{ color: C.muted }}><span style={{ color: C.rMed, fontWeight: 700 }}>● </span>Medium <Mono size={10} color={C.ink}>2,820</Mono></span>
          <span style={{ color: C.muted }}><span style={{ color: C.rHigh, fontWeight: 700 }}>● </span>High <Mono size={10} color={C.ink}>767</Mono></span>
          <span style={{ color: C.muted }}><span style={{ color: C.rCrit, fontWeight: 700 }}>● </span>Critical <Mono size={10} color={C.ink}>160</Mono></span>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// 4 RISK PATTERNS — pattern detection cards
// ============================================================
function RiskPatternsSection() {
  return (
    <section style={{ marginBottom: 22 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 14 }}>
        <div>
          <Eyebrow color={C.L4}>LAYER 4 · RISK PATTERNS</Eyebrow>
          <h2 style={{ fontFamily: '"Bricolage Grotesque", serif', fontSize: 18, fontWeight: 600, margin: '6px 0 0', color: C.ink, letterSpacing: '-0.02em' }}>
            What kind of risk is brewing?
          </h2>
        </div>
        <span style={{ fontSize: 11, color: C.muted }}>Auto-detected via clustering · 487 employees grouped</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
        {PATTERNS.map((p, i) => {
          const Icon = p.icon;
          return (
            <div key={p.id} className="card" style={{ padding: 16, animation: `fadeUp 0.5s ${i * 70}ms backwards`, position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: p.color }} />

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 8, background: p.soft,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon size={15} color={p.color} strokeWidth={2} />
                </div>
                <Pill color={p.color} soft={p.soft} dot>{p.confidence}% conf</Pill>
              </div>

              <div style={{ fontSize: 13, fontWeight: 600, color: C.ink, marginBottom: 4 }}>{p.label}</div>
              <div style={{ fontSize: 10.5, color: C.muted, lineHeight: 1.45, marginBottom: 14, minHeight: 30 }}>{p.desc}</div>

              <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 12 }}>
                <Mono size={26} weight={600} color={p.color}>{p.count}</Mono>
                <span style={{ fontSize: 10, color: C.muted }}>employees</span>
                <div style={{ marginLeft: 'auto' }}>
                  <Trend value={p.sevenDayDelta} />
                </div>
              </div>

              <Eyebrow color={C.dim}>TOP FLAGS</Eyebrow>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, margin: '6px 0 12px' }}>
                {p.flags.slice(0, 2).map((f) => (
                  <span key={f} style={{
                    background: C.canvasHi, fontSize: 9, padding: '3px 6px',
                    borderRadius: 4, color: C.inkSoft, fontWeight: 500,
                    border: `1px solid ${C.border}`,
                    fontFamily: 'JetBrains Mono',
                  }}>{f}</span>
                ))}
              </div>

              <div style={{
                background: C.canvasHi, borderRadius: 6, padding: '8px 10px',
                fontSize: 10.5, color: C.inkSoft, display: 'flex',
                alignItems: 'center', gap: 6, borderLeft: `2px solid ${p.color}`,
              }}>
                <Compass size={11} color={p.color} />
                <span><strong style={{ color: C.ink }}>Action:</strong> {p.topAction}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ============================================================
// HIERARCHY CASCADE — org tree with risk scores at each level
// ============================================================
function HierarchyCascade() {
  const [expanded, setExpanded] = useState({ Engineering: true, Sales: true });

  const toggle = (name) => setExpanded((e) => ({ ...e, [name]: !e[name] }));

  return (
    <section className="card" style={{ padding: 22, marginBottom: 22 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 }}>
        <div>
          <Eyebrow color={C.brand}>ORG HIERARCHY · RISK CASCADE</Eyebrow>
          <h2 style={{ fontFamily: '"Bricolage Grotesque", serif', fontSize: 18, fontWeight: 600, margin: '6px 0 4px', color: C.ink, letterSpacing: '-0.02em' }}>
            Where the risk lives in your org
          </h2>
          <p style={{ fontSize: 12, color: C.muted, margin: 0 }}>Risk scores aggregate up the chain · click to expand</p>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <button className="btn-ghost"><GitBranch size={11} /> Tree view</button>
          <button className="btn-ghost"><LayoutGrid size={11} /> Heatmap</button>
        </div>
      </div>

      {/* Root */}
      <div style={{
        background: `linear-gradient(135deg, ${C.brandFaint}, ${C.canvasHi})`,
        borderRadius: 10, padding: '14px 18px', marginBottom: 12,
        border: `1px solid ${C.brandSoft}`,
        display: 'grid', gridTemplateColumns: '1fr auto auto auto auto', gap: 24, alignItems: 'center',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 8, background: C.brand,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Building2 size={16} color="#fff" strokeWidth={2} />
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: C.ink }}>{ORG.name}</div>
            <div style={{ fontSize: 11, color: C.muted }}>Enterprise · {fmt(ORG.headcount)} employees · 7 BUs</div>
          </div>
        </div>
        <div>
          <Eyebrow color={C.dim}>RISK</Eyebrow>
          <Mono size={20} weight={600} color={C.amber}>{ORG.risk}</Mono>
        </div>
        <div>
          <Eyebrow color={C.dim}>AT RISK</Eyebrow>
          <Mono size={20} weight={600} color={C.ink}>{ORG.atRisk}</Mono>
        </div>
        <div style={{ width: 110 }}>
          <Eyebrow color={C.dim}>BREAKDOWN</Eyebrow>
          <div style={{ display: 'flex', gap: 1, marginTop: 4, height: 6, borderRadius: 3, overflow: 'hidden' }}>
            <div style={{ flex: 160, background: C.rCrit }} />
            <div style={{ flex: 767, background: C.rHigh }} />
            <div style={{ flex: 2820, background: C.rMed }} />
            <div style={{ flex: 9800, background: C.faint }} />
          </div>
        </div>
        <Pill color={C.amber} soft={C.amberSoft} dot>MEDIUM</Pill>
      </div>

      {/* BUs (level 2) */}
      {ORG.children.map((bu, i) => {
        const meta = riskMeta(bu.risk);
        const isExpanded = expanded[bu.name];
        const hasChildren = bu.children.length > 0;
        return (
          <div key={bu.name} style={{ animation: `fadeUp 0.4s ${i * 50}ms backwards` }}>
            <div
              onClick={() => hasChildren && toggle(bu.name)}
              style={{
                marginLeft: 22, padding: '12px 16px', display: 'grid',
                gridTemplateColumns: '24px 1fr auto auto auto auto', gap: 16, alignItems: 'center',
                background: bu.isHotspot ? C.rCritSoft + '40' : 'transparent',
                borderLeft: `2px solid ${meta.color}`,
                cursor: hasChildren ? 'pointer' : 'default',
                borderRadius: '0 8px 8px 0', marginBottom: 4,
                transition: 'background 0.12s',
              }}
            >
              {hasChildren ? (
                isExpanded ? <ChevronDown size={14} color={C.muted} /> : <ChevronRight size={14} color={C.muted} />
              ) : <span />}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Avatar initials={bu.head.split(' ').map(n => n[0]).join('')} size={28} tone="auto" />
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.ink, display: 'flex', alignItems: 'center', gap: 6 }}>
                    {bu.name}
                    {bu.isHotspot && <Flame size={11} color={C.rCrit} />}
                  </div>
                  <div style={{ fontSize: 11, color: C.muted }}>{bu.head} · {fmt(bu.headcount)} people</div>
                </div>
              </div>
              <div style={{ width: 88, display: 'flex', alignItems: 'center', gap: 8 }}>
                <RiskBar value={bu.risk} color={meta.color} height={5} />
                <Mono size={12} weight={600} color={meta.color}>{bu.risk}</Mono>
              </div>
              <div style={{ width: 56, textAlign: 'right' }}>
                <Mono size={12} weight={600} color={C.ink}>{bu.atRisk}</Mono>
                <div style={{ fontSize: 9, color: C.dim }}>at risk</div>
              </div>
              <div style={{ width: 50, textAlign: 'right' }}>
                <Trend value={bu.trend} />
              </div>
              <Pill color={meta.color} soft={meta.soft} dot>{meta.label}</Pill>
            </div>

            {/* Level 3 — Groups */}
            {isExpanded && bu.children.map((grp, j) => {
              const gMeta = riskMeta(grp.risk);
              return (
                <div key={grp.name} style={{
                  marginLeft: 56, padding: '10px 14px', display: 'grid',
                  gridTemplateColumns: '14px 1fr auto auto auto auto', gap: 16, alignItems: 'center',
                  borderLeft: `1px solid ${C.border}`, marginBottom: 2,
                  background: grp.isHotspot ? C.rCritSoft + '30' : 'transparent',
                  animation: `fadeUp 0.3s ${j * 40}ms backwards`,
                }}>
                  <CornerDownRight size={11} color={C.dim} />
                  <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                    <Avatar initials={grp.head.split(' ').map(n => n[0]).join('')} size={24} tone="auto" />
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 500, color: C.ink, display: 'flex', alignItems: 'center', gap: 6 }}>
                        {grp.name}
                        {grp.isHotspot && <Pill size="xs" color={C.rCrit} soft={C.rCritSoft}>HOTSPOT</Pill>}
                      </div>
                      <div style={{ fontSize: 10, color: C.muted }}>{grp.head} · {fmt(grp.headcount)} people</div>
                    </div>
                  </div>
                  <div style={{ width: 88, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <RiskBar value={grp.risk} color={gMeta.color} height={5} />
                    <Mono size={11} weight={600} color={gMeta.color}>{grp.risk}</Mono>
                  </div>
                  <div style={{ width: 56, textAlign: 'right' }}>
                    <Mono size={11} weight={600} color={C.ink}>{grp.atRisk}</Mono>
                  </div>
                  <div style={{ width: 50, textAlign: 'right' }}>
                    <Trend value={grp.trend} />
                  </div>
                  <button className="btn-ghost" style={{ padding: '3px 7px', fontSize: 10 }}>
                    Drill <ChevronRight size={10} />
                  </button>
                </div>
              );
            })}
          </div>
        );
      })}
    </section>
  );
}

// ============================================================
// HOTSPOTS — top 5 places to focus
// ============================================================
function HotspotsSection() {
  return (
    <section style={{ marginBottom: 22 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 14 }}>
        <div>
          <Eyebrow color={C.rose}>WHERE TO FOCUS</Eyebrow>
          <h2 style={{ fontFamily: '"Bricolage Grotesque", serif', fontSize: 18, fontWeight: 600, margin: '6px 0 0', color: C.ink, letterSpacing: '-0.02em' }}>
            5 hotspots driving 38% of total org risk
          </h2>
        </div>
        <button className="btn-ghost">View all 23 hotspots <ArrowRight size={11} /></button>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {HOTSPOTS.map((h, i) => {
          const meta = riskMeta(h.score);
          return (
            <div key={h.team} style={{
              padding: '14px 18px',
              borderBottom: i === HOTSPOTS.length - 1 ? 'none' : `1px solid ${C.border}`,
              display: 'grid', gridTemplateColumns: '32px 1fr auto auto auto auto auto', gap: 18, alignItems: 'center',
              animation: `fadeUp 0.4s ${i * 50}ms backwards`,
            }}>
              <div style={{
                width: 26, height: 26, borderRadius: 6, background: meta.soft, color: meta.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 700, fontSize: 11,
              }}>
                {i + 1}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                <Avatar initials={h.initials} size={32} tone="auto" />
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.ink }}>{h.team}</div>
                  <div style={{ fontSize: 11, color: C.muted }}>{h.leader} · {fmt(h.headcount)} people</div>
                </div>
              </div>
              <div style={{ width: 110, display: 'flex', alignItems: 'center', gap: 8 }}>
                <RiskBar value={h.pct * 5} max={100} color={meta.color} height={5} />
                <Mono size={11} weight={600} color={C.ink}>{h.pct}%</Mono>
              </div>
              <div style={{ width: 60, textAlign: 'right' }}>
                <Mono size={14} weight={600} color={meta.color}>{h.score}</Mono>
                <div style={{ fontSize: 9, color: C.dim }}>score</div>
              </div>
              <div style={{ width: 50, textAlign: 'right' }}>
                <Trend value={h.trend} />
              </div>
              <Pill color={C.brand} soft={C.brandSoft}>{h.pattern}</Pill>
              <button className="btn-ghost" style={{ padding: '6px 10px' }}>
                Open <ArrowUpRight size={10} />
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ============================================================
// THREE TABLES — Individual / Team / Business Unit
// ============================================================
function ThreeTables() {
  const [tab, setTab] = useState('individual');

  return (
    <section className="card" style={{ marginBottom: 22, overflow: 'hidden' }}>
      <div style={{ padding: '18px 22px 0', borderBottom: `1px solid ${C.border}` }}>
        <Eyebrow color={C.brand}>DRILL-DOWN TABLES</Eyebrow>
        <h2 style={{ fontFamily: '"Bricolage Grotesque", serif', fontSize: 17, fontWeight: 600, margin: '6px 0 14px', color: C.ink, letterSpacing: '-0.02em' }}>
          Risk at every level of the organization
        </h2>
        <div style={{ display: 'flex', gap: 4 }}>
          {[
            { id: 'individual', label: 'Individual employees', count: '128 flagged' },
            { id: 'team', label: 'Teams', count: '47 teams' },
            { id: 'bu', label: 'Business units', count: '7 BUs' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                padding: '10px 14px', background: 'transparent', border: 'none',
                fontSize: 12, fontWeight: tab === t.id ? 600 : 500,
                color: tab === t.id ? C.brand : C.muted,
                borderBottom: `2px solid ${tab === t.id ? C.brand : 'transparent'}`,
                cursor: 'pointer', fontFamily: 'inherit', marginBottom: -1,
                display: 'flex', alignItems: 'center', gap: 7,
              }}
            >
              {t.label}
              <span style={{
                fontSize: 9, padding: '1px 6px', borderRadius: 10,
                background: tab === t.id ? C.brandSoft : C.canvasHi,
                color: tab === t.id ? C.brand : C.muted,
                fontFamily: 'JetBrains Mono', fontWeight: 600,
              }}>
                {t.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div style={{ overflow: 'auto' }}>
        {tab === 'individual' && <IndividualTable />}
        {tab === 'team' && <TeamTable />}
        {tab === 'bu' && <BUTable />}
      </div>
    </section>
  );
}

const Th = ({ children, w, align = 'left' }) => (
  <span style={{
    fontSize: 9, color: C.dim, fontWeight: 700,
    letterSpacing: '0.08em', textTransform: 'uppercase',
    width: w, textAlign: align,
  }}>{children}</span>
);

function IndividualTable() {
  return (
    <div style={{ minWidth: 1280 }}>
      <div style={{
        display: 'grid', padding: '12px 22px',
        gridTemplateColumns: '180px 130px 110px 80px 80px 80px 80px 70px 110px 100px 90px',
        gap: 16, background: C.canvasHi, borderBottom: `1px solid ${C.border}`,
      }}>
        <Th>Employee</Th><Th>Manager</Th><Th>Department</Th>
        <Th align="right">Tenure</Th><Th align="right">Last promo</Th>
        <Th align="right">Salary Δ</Th><Th align="right">Engagement</Th>
        <Th align="right">Score</Th><Th>Pattern</Th><Th>Top driver</Th><Th>Status</Th>
      </div>

      {INDIVIDUALS.map((e, i) => {
        const meta = riskMeta(e.score);
        return (
          <div key={e.id} className="row-hover" style={{
            display: 'grid', padding: '14px 22px',
            gridTemplateColumns: '180px 130px 110px 80px 80px 80px 80px 70px 110px 100px 90px',
            gap: 16, alignItems: 'center',
            borderBottom: i === INDIVIDUALS.length - 1 ? 'none' : `1px solid ${C.border}`,
            cursor: 'pointer',
            animation: `fadeUp 0.4s ${i * 40}ms backwards`,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Avatar initials={e.initials} size={30} tone="auto" />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 12.5, fontWeight: 600, color: C.ink, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{e.name}</div>
                <div style={{ fontSize: 10, color: C.muted, fontFamily: 'JetBrains Mono' }}>{e.id}</div>
              </div>
            </div>
            <div style={{ fontSize: 11, color: C.inkSoft }}>{e.manager}</div>
            <div style={{ fontSize: 11, color: C.inkSoft, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{e.dept}</div>
            <div style={{ textAlign: 'right' }}><Mono size={11} color={C.ink}>{e.tenure}y</Mono></div>
            <div style={{ textAlign: 'right' }}>
              <Mono size={11} color={e.lastPromo > 24 ? C.rose : C.ink}>{e.lastPromo === 0 ? 'Never' : `${e.lastPromo}mo`}</Mono>
            </div>
            <div style={{ textAlign: 'right' }}>
              <Mono size={11} color={e.salaryVsMarket < -10 ? C.rose : C.ink}>{e.salaryVsMarket > 0 ? '+' : ''}{e.salaryVsMarket}%</Mono>
            </div>
            <div style={{ textAlign: 'right' }}>
              <Mono size={11} color={e.engagement < 50 ? C.rose : e.engagement < 65 ? C.amber : C.ink}>{e.engagement}</Mono>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{
                display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-end',
              }}>
                <Mono size={14} weight={600} color={meta.color}>{e.score}</Mono>
                <Pill size="xs" color={meta.color} soft={meta.soft}>{meta.label}</Pill>
              </div>
            </div>
            <div><Pill color={C.L4} soft="#F4ECFF">{e.pattern}</Pill></div>
            <div style={{ fontSize: 10.5, color: C.inkSoft }}>{e.topDriver}</div>
            <div style={{ fontSize: 10, color: C.inkSoft }}>
              <span style={{ color: e.status.includes('review') ? C.amber : e.status.includes('Comp') ? C.emerald : C.muted, marginRight: 4 }}>●</span>
              {e.status}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function TeamTable() {
  return (
    <div style={{ minWidth: 1280 }}>
      <div style={{
        display: 'grid', padding: '12px 22px',
        gridTemplateColumns: '210px 130px 70px 70px 80px 70px 70px 110px 110px 100px 110px',
        gap: 16, background: C.canvasHi, borderBottom: `1px solid ${C.border}`,
      }}>
        <Th>Team</Th><Th>Leader</Th><Th align="right">Headcount</Th>
        <Th align="right">At risk</Th><Th align="right">% at risk</Th>
        <Th align="right">Avg score</Th><Th align="right">90d trend</Th>
        <Th>Top pattern</Th><Th>Top driver</Th><Th align="right">Predicted exits</Th><Th>Action</Th>
      </div>
      {TEAMS.map((t, i) => {
        const meta = riskMeta(t.avgScore);
        return (
          <div key={t.name} className="row-hover" style={{
            display: 'grid', padding: '14px 22px',
            gridTemplateColumns: '210px 130px 70px 70px 80px 70px 70px 110px 110px 100px 110px',
            gap: 16, alignItems: 'center',
            borderBottom: i === TEAMS.length - 1 ? 'none' : `1px solid ${C.border}`,
            animation: `fadeUp 0.4s ${i * 40}ms backwards`,
          }}>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: C.ink, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.name}</div>
              <div style={{ fontSize: 10, color: C.muted, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.dept}</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Avatar initials={t.initials} size={26} tone="auto" />
              <span style={{ fontSize: 11, color: C.inkSoft, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.leader}</span>
            </div>
            <div style={{ textAlign: 'right' }}><Mono size={12} color={C.ink}>{t.headcount}</Mono></div>
            <div style={{ textAlign: 'right' }}><Mono size={12} weight={600} color={meta.color}>{t.atRisk}</Mono></div>
            <div style={{ textAlign: 'right' }}>
              <Mono size={11} weight={600} color={t.atRiskPct > 25 ? C.rCrit : t.atRiskPct > 10 ? C.rHigh : C.ink}>{t.atRiskPct}%</Mono>
            </div>
            <div style={{ textAlign: 'right' }}>
              <Mono size={13} weight={600} color={meta.color}>{t.avgScore}</Mono>
            </div>
            <div style={{ textAlign: 'right' }}><Trend value={t.trend90} /></div>
            <div><Pill color={C.L4} soft="#F4ECFF">{t.pattern}</Pill></div>
            <div style={{ fontSize: 11, color: C.inkSoft }}>{t.topDriver}</div>
            <div style={{ textAlign: 'right' }}>
              <Mono size={12} weight={600} color={C.ink}>{t.predicted}</Mono>
              <div style={{ fontSize: 9, color: C.dim }}>next 6mo</div>
            </div>
            <div><Pill color={C.brand} soft={C.brandSoft}>{t.action}</Pill></div>
          </div>
        );
      })}
    </div>
  );
}

function BUTable() {
  return (
    <div style={{ minWidth: 1280 }}>
      <div style={{
        display: 'grid', padding: '12px 22px',
        gridTemplateColumns: '180px 150px 90px 70px 80px 70px 110px 130px 110px 110px',
        gap: 16, background: C.canvasHi, borderBottom: `1px solid ${C.border}`,
      }}>
        <Th>Business unit</Th><Th>Head</Th>
        <Th align="right">Headcount</Th><Th align="right">Risk</Th>
        <Th align="right">% at risk</Th><Th align="right">Trend</Th>
        <Th align="right">Predicted exits</Th><Th align="right">Backfill cost</Th>
        <Th>Pattern</Th><Th>Action</Th>
      </div>
      {BUSINESS_UNITS.map((b, i) => {
        const meta = riskMeta(b.riskScore);
        return (
          <div key={b.name} className="row-hover" style={{
            display: 'grid', padding: '14px 22px',
            gridTemplateColumns: '180px 150px 90px 70px 80px 70px 110px 130px 110px 110px',
            gap: 16, alignItems: 'center',
            borderBottom: i === BUSINESS_UNITS.length - 1 ? 'none' : `1px solid ${C.border}`,
            background: b.status === 'critical' ? C.rCritSoft + '20' : 'transparent',
            animation: `fadeUp 0.4s ${i * 40}ms backwards`,
          }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: C.ink }}>{b.name}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Avatar initials={b.initials} size={26} tone="auto" />
              <span style={{ fontSize: 11, color: C.inkSoft }}>{b.head}</span>
            </div>
            <div style={{ textAlign: 'right' }}><Mono size={12} color={C.ink}>{fmt(b.headcount)}</Mono></div>
            <div style={{ textAlign: 'right' }}><Mono size={14} weight={600} color={meta.color}>{b.riskScore}</Mono></div>
            <div style={{ textAlign: 'right' }}>
              <Mono size={11} weight={600} color={b.atRiskPct > 5 ? C.rose : C.ink}>{b.atRiskPct}%</Mono>
            </div>
            <div style={{ textAlign: 'right' }}><Trend value={b.trend} /></div>
            <div style={{ textAlign: 'right' }}>
              <Mono size={12} weight={600} color={C.ink}>{b.predicted}</Mono>
              <div style={{ fontSize: 9, color: C.dim }}>12mo</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <Mono size={12} weight={600} color={b.backfill > 10 ? C.rose : C.ink}>${b.backfill}M</Mono>
            </div>
            <div><Pill color={C.L4} soft="#F4ECFF">{b.pattern}</Pill></div>
            <div><Pill color={meta.color} soft={meta.soft} dot>{b.action}</Pill></div>
          </div>
        );
      })}
    </div>
  );
}

// ============================================================
// EXECUTIVE ACTIONS — what the CHRO should do this week
// ============================================================
function ExecActions({ persona }) {
  return (
    <section style={{ marginBottom: 22 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 14 }}>
        <div>
          <Eyebrow color={C.emerald}>YOUR PRIORITIES THIS WEEK</Eyebrow>
          <h2 style={{ fontFamily: '"Bricolage Grotesque", serif', fontSize: 18, fontWeight: 600, margin: '6px 0 0', color: C.ink, letterSpacing: '-0.02em' }}>
            4 actions to lower workforce risk by <span style={{ color: C.emerald }}>−59 points</span>
          </h2>
        </div>
        <div style={{ fontSize: 11, color: C.muted, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <Sparkles size={11} color={C.brand} /> Tailored for {persona.label}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {EXEC_ACTIONS.map((a, i) => {
          const Icon = a.icon;
          return (
            <div key={i} className="card" style={{
              padding: 18, animation: `fadeUp 0.5s ${i * 70}ms backwards`,
              position: 'relative', overflow: 'hidden',
            }}>
              <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: 3, background: a.color }} />
              <div style={{ display: 'flex', gap: 14 }}>
                <div style={{
                  width: 38, height: 38, borderRadius: 9,
                  background: a.color + '15', flexShrink: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon size={17} color={a.color} strokeWidth={2} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <Pill color={a.color} soft={a.color + '15'}>
                      {a.priority} · PRIORITY
                    </Pill>
                    <span style={{ fontSize: 10, color: C.dim }}>· Owner: {a.owner}</span>
                  </div>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: C.ink, lineHeight: 1.4, marginBottom: 6 }}>
                    {a.headline}
                  </div>
                  <p style={{ fontSize: 11.5, color: C.inkSoft, margin: 0, lineHeight: 1.55 }}>
                    {a.detail}
                  </p>
                  <div style={{ display: 'flex', gap: 10, marginTop: 14, alignItems: 'center', flexWrap: 'wrap' }}>
                    <div style={{
                      background: C.emeraldSoft, color: C.emerald,
                      padding: '4px 8px', borderRadius: 5, fontSize: 10, fontWeight: 600,
                      fontFamily: 'JetBrains Mono', display: 'inline-flex', alignItems: 'center', gap: 4,
                    }}>
                      <TrendingDown size={10} /> {a.impact}
                    </div>
                    <div style={{ flex: 1 }} />
                    <button className="btn-ghost" style={{ fontSize: 11 }}>Defer</button>
                    <button className="btn-primary" style={{ fontSize: 11 }}>
                      Approve & start <ArrowRight size={11} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ============================================================
// AI INSIGHTS BANNER — narrative summary
// ============================================================
function AIInsight() {
  return (
    <section className="card" style={{
      padding: 22, marginBottom: 22,
      background: `linear-gradient(135deg, ${C.brandFaint}, ${C.tealSoft}40)`,
      border: `1px solid ${C.brandSoft}`,
    }}>
      <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
        <div style={{
          width: 38, height: 38, borderRadius: 10, background: '#fff',
          border: `1px solid ${C.brandSoft}`, flexShrink: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: `0 2px 8px ${C.brand}15`,
        }}>
          <Brain size={17} color={C.brand} strokeWidth={2} />
        </div>
        <div style={{ flex: 1 }}>
          <Eyebrow color={C.brand}>STRATA AI · WEEKLY EXECUTIVE BRIEF</Eyebrow>
          <p style={{ fontSize: 13.5, color: C.ink, margin: '8px 0 0', lineHeight: 1.65, maxWidth: 920 }}>
            Workforce risk climbed <strong style={{ color: C.rose }}>+2.4 points this quarter</strong>, driven primarily by Sales (Enterprise West cluster) and Engineering Platform.
            The model attributes 47% of new high-risk flags to <strong>compensation gap</strong> against market — concentrated in employees with strong performance ratings and 3–7 years tenure.
            One systemic pattern: every team that lost a manager in the August reorg now shows elevated risk, including teams that lost a manager <em>two levels above</em> them. Recommended immediate actions: approve out-of-cycle comp adjustments
            for 47 high-performers, audit Auth Team workload, and meet with VP Sales about Enterprise West.
          </p>
          <div style={{ display: 'flex', gap: 8, marginTop: 14, flexWrap: 'wrap' }}>
            <button className="btn-primary"><Play size={11} /> Walk through reasoning</button>
            <button className="btn-ghost">View 23 supporting data points</button>
            <button className="btn-ghost">Export brief (PDF)</button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// MAIN APP
// ============================================================
export default function StrataApp() {
  const [persona, setPersona] = useState(PERSONAS.find((p) => p.current));
  const [navItem, setNavItem] = useState('overview');
  const [employee, setEmployee] = useState(null);
  const [action, setAction] = useState(null);

  return (
    <div style={{
      background: C.canvas, minHeight: '100vh', color: C.ink,
      fontFamily: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
      WebkitFontSmoothing: 'antialiased',
      MozOsxFontSmoothing: 'grayscale',
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Bricolage+Grotesque:wght@500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');

        * { box-sizing: border-box; }
        body { margin: 0; }
        ::selection { background: ${C.brand}30; color: ${C.ink}; }

        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: ${C.borderHi}; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: ${C.dim}; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes grow {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        @keyframes modalIn {
          from { opacity: 0; transform: translate(-50%, -48%); }
          to { opacity: 1; transform: translate(-50%, -50%); }
        }

        .strata-slider {
          -webkit-appearance: none;
          width: 100%;
          height: 4px;
          background: ${C.border};
          border-radius: 2px;
          outline: none;
        }
        .strata-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 14px;
          height: 14px;
          background: ${C.brand};
          border-radius: 50%;
          cursor: pointer;
          border: 2px solid #fff;
          box-shadow: 0 1px 3px rgba(0,0,0,0.18);
        }
        .strata-slider::-moz-range-thumb {
          width: 14px;
          height: 14px;
          background: ${C.brand};
          border-radius: 50%;
          cursor: pointer;
          border: 2px solid #fff;
        }

        h1, h2, h3, h4 { letter-spacing: -0.02em; margin: 0; }

        .card {
          background: ${C.surface};
          border: 1px solid ${C.border};
          border-radius: 12px;
        }

        .row-hover { transition: background 0.12s ease; }
        .row-hover:hover { background: ${C.canvasHi}; }

        .btn-ghost {
          background: ${C.surface};
          border: 1px solid ${C.border};
          color: ${C.inkSoft};
          font-size: 11.5px;
          font-weight: 500;
          padding: 6px 11px;
          border-radius: 7px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          transition: all 0.12s ease;
          font-family: inherit;
          white-space: nowrap;
        }
        .btn-ghost:hover {
          background: ${C.canvasHi};
          border-color: ${C.borderHi};
          color: ${C.ink};
        }
        .btn-ghost.icon-only { padding: 7px; }

        .btn-primary {
          background: ${C.brand};
          color: #fff;
          border: 1px solid ${C.brand};
          font-size: 11.5px;
          font-weight: 600;
          padding: 7px 12px;
          border-radius: 7px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          transition: all 0.15s ease;
          font-family: inherit;
          white-space: nowrap;
          box-shadow: 0 1px 2px ${C.brand}40;
        }
        .btn-primary:hover {
          background: ${C.brandHi};
          transform: translateY(-1px);
          box-shadow: 0 4px 12px ${C.brand}40;
        }

        .btn-hero-primary {
          background: #fff;
          color: ${C.ink};
          border: none;
          font-size: 12px;
          font-weight: 600;
          padding: 9px 14px;
          border-radius: 8px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: inherit;
          transition: all 0.15s;
          box-shadow: 0 4px 14px rgba(0,0,0,0.18);
        }
        .btn-hero-primary:hover { transform: translateY(-1px); }

        .btn-hero-ghost {
          background: rgba(255,255,255,0.10);
          color: #fff;
          border: 1px solid rgba(255,255,255,0.2);
          font-size: 12px;
          font-weight: 500;
          padding: 9px 14px;
          border-radius: 8px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: inherit;
          backdrop-filter: blur(10px);
          transition: all 0.15s;
        }
        .btn-hero-ghost:hover { background: rgba(255,255,255,0.18); }

        .input-bare {
          background: ${C.canvasHi};
          border: 1px solid ${C.border};
          color: ${C.ink};
          font-size: 12px;
          padding: 7px 10px 7px 30px;
          border-radius: 7px;
          font-family: inherit;
          width: 260px;
          outline: none;
          transition: all 0.15s ease;
        }
        .input-bare:focus { border-color: ${C.brand}; background: #fff; }
        .input-bare::placeholder { color: ${C.dim}; }

        select.bare-select {
          background: ${C.canvasHi};
          border: 1px solid ${C.border};
          color: ${C.ink};
          font-size: 12px;
          padding: 6px 26px 6px 10px;
          border-radius: 7px;
          appearance: none;
          cursor: pointer;
          font-family: inherit;
        }
      `}</style>

      <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr' }}>
        <Sidebar persona={persona} setPersona={setPersona} navItem={navItem} setNavItem={setNavItem} />

        <div style={{ minWidth: 0 }}>
          <TopBar navItem={navItem} />

          <main style={{ maxWidth: 1480, margin: '0 auto', padding: '24px 28px 60px' }}>
            {navItem === 'overview' && <OverviewPage persona={persona} onOpenEmployee={setEmployee} onOpenAction={setAction} />}
            {navItem === 'framework' && <FrameworkPage />}
            {navItem === 'patterns' && <PatternsPage onOpenEmployee={setEmployee} />}
            {navItem === 'hierarchy' && <HierarchyPage />}
            {navItem === 'people' && <PeoplePage onOpenEmployee={setEmployee} />}
            {navItem === 'interventions' && <InterventionsPage />}
            {navItem === 'reports' && <ReportsPage />}

            <footer style={{
              marginTop: 32, paddingTop: 18, borderTop: `1px solid ${C.border}`,
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              fontSize: 11, color: C.muted, flexWrap: 'wrap', gap: 8,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Layers size={11} color={C.brand} />
                  <strong style={{ color: C.ink }}>STRATA</strong> · Retention Intelligence
                </span>
                <span>·</span>
                <span>Model v4.2 · Recalibrated weekly · Confidence 87%</span>
                <span>·</span>
                <span>Privacy floor N=5 enforced</span>
              </div>
              <div style={{ display: 'flex', gap: 14 }}>
                <span>SOC 2 Type II</span>
                <span>ISO 27001</span>
                <span>GDPR · DPDP</span>
              </div>
            </footer>
          </main>
        </div>
      </div>

      {/* Drill-down drawer */}
      {employee && (
        <EmployeeDrawer
          employee={employee}
          onClose={() => setEmployee(null)}
          onOpenAction={(a) => setAction(a)}
        />
      )}

      {/* Action workflow modal */}
      {action && (
        <ActionModal
          action={action}
          onClose={() => setAction(null)}
        />
      )}
    </div>
  );
}

// ============================================================
// EXTRA DATA — People list, Interventions, Reports
// ============================================================
const PEOPLE_EXTRA = [
  { id: 'EMP10234', name: 'Arjun Singh', initials: 'AS', role: 'Senior SWE', dept: 'Platform · Auth', manager: 'Anita Rao', tenure: 4.2, lastPromo: 26, salaryVsMarket: -18, rating: 3.8, engagement: 52, burnout: 78, score: 78, pattern: 'Burnout', topDriver: 'High Workload', status: 'In review' },
  { id: 'EMP10412', name: 'Meera Iyer', initials: 'MI', role: 'Staff Engineer', dept: 'Platform · Storage', manager: 'Marcus Liu', tenure: 6.8, lastPromo: 22, salaryVsMarket: -22, rating: 4.4, engagement: 61, burnout: 54, score: 71, pattern: 'Opportunity', topDriver: 'Comp Gap', status: 'Comp review' },
  { id: 'EMP10847', name: 'Rajesh Patel', initials: 'RP', role: 'Account Executive', dept: 'Enterprise Sales · West', manager: 'Roberto Silva', tenure: 2.4, lastPromo: 0, salaryVsMarket: -8, rating: 4.1, engagement: 48, burnout: 42, score: 64, pattern: 'Opportunity', topDriver: 'No Promo', status: 'New flag' },
  { id: 'EMP11203', name: 'Sneha Kapoor', initials: 'SK', role: 'Software Engineer', dept: 'Platform · Auth', manager: 'Anita Rao', tenure: 1.4, lastPromo: 0, salaryVsMarket: -3, rating: 3.6, engagement: 41, burnout: 38, score: 58, pattern: 'Disengagement', topDriver: 'Low Engagement', status: 'Stay interview' },
  { id: 'EMP09876', name: 'Vikram Joshi', initials: 'VJ', role: 'Engineering Manager', dept: 'Platform · Storage', manager: 'Marcus Liu', tenure: 5.1, lastPromo: 14, salaryVsMarket: -11, rating: 4.0, engagement: 64, burnout: 48, score: 51, pattern: 'Instability', topDriver: 'Peer Exits', status: 'Monitoring' },
  { id: 'EMP11458', name: 'Priya Nair', initials: 'PN', role: 'Account Executive', dept: 'Mid-Market APAC', manager: 'Carmen Diaz', tenure: 3.1, lastPromo: 19, salaryVsMarket: -14, rating: 4.2, engagement: 58, burnout: 41, score: 67, pattern: 'Opportunity', topDriver: 'Comp Gap', status: 'In review' },
  { id: 'EMP10982', name: 'Daniel Park', initials: 'DP', role: 'Sales Engineer', dept: 'Enterprise Sales · West', manager: 'Roberto Silva', tenure: 4.8, lastPromo: 31, salaryVsMarket: -19, rating: 4.5, engagement: 55, burnout: 62, score: 73, pattern: 'Opportunity', topDriver: 'No Promo', status: 'Comp review' },
  { id: 'EMP10556', name: 'Aisha Sheikh', initials: 'AS', role: 'ML Engineer', dept: 'ML Research', manager: 'Olivia Brennan', tenure: 2.7, lastPromo: 0, salaryVsMarket: -4, rating: 3.9, engagement: 51, burnout: 35, score: 49, pattern: 'Disengagement', topDriver: 'Low Engagement', status: 'New flag' },
  { id: 'EMP11201', name: 'Tomás Costa', initials: 'TC', role: 'Senior SWE', dept: 'Platform · Storage', manager: 'Marcus Liu', tenure: 5.4, lastPromo: 18, salaryVsMarket: -13, rating: 4.3, engagement: 60, burnout: 52, score: 62, pattern: 'Burnout', topDriver: 'Workload', status: 'Monitoring' },
  { id: 'EMP10334', name: 'Hannah Schmidt', initials: 'HS', role: 'AE', dept: 'Mid-Market APAC', manager: 'Carmen Diaz', tenure: 1.9, lastPromo: 0, salaryVsMarket: -6, rating: 3.7, engagement: 44, burnout: 38, score: 54, pattern: 'Disengagement', topDriver: 'Engagement', status: 'Stay interview' },
  { id: 'EMP11067', name: 'Yuki Tanaka', initials: 'YT', role: 'Sr Data Scientist', dept: 'ML Research', manager: 'Olivia Brennan', tenure: 6.2, lastPromo: 24, salaryVsMarket: -16, rating: 4.6, engagement: 65, burnout: 58, score: 68, pattern: 'Opportunity', topDriver: 'Promo Delay', status: 'In review' },
  { id: 'EMP10719', name: 'Carlos Mendes', initials: 'CM', role: 'Senior SWE', dept: 'Platform · Auth', manager: 'Anita Rao', tenure: 3.8, lastPromo: 15, salaryVsMarket: -9, rating: 4.0, engagement: 47, burnout: 71, score: 65, pattern: 'Burnout', topDriver: 'Workload', status: 'In review' },
];

// 12-month risk trajectory for a sample employee (Arjun)
const ARJUN_TRAJECTORY = [
  { month: 'Nov', score: 38 }, { month: 'Dec', score: 41 },
  { month: 'Jan', score: 44 }, { month: 'Feb', score: 48 },
  { month: 'Mar', score: 52 }, { month: 'Apr', score: 56 },
  { month: 'May', score: 60 }, { month: 'Jun', score: 64 },
  { month: 'Jul', score: 68, event: 'Mgr change' },
  { month: 'Aug', score: 71 }, { month: 'Sep', score: 75 },
  { month: 'Oct', score: 78 },
];

// Scatter data for Pattern page (employees plotted by 2 features)
const SCATTER_BY_PATTERN = {
  burnout: [
    { x: 78, y: 62, name: 'Arjun S.', score: 78 }, { x: 71, y: 55, name: 'Carlos M.', score: 65 },
    { x: 62, y: 48, name: 'Tomás C.', score: 62 }, { x: 58, y: 52, name: 'Hema P.', score: 58 },
    { x: 54, y: 41, name: 'Devi R.', score: 54 }, { x: 48, y: 38, name: 'Sam K.', score: 48 },
    { x: 73, y: 58, name: 'Daniel P.', score: 73 }, { x: 65, y: 51, name: 'Lila V.', score: 60 },
    { x: 81, y: 71, name: 'Mark Z.', score: 81 }, { x: 44, y: 32, name: 'Tara N.', score: 44 },
  ],
  disengage: [
    { x: 41, y: 28, name: 'Sneha K.', score: 58 }, { x: 44, y: 22, name: 'Hannah S.', score: 54 },
    { x: 51, y: 35, name: 'Aisha S.', score: 49 }, { x: 38, y: 24, name: 'Ravi M.', score: 52 },
    { x: 47, y: 31, name: 'Eva W.', score: 47 }, { x: 33, y: 18, name: 'Rita J.', score: 41 },
  ],
  opportunity: [
    { x: 22, y: 78, name: 'Meera I.', score: 71 }, { x: 19, y: 84, name: 'Rajesh P.', score: 64 },
    { x: 14, y: 81, name: 'Priya N.', score: 67 }, { x: 16, y: 76, name: 'Yuki T.', score: 68 },
    { x: 11, y: 79, name: 'Ari K.', score: 62 }, { x: 8, y: 88, name: 'Joel B.', score: 58 },
  ],
  instability: [
    { x: 51, y: 64, name: 'Vikram J.', score: 51 }, { x: 47, y: 61, name: 'Nora D.', score: 47 },
    { x: 44, y: 58, name: 'Iris L.', score: 44 },
  ],
};

// Interventions kanban
const INTERVENTIONS = {
  backlog: [
    { id: 'IV-2814', title: 'Comp adjustment — 47 high-performers', subject: 'Sales · Eng', owner: 'CHRO', impact: -21, daysOpen: 2 },
    { id: 'IV-2815', title: 'Stay interview · Sneha Kapoor', subject: 'EMP11203', owner: 'Anita Rao', impact: -8, daysOpen: 1 },
    { id: 'IV-2816', title: 'Workload audit · Auth Team', subject: '8 employees', owner: 'David Park', impact: -18, daysOpen: 3 },
  ],
  inProgress: [
    { id: 'IV-2801', title: 'Comp review · Marcus Rivera', subject: 'EMP10412', owner: 'Compensation', impact: -14, daysOpen: 8, progress: 65 },
    { id: 'IV-2803', title: 'Promotion case · Meera Iyer', subject: 'EMP10412', owner: 'David Park', impact: -16, daysOpen: 12, progress: 40 },
    { id: 'IV-2805', title: 'Skip-level meetings · Platform', subject: '12 employees', owner: 'CHRO', impact: -11, daysOpen: 5, progress: 75 },
    { id: 'IV-2807', title: 'On-call rotation reduction', subject: 'Auth Team', owner: 'Anita Rao', impact: -12, daysOpen: 6, progress: 50 },
  ],
  review: [
    { id: 'IV-2792', title: 'Equity refresh · 18 senior ICs', subject: 'Engineering', owner: 'CFO + CHRO', impact: -19, daysOpen: 14, progress: 95 },
    { id: 'IV-2795', title: 'Manager coaching · Storage', subject: 'Marcus Liu', owner: 'CHRO', impact: -9, daysOpen: 10, progress: 90 },
  ],
  done: [
    { id: 'IV-2741', title: 'Q3 comp band realignment', subject: 'All Engineering', owner: 'CHRO', impact: -23, daysOpen: 28, progress: 100, result: 'Risk ↓18 pts org-wide' },
    { id: 'IV-2768', title: 'Stay program rollout · Sales', subject: '312 reps', owner: 'VP Sales', impact: -12, daysOpen: 21, progress: 100, result: 'Saved 14 reps' },
    { id: 'IV-2774', title: 'Promotion approval · 6 staff ICs', subject: 'Platform', owner: 'David Park', impact: -8, daysOpen: 17, progress: 100, result: 'All retained' },
  ],
};

// Reports
const REPORTS = [
  { name: 'Weekly Executive Brief', kind: 'Recurring', schedule: 'Every Monday · 8 AM IST', last: '2 hours ago', recipients: 4 },
  { name: 'Board Risk Summary Q4', kind: 'One-off', schedule: 'Generated Oct 22', last: '8 days ago', recipients: 12 },
  { name: 'BU Manager Effectiveness', kind: 'Recurring', schedule: 'First of month', last: '24 days ago', recipients: 47 },
  { name: 'High-Risk Employee Watchlist', kind: 'Recurring', schedule: 'Daily · 6 AM', last: '6 hours ago', recipients: 8 },
  { name: 'Intervention Outcomes Tracker', kind: 'Recurring', schedule: 'Bi-weekly', last: '4 days ago', recipients: 6 },
  { name: 'Compensation Gap Analysis', kind: 'One-off', schedule: 'Generated Oct 19', last: '11 days ago', recipients: 5 },
];

// Action history for an employee (used in drawer)
const EMP_ACTIONS_LOG = [
  { date: 'Oct 24', actor: 'Anita Rao', action: 'Completed 1:1 follow-up', kind: 'meeting' },
  { date: 'Oct 18', actor: 'STRATA AI', action: 'Risk score crossed 75 threshold', kind: 'system' },
  { date: 'Oct 12', actor: 'Anita Rao', action: 'Reduced on-call rotation', kind: 'action' },
  { date: 'Oct 03', actor: 'David Park', action: 'Skip-level scheduled', kind: 'meeting' },
  { date: 'Sep 28', actor: 'STRATA AI', action: 'Pattern matched: Burnout (82% conf)', kind: 'system' },
];

// ============================================================
// EMPLOYEE DRAWER — drill-down for any employee
// ============================================================
function EmployeeDrawer({ employee, onClose, onOpenAction }) {
  const [simComp, setSimComp] = useState(0);
  const [simWorkload, setSimWorkload] = useState(0);
  const [simPromo, setSimPromo] = useState(0);

  if (!employee) return null;

  // Find the full employee record
  const emp = INDIVIDUALS.find(e => e.id === employee.id) || PEOPLE_EXTRA.find(e => e.id === employee.id) || employee;
  const meta = riskMeta(emp.score);

  const simulatedScore = useMemo(() => {
    let s = emp.score;
    s -= simComp * 0.5;
    s -= simWorkload * 0.25;
    s -= simPromo * 18;
    return Math.max(0, Math.min(100, Math.round(s)));
  }, [emp.score, simComp, simWorkload, simPromo]);

  // Simulated raw metrics (Layer 1)
  const rawMetrics = [
    { label: 'Login Time (avg)', value: '9:42 AM', state: 'late' },
    { label: 'Active Hours', value: '4.1 hrs', state: 'low' },
    { label: 'Idle Time', value: '2.3 hrs', state: 'high' },
    { label: 'Tenure', value: `${emp.tenure} yrs`, state: 'normal' },
    { label: 'Last Promotion', value: emp.lastPromo === 0 ? 'Never' : `${emp.lastPromo} mo ago`, state: emp.lastPromo > 24 ? 'high' : 'normal' },
    { label: 'Performance Rating', value: emp.rating || '4.0', state: 'normal' },
    { label: 'Engagement Score', value: emp.engagement || 50, state: emp.engagement < 50 ? 'low' : 'normal' },
    { label: 'Survey Score', value: '58', state: 'low' },
  ];

  const derivedSignals = [
    { label: 'Activity Δ', value: '−28%', delta: -28, threshold: '−20%' },
    { label: 'Idle Ratio', value: '32%', delta: +32, threshold: '> 25%' },
    { label: 'Productivity Δ', value: '−24%', delta: -24, threshold: '−15%' },
    { label: 'Salary vs Market', value: `${emp.salaryVsMarket || -18}%`, delta: emp.salaryVsMarket || -18, threshold: 'P50 band' },
    { label: 'Promo Delay', value: `${emp.lastPromo || 26} mo`, delta: 26, threshold: '> 18 mo' },
  ];

  const activeFlags = [
    { label: 'Activity Drop > 20%', triggered: true },
    { label: 'Idle Ratio > 25%', triggered: true },
    { label: 'No Promo > 18 mo', triggered: true },
    { label: 'Engagement Score < 60', triggered: true },
    { label: 'Manager Rating < 3/5', triggered: false },
  ];

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed', inset: 0, background: 'rgba(14, 11, 31, 0.5)',
          backdropFilter: 'blur(4px)', zIndex: 100,
          animation: 'fadeIn 0.18s ease-out',
        }}
      />
      {/* Drawer */}
      <aside style={{
        position: 'fixed', top: 0, right: 0, bottom: 0, width: 540, zIndex: 101,
        background: C.canvas, overflowY: 'auto',
        animation: 'slideInRight 0.28s cubic-bezier(0.22,1,0.36,1)',
        boxShadow: '-12px 0 40px rgba(14,11,31,0.18)',
      }}>
        {/* Header */}
        <div style={{
          padding: '18px 22px', background: C.surface,
          borderBottom: `1px solid ${C.border}`, position: 'sticky', top: 0, zIndex: 5,
          display: 'flex', alignItems: 'center', gap: 14,
        }}>
          <Avatar initials={emp.initials} size={42} tone="auto" />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: C.ink }}>{emp.name}</div>
              <Pill color={meta.color} soft={meta.soft} dot>{meta.label} risk</Pill>
            </div>
            <div style={{ fontSize: 11.5, color: C.muted, marginTop: 2 }}>
              {emp.role} · {emp.dept} · <Mono size={10} color={C.muted}>{emp.id}</Mono>
            </div>
          </div>
          <button onClick={onClose} className="btn-ghost icon-only"><X size={14} /></button>
        </div>

        <div style={{ padding: 22 }}>

          {/* Big risk score + trajectory side by side */}
          <div className="card" style={{ padding: 16, marginBottom: 14 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: 18, alignItems: 'center' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ position: 'relative', width: 130, height: 130, margin: '0 auto' }}>
                  <ResponsiveContainer>
                    <RadialBarChart innerRadius="76%" outerRadius="100%" startAngle={90} endAngle={90 - (emp.score / 100) * 360} data={[{ value: emp.score }]}>
                      <PolarAngleAxis type="number" domain={[0, 100]} dataKey="value" tick={false} />
                      <RadialBar background={{ fill: C.canvasHi }} dataKey="value" fill={meta.color} cornerRadius={8} />
                    </RadialBarChart>
                  </ResponsiveContainer>
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                    <Mono size={32} weight={600} color={C.ink}>{emp.score}</Mono>
                    <div style={{ fontSize: 9, color: C.dim, letterSpacing: '0.06em' }}>/ 100</div>
                  </div>
                </div>
              </div>
              <div>
                <Eyebrow>12-MONTH TRAJECTORY</Eyebrow>
                <div style={{ height: 100, marginTop: 8, marginLeft: -10 }}>
                  <ResponsiveContainer>
                    <AreaChart data={ARJUN_TRAJECTORY} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="empTraj" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor={meta.color} stopOpacity={0.3} />
                          <stop offset="100%" stopColor={meta.color} stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: C.dim, fontSize: 9, fontFamily: 'JetBrains Mono' }} />
                      <YAxis hide domain={[0, 100]} />
                      <Tooltip contentStyle={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 6, fontSize: 11 }} />
                      <Area type="monotone" dataKey="score" stroke={meta.color} strokeWidth={2} fill="url(#empTraj)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div style={{ display: 'flex', gap: 12, fontSize: 10, color: C.muted, paddingLeft: 6 }}>
                  <span>Started <Mono size={10} color={C.ink}>38</Mono></span>
                  <span>Now <Mono size={10} color={meta.color}>{emp.score}</Mono></span>
                  <span style={{ color: C.rose }}>+40 pts in 12mo</span>
                </div>
              </div>
            </div>
          </div>

          {/* 5-LAYER TRACE — the differentiator */}
          <div className="card" style={{ padding: 16, marginBottom: 14 }}>
            <Eyebrow color={C.brand}>HOW THIS SCORE WAS BUILT · 5-LAYER TRACE</Eyebrow>

            {/* Layer 1: Raw */}
            <div style={{ marginTop: 14, paddingLeft: 14, borderLeft: `2px solid ${C.L1}`, paddingBottom: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <span style={{ background: C.L1, color: '#fff', width: 18, height: 18, borderRadius: 4, fontSize: 10, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>1</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: C.ink }}>Raw Metrics</span>
                <span style={{ fontSize: 10, color: C.dim }}>(8 of 32 measured)</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 6 }}>
                {rawMetrics.map((m) => (
                  <div key={m.label} style={{
                    background: C.canvasHi, padding: '6px 10px', borderRadius: 5,
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  }}>
                    <span style={{ fontSize: 10.5, color: C.muted }}>{m.label}</span>
                    <Mono size={11} color={m.state === 'high' || m.state === 'low' || m.state === 'late' ? C.rose : C.ink}>{m.value}</Mono>
                  </div>
                ))}
              </div>
            </div>

            {/* Layer 2: Derived */}
            <div style={{ marginTop: 6, paddingLeft: 14, borderLeft: `2px solid ${C.L2}`, paddingBottom: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <span style={{ background: C.L2, color: '#fff', width: 18, height: 18, borderRadius: 4, fontSize: 10, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>2</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: C.ink }}>Derived Signals</span>
                <span style={{ fontSize: 10, color: C.dim }}>(5 strong negatives)</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {derivedSignals.map((d) => {
                  const isBad = (typeof d.delta === 'number' && d.delta < 0) || (typeof d.delta === 'number' && d.delta > 18);
                  return (
                    <div key={d.label} style={{
                      display: 'grid', gridTemplateColumns: '1fr auto auto', gap: 12, alignItems: 'center',
                      padding: '5px 10px', background: isBad ? C.rCritSoft + '40' : C.canvasHi, borderRadius: 5,
                    }}>
                      <span style={{ fontSize: 10.5, color: C.inkSoft }}>{d.label}</span>
                      <Mono size={11} weight={600} color={isBad ? C.rose : C.ink}>{d.value}</Mono>
                      <span style={{ fontSize: 9, color: C.dim, fontFamily: 'JetBrains Mono' }}>vs {d.threshold}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Layer 3: Flags */}
            <div style={{ marginTop: 6, paddingLeft: 14, borderLeft: `2px solid ${C.L3}`, paddingBottom: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <span style={{ background: C.L3, color: '#fff', width: 18, height: 18, borderRadius: 4, fontSize: 10, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>3</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: C.ink }}>Active Flags</span>
                <span style={{ fontSize: 10, color: C.dim }}>(4 of 5 triggered)</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                {activeFlags.map((f) => (
                  <span key={f.label} style={{
                    fontSize: 10, padding: '3px 8px', borderRadius: 4, fontWeight: 500,
                    background: f.triggered ? C.rCritSoft : C.canvasHi,
                    color: f.triggered ? C.rose : C.dim,
                    border: `1px solid ${f.triggered ? C.rCritSoft : C.border}`,
                    fontFamily: 'JetBrains Mono',
                  }}>
                    {f.triggered ? '🚩' : '○'} {f.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Layer 4: Pattern */}
            <div style={{ marginTop: 6, paddingLeft: 14, borderLeft: `2px solid ${C.L4}`, paddingBottom: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <span style={{ background: C.L4, color: '#fff', width: 18, height: 18, borderRadius: 4, fontSize: 10, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>4</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: C.ink }}>Pattern Match</span>
              </div>
              <div style={{
                background: C.L4 + '12', padding: 10, borderRadius: 6,
                display: 'flex', alignItems: 'center', gap: 10,
              }}>
                <Flame size={16} color={C.L4} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: C.ink }}>{emp.pattern || 'Burnout'} Risk</div>
                  <div style={{ fontSize: 10, color: C.muted }}>Matches 82% confidence · 184 employees in same cluster</div>
                </div>
                <Mono size={14} weight={600} color={C.L4}>82%</Mono>
              </div>
            </div>

            {/* Layer 5: Final */}
            <div style={{ marginTop: 6, paddingLeft: 14, borderLeft: `2px solid ${C.L5}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <span style={{ background: C.L5, color: '#fff', width: 18, height: 18, borderRadius: 4, fontSize: 10, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>5</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: C.ink }}>Final Risk Score</span>
              </div>
              <div style={{
                background: meta.soft, padding: '12px 14px', borderRadius: 8,
                display: 'flex', alignItems: 'center', gap: 14,
              }}>
                <Mono size={28} weight={700} color={meta.color}>{emp.score}</Mono>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: meta.color, marginBottom: 2 }}>{meta.label} risk · Predicted exit window 30–60 days</div>
                  <div style={{ fontSize: 10.5, color: C.inkSoft }}>72% probability of voluntary exit in next 6 months</div>
                </div>
              </div>
            </div>
          </div>

          {/* What-If simulator */}
          <div className="card" style={{ padding: 16, marginBottom: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4 }}>
              <Eyebrow color={C.teal}>WHAT-IF SIMULATOR</Eyebrow>
              <button onClick={() => { setSimComp(0); setSimWorkload(0); setSimPromo(0); }} style={{
                background: 'none', border: 'none', color: C.dim, fontSize: 10,
                cursor: 'pointer', fontFamily: 'inherit', display: 'inline-flex', alignItems: 'center', gap: 4,
              }}><RefreshCw size={9} /> Reset</button>
            </div>
            <p style={{ fontSize: 11, color: C.muted, margin: '4px 0 14px' }}>Drag sliders to see predicted score change</p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14, marginBottom: 14 }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                  <span style={{ fontSize: 10.5, color: C.inkSoft, fontWeight: 500 }}>Comp +%</span>
                  <Mono size={10} color={C.brand}>+{simComp}%</Mono>
                </div>
                <input type="range" className="strata-slider" min="0" max="25" value={simComp} onChange={(e) => setSimComp(+e.target.value)} />
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                  <span style={{ fontSize: 10.5, color: C.inkSoft, fontWeight: 500 }}>Workload −%</span>
                  <Mono size={10} color={C.brand}>−{simWorkload}%</Mono>
                </div>
                <input type="range" className="strata-slider" min="0" max="40" value={simWorkload} onChange={(e) => setSimWorkload(+e.target.value)} />
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                  <span style={{ fontSize: 10.5, color: C.inkSoft, fontWeight: 500 }}>Promo</span>
                  <Mono size={10} color={C.brand}>{simPromo === 0 ? 'No' : 'Yes'}</Mono>
                </div>
                <input type="range" className="strata-slider" min="0" max="1" value={simPromo} onChange={(e) => setSimPromo(+e.target.value)} />
              </div>
            </div>

            <div style={{
              background: C.canvasHi, borderRadius: 8, padding: 14,
              display: 'flex', alignItems: 'center', justifyContent: 'space-around',
            }}>
              <div style={{ textAlign: 'center' }}>
                <Eyebrow color={C.dim}>NOW</Eyebrow>
                <Mono size={28} weight={600} color={meta.color}>{emp.score}</Mono>
              </div>
              <ArrowRight size={18} color={C.dim} />
              <div style={{ textAlign: 'center' }}>
                <Eyebrow color={C.dim}>PREDICTED</Eyebrow>
                <Mono size={28} weight={600} color={riskMeta(simulatedScore).color}>{simulatedScore}</Mono>
                <div style={{ fontSize: 10, color: C.emerald, fontFamily: 'JetBrains Mono', marginTop: 2 }}>−{emp.score - simulatedScore} pts</div>
              </div>
            </div>
          </div>

          {/* Recommended actions */}
          <div className="card" style={{ padding: 16, marginBottom: 14 }}>
            <Eyebrow>RECOMMENDED ACTIONS</Eyebrow>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 10 }}>
              {[
                { icon: Flame, text: 'Reduce on-call rotation by 50%', impact: -12, owner: 'Anita Rao' },
                { icon: DollarSign, text: 'Open out-of-cycle comp review', impact: -14, owner: 'Compensation' },
                { icon: Award, text: 'Build promotion case for Staff IC', impact: -16, owner: 'David Park' },
                { icon: MessageSquare, text: 'Schedule skip-level conversation', impact: -8, owner: 'CHRO' },
              ].map((a, i) => {
                const Icon = a.icon;
                return (
                  <button
                    key={i}
                    onClick={() => onOpenAction({ ...a, employee: emp })}
                    style={{
                      background: C.canvasHi, border: `1px solid ${C.border}`, borderRadius: 7,
                      padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 10,
                      cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left', width: '100%',
                      transition: 'all 0.12s',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = C.surface; e.currentTarget.style.borderColor = C.brand; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = C.canvasHi; e.currentTarget.style.borderColor = C.border; }}
                  >
                    <Icon size={13} color={C.brand} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 12, color: C.ink, fontWeight: 500 }}>{a.text}</div>
                      <div style={{ fontSize: 10, color: C.muted, marginTop: 1 }}>Owner: {a.owner}</div>
                    </div>
                    <Pill color={C.emerald} soft={C.emeraldSoft}>{a.impact} pts</Pill>
                    <ArrowUpRight size={11} color={C.dim} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action history */}
          <div className="card" style={{ padding: 16 }}>
            <Eyebrow>ACTION HISTORY</Eyebrow>
            <div style={{ marginTop: 12, position: 'relative' }}>
              <div style={{ position: 'absolute', left: 5, top: 8, bottom: 8, width: 1, background: C.border }} />
              {EMP_ACTIONS_LOG.map((log, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, marginBottom: 12, position: 'relative' }}>
                  <div style={{
                    width: 11, height: 11, borderRadius: '50%', flexShrink: 0, marginTop: 3,
                    background: log.kind === 'system' ? C.brand : log.kind === 'meeting' ? C.teal : C.emerald,
                    border: `2px solid ${C.canvas}`,
                  }} />
                  <div style={{ flex: 1, fontSize: 11.5 }}>
                    <div style={{ color: C.ink, fontWeight: 500 }}>{log.action}</div>
                    <div style={{ color: C.muted, fontSize: 10, marginTop: 1 }}>
                      <Mono size={10} color={C.muted}>{log.date}</Mono> · by {log.actor}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

// ============================================================
// ACTION MODAL — multi-step approval workflow
// ============================================================
function ActionModal({ action, onClose }) {
  const [step, setStep] = useState(1);
  const [owner, setOwner] = useState(action?.owner || 'CHRO');
  const [deadline, setDeadline] = useState('Nov 7, 2026');
  const [notes, setNotes] = useState('');

  if (!action) return null;

  const steps = [
    { n: 1, label: 'Review' },
    { n: 2, label: 'Configure' },
    { n: 3, label: 'Confirm' },
    { n: 4, label: 'Tracking' },
  ];

  const Icon = action.icon || Compass;

  return (
    <>
      <div onClick={onClose} style={{
        position: 'fixed', inset: 0, background: 'rgba(14, 11, 31, 0.5)',
        backdropFilter: 'blur(4px)', zIndex: 200,
        animation: 'fadeIn 0.18s ease-out',
      }} />
      <div style={{
        position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
        width: 600, maxHeight: '88vh', background: C.surface, zIndex: 201,
        borderRadius: 14, overflow: 'hidden', display: 'flex', flexDirection: 'column',
        boxShadow: '0 20px 60px rgba(14,11,31,0.32)',
        animation: 'modalIn 0.24s cubic-bezier(0.22,1,0.36,1)',
      }}>
        {/* Header */}
        <div style={{ padding: '18px 22px', borderBottom: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 9, background: (action.color || C.brand) + '15',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            <Icon size={16} color={action.color || C.brand} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <Eyebrow color={action.color || C.brand}>INTERVENTION WORKFLOW</Eyebrow>
            <div style={{ fontSize: 14, fontWeight: 600, color: C.ink, marginTop: 2 }}>
              {action.headline || action.text || 'Approve action'}
            </div>
          </div>
          <button onClick={onClose} className="btn-ghost icon-only"><X size={14} /></button>
        </div>

        {/* Step indicator */}
        <div style={{
          padding: '14px 22px', background: C.canvasHi,
          borderBottom: `1px solid ${C.border}`,
          display: 'flex', alignItems: 'center', gap: 6,
        }}>
          {steps.map((s, i) => (
            <React.Fragment key={s.n}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <div style={{
                  width: 22, height: 22, borderRadius: '50%',
                  background: s.n < step ? C.emerald : s.n === step ? C.brand : C.surface,
                  color: s.n <= step ? '#fff' : C.dim,
                  border: s.n <= step ? 'none' : `1px solid ${C.border}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 10, fontWeight: 700,
                }}>
                  {s.n < step ? <CheckCircle2 size={12} /> : s.n}
                </div>
                <span style={{ fontSize: 11, color: s.n === step ? C.ink : C.muted, fontWeight: s.n === step ? 600 : 500 }}>{s.label}</span>
              </div>
              {i < steps.length - 1 && (
                <div style={{ flex: 1, height: 1, background: s.n < step ? C.emerald : C.border, margin: '0 6px' }} />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Content */}
        <div style={{ padding: 22, overflowY: 'auto', flex: 1 }}>
          {step === 1 && (
            <div>
              <div style={{ fontSize: 13, color: C.ink, fontWeight: 600, marginBottom: 8 }}>Predicted impact</div>
              <p style={{ fontSize: 12, color: C.muted, margin: '0 0 14px', lineHeight: 1.55 }}>
                {action.detail || `This intervention will affect ${action.employee?.name || '47 employees'}. The model estimates the following outcomes based on 124 historical cases of similar interventions.`}
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 14 }}>
                <div style={{ background: C.emeraldSoft, padding: 12, borderRadius: 8, borderLeft: `3px solid ${C.emerald}` }}>
                  <Eyebrow color={C.emerald}>RISK REDUCTION</Eyebrow>
                  <Mono size={20} weight={700} color={C.emerald}>{action.impact || '−21'} pts</Mono>
                  <div style={{ fontSize: 10, color: C.muted, marginTop: 2 }}>Per affected employee</div>
                </div>
                <div style={{ background: C.brandSoft, padding: 12, borderRadius: 8, borderLeft: `3px solid ${C.brand}` }}>
                  <Eyebrow color={C.brand}>EMPLOYEES AFFECTED</Eyebrow>
                  <Mono size={20} weight={700} color={C.brand}>{action.employee ? '1' : '47'}</Mono>
                  <div style={{ fontSize: 10, color: C.muted, marginTop: 2 }}>Targeted scope</div>
                </div>
                <div style={{ background: C.amberSoft, padding: 12, borderRadius: 8, borderLeft: `3px solid ${C.amber}` }}>
                  <Eyebrow color={C.amber}>EST. COST</Eyebrow>
                  <Mono size={20} weight={700} color={C.amber}>$1.8M</Mono>
                  <div style={{ fontSize: 10, color: C.muted, marginTop: 2 }}>Vs $3.2M backfill saved</div>
                </div>
              </div>

              <Eyebrow>HISTORICAL PRECEDENT</Eyebrow>
              <div style={{ marginTop: 8, padding: 12, background: C.canvasHi, borderRadius: 8, fontSize: 11.5, color: C.inkSoft, lineHeight: 1.55 }}>
                Q3 2025 comp realignment cycle: 38 employees adjusted, retention rate <strong style={{ color: C.emerald }}>91% at 12 months</strong> vs 67% expected baseline. Estimated saved $4.1M.
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <div style={{ fontSize: 13, color: C.ink, fontWeight: 600, marginBottom: 14 }}>Configure rollout</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div>
                  <Eyebrow>OWNER</Eyebrow>
                  <select value={owner} onChange={(e) => setOwner(e.target.value)} className="bare-select" style={{ width: '100%', marginTop: 6 }}>
                    <option>CHRO</option><option>VP Engineering</option><option>VP Sales</option><option>Anita Rao</option><option>Compensation Team</option>
                  </select>
                </div>
                <div>
                  <Eyebrow>TARGET COMPLETION DATE</Eyebrow>
                  <input value={deadline} onChange={(e) => setDeadline(e.target.value)} style={{
                    width: '100%', marginTop: 6, padding: '8px 12px',
                    border: `1px solid ${C.border}`, borderRadius: 7, fontSize: 12, fontFamily: 'inherit',
                  }} />
                </div>
                <div>
                  <Eyebrow>EXECUTIVE NOTES (optional)</Eyebrow>
                  <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Context for the intervention owner…" style={{
                    width: '100%', marginTop: 6, padding: '8px 12px',
                    border: `1px solid ${C.border}`, borderRadius: 7, fontSize: 12, fontFamily: 'inherit',
                    minHeight: 70, resize: 'vertical',
                  }} />
                </div>
                <div>
                  <Eyebrow>SUCCESS METRIC</Eyebrow>
                  <div style={{ marginTop: 6, padding: 10, background: C.canvasHi, borderRadius: 7, fontSize: 11.5, color: C.inkSoft }}>
                    Risk score reduction of at least <strong style={{ color: C.ink }}>15 points</strong> within 60 days, measured weekly via STRATA model.
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <div style={{ fontSize: 13, color: C.ink, fontWeight: 600, marginBottom: 14 }}>Confirm and execute</div>
              <div style={{ background: C.canvasHi, borderRadius: 8, padding: 14, marginBottom: 12 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', rowGap: 10, fontSize: 12 }}>
                  <span style={{ color: C.muted }}>Action</span><span style={{ color: C.ink, fontWeight: 500 }}>{action.headline || action.text}</span>
                  <span style={{ color: C.muted }}>Owner</span><span style={{ color: C.ink, fontWeight: 500 }}>{owner}</span>
                  <span style={{ color: C.muted }}>Target date</span><span style={{ color: C.ink, fontWeight: 500 }}>{deadline}</span>
                  <span style={{ color: C.muted }}>Predicted impact</span><span style={{ color: C.emerald, fontWeight: 600 }}>{action.impact || '−21'} risk pts</span>
                  <span style={{ color: C.muted }}>Notifications</span><span style={{ color: C.ink, fontWeight: 500 }}>Owner + affected manager + HRBP</span>
                </div>
              </div>
              <div style={{
                padding: 12, background: C.amberSoft, borderRadius: 8, border: `1px solid ${C.amber}30`,
                display: 'flex', gap: 10, alignItems: 'flex-start',
              }}>
                <AlertTriangle size={14} color={C.amber} style={{ marginTop: 2 }} />
                <div style={{ fontSize: 11, color: C.inkSoft, lineHeight: 1.5 }}>
                  This action will be logged in the intervention tracker and visible to the assigned owner. Affected employees will not be notified directly.
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div style={{ textAlign: 'center', padding: '14px 0' }}>
              <div style={{
                width: 56, height: 56, borderRadius: '50%', background: C.emeraldSoft,
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14,
              }}>
                <CheckCircle2 size={28} color={C.emerald} />
              </div>
              <div style={{ fontSize: 16, fontWeight: 700, color: C.ink }}>Intervention created</div>
              <p style={{ fontSize: 12, color: C.muted, margin: '6px 0 18px', maxWidth: 380, marginLeft: 'auto', marginRight: 'auto' }}>
                Tracking ID <Mono size={11} color={C.brand}>IV-2817</Mono> assigned. Notifications sent. The intervention will appear on the owner's dashboard within 5 minutes.
              </p>
              <div style={{ background: C.canvasHi, padding: 12, borderRadius: 8, textAlign: 'left', maxWidth: 420, margin: '0 auto', display: 'grid', gridTemplateColumns: '120px 1fr', rowGap: 8, fontSize: 12 }}>
                <span style={{ color: C.muted }}>Tracking ID</span><Mono size={11} color={C.ink}>IV-2817</Mono>
                <span style={{ color: C.muted }}>Status</span><Pill color={C.amber} soft={C.amberSoft} dot>Backlog</Pill>
                <span style={{ color: C.muted }}>Next checkpoint</span><span style={{ color: C.ink }}>3 days</span>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{
          padding: '14px 22px', borderTop: `1px solid ${C.border}`, background: C.canvasHi,
          display: 'flex', gap: 8, justifyContent: 'flex-end',
        }}>
          {step === 4 ? (
            <>
              <button className="btn-ghost" onClick={onClose}>Close</button>
              <button className="btn-primary">Open in Interventions →</button>
            </>
          ) : (
            <>
              <button className="btn-ghost" onClick={onClose}>Cancel</button>
              {step > 1 && <button className="btn-ghost" onClick={() => setStep(step - 1)}>← Back</button>}
              {step < 3 && <button className="btn-primary" onClick={() => setStep(step + 1)}>Continue →</button>}
              {step === 3 && <button className="btn-primary" onClick={() => setStep(4)}>
                <CheckCircle2 size={12} /> Approve & execute
              </button>}
            </>
          )}
        </div>
      </div>
    </>
  );
}

// ============================================================
// PAGE: FRAMEWORK — interactive 5-layer architecture
// ============================================================
function FrameworkPage() {
  const [activeLayer, setActiveLayer] = useState(1);
  const layer = FRAMEWORK[activeLayer - 1];

  // Sample employee trace (Arjun)
  const sampleData = {
    1: { title: 'Raw inputs measured for Arjun Singh', items: [
      { k: 'Login Time', v: '9:42 AM', src: 'We360 Tracker' },
      { k: 'Active Hours', v: '4.1 hrs', src: 'We360 Tracker' },
      { k: 'Idle Time', v: '2.3 hrs', src: 'We360 Tracker' },
      { k: 'Tenure', v: '4.2 yrs', src: 'HRIS · Workday' },
      { k: 'Salary', v: '₹38L', src: 'Payroll' },
      { k: 'Last Promo', v: '26 mo ago', src: 'HRIS' },
      { k: 'Engagement Score', v: '52 / 100', src: 'Pulse Survey' },
      { k: 'Performance Rating', v: '3.8 / 5', src: 'Performance' },
    ] },
    2: { title: 'Signals derived from raw metrics', items: [
      { k: 'Activity Δ', v: '−28%', formula: 'Active Hours − rolling 90d baseline' },
      { k: 'Productivity Δ', v: '−24%', formula: 'Output / hour vs role benchmark' },
      { k: 'Idle Ratio', v: '32%', formula: 'Idle Time ÷ Total Logged Time' },
      { k: 'Salary vs Market', v: '−18%', formula: 'Salary ÷ Market P50 − 1' },
      { k: 'Promo Delay', v: '+8 mo', formula: 'Months since promo − band median (18mo)' },
    ] },
    3: { title: 'Rule-based flags evaluated', items: [
      { k: 'Activity Drop > 20%', v: '🚩 Triggered', formula: '−28% < −20% threshold' },
      { k: 'Idle Ratio > 25%', v: '🚩 Triggered', formula: '32% > 25%' },
      { k: 'No Promo > 18mo', v: '🚩 Triggered', formula: '26mo > 18mo' },
      { k: 'Engagement < 60', v: '🚩 Triggered', formula: '52 < 60' },
      { k: 'Manager Rating < 3/5', v: '○ OK', formula: '4.0 ≥ 3' },
    ] },
    4: { title: 'Pattern clustering (4 archetypes)', items: [
      { k: 'Burnout', v: '✓ MATCH · 82% conf', formula: 'High workload + activity drop + idle spike' },
      { k: 'Disengagement', v: '— 34%', formula: 'Engagement decline + low survey' },
      { k: 'Opportunity', v: '— 28%', formula: 'High performer + comp gap + no promo' },
      { k: 'Instability', v: '— 12%', formula: 'Irregular patterns + peer exits' },
    ] },
    5: { title: 'Final ensemble score', items: [
      { k: 'Logistic regression score', v: '0.78', formula: 'Σ weighted flag contributions' },
      { k: 'Pattern boost', v: '+8 pts', formula: 'Confidence-weighted match' },
      { k: 'Time horizon', v: '30–60 days', formula: 'Hazard curve at score=78' },
      { k: 'Final risk score', v: '78 / 100', formula: 'Calibrated to actual exit data' },
    ] },
  };

  return (
    <div>
      <div style={{ marginBottom: 22 }}>
        <Eyebrow color={C.brand}>METHODOLOGY · LAYER ARCHITECTURE</Eyebrow>
        <h1 style={{ fontFamily: '"Bricolage Grotesque", serif', fontSize: 26, fontWeight: 600, margin: '8px 0 4px', color: C.ink, letterSpacing: '-0.025em' }}>
          The five-layer trace, end to end
        </h1>
        <p style={{ fontSize: 13, color: C.muted, margin: 0, maxWidth: 720 }}>
          Every risk score is a transparent computation. Click any layer to see exactly what enters and what comes out.
        </p>
      </div>

      {/* 5-layer flow as buttons */}
      <div className="card" style={{ padding: 20, marginBottom: 20 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr) auto', gap: 0, alignItems: 'stretch' }}>
          {FRAMEWORK.map((l, i) => {
            const active = activeLayer === l.n;
            return (
              <React.Fragment key={l.n}>
                <button
                  onClick={() => setActiveLayer(l.n)}
                  style={{
                    background: active ? l.color + '12' : C.canvasHi,
                    border: `1px solid ${active ? l.color : C.border}`,
                    borderRadius: 10, padding: 14, cursor: 'pointer', fontFamily: 'inherit',
                    textAlign: 'left', transition: 'all 0.15s', position: 'relative', overflow: 'hidden',
                  }}
                >
                  {active && <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: l.color }} />}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <div style={{ width: 26, height: 26, borderRadius: 6, background: l.color, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700 }}>{l.n}</div>
                    <Mono size={11} color={active ? l.color : C.muted}>{l.count}</Mono>
                  </div>
                  <div style={{ fontSize: 12.5, fontWeight: 600, color: C.ink }}>{l.label}</div>
                  <div style={{ fontSize: 10, color: C.dim, marginTop: 1, fontStyle: 'italic' }}>{l.sub}</div>
                </button>
                {i < FRAMEWORK.length - 1 && (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px' }}>
                    <ChevronsRight size={16} color={C.faint} />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Layer detail */}
      <div className="card" style={{ padding: 22, marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 }}>
          <div>
            <Eyebrow color={layer.color}>LAYER {layer.n} · {layer.label.toUpperCase()}</Eyebrow>
            <h2 style={{ fontFamily: '"Bricolage Grotesque", serif', fontSize: 18, fontWeight: 600, margin: '6px 0 4px', color: C.ink, letterSpacing: '-0.02em' }}>
              {sampleData[activeLayer].title}
            </h2>
            <p style={{ fontSize: 12, color: C.muted, margin: 0 }}>Trace example: <strong style={{ color: C.ink }}>Arjun Singh</strong> · EMP10234 · current score 78</p>
          </div>
          <Pill color={layer.color} soft={layer.color + '15'}>{layer.count} {layer.count === 1 ? 'output' : 'metrics in this layer'}</Pill>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {sampleData[activeLayer].items.map((it, i) => (
            <div key={i} style={{
              background: C.canvasHi, padding: 12, borderRadius: 8,
              borderLeft: `2px solid ${layer.color}40`,
              animation: `fadeUp 0.4s ${i * 30}ms backwards`,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4 }}>
                <span style={{ fontSize: 12, color: C.ink, fontWeight: 500 }}>{it.k}</span>
                <Mono size={12} weight={600} color={layer.color}>{it.v}</Mono>
              </div>
              {it.formula && <div style={{ fontSize: 10, color: C.muted, fontFamily: 'JetBrains Mono' }}>= {it.formula}</div>}
              {it.src && <div style={{ fontSize: 10, color: C.dim }}>Source: {it.src}</div>}
            </div>
          ))}
        </div>
      </div>

      {/* Sankey-style flow diagram */}
      <div className="card" style={{ padding: 22 }}>
        <Eyebrow color={C.brand}>DATA FLOW · ARJUN'S 5-LAYER TRACE</Eyebrow>
        <h3 style={{ fontFamily: '"Bricolage Grotesque", serif', fontSize: 15, fontWeight: 600, margin: '6px 0 18px', color: C.ink, letterSpacing: '-0.02em' }}>
          How 32 raw metrics collapse into one number
        </h3>

        <svg viewBox="0 0 920 220" width="100%" style={{ display: 'block' }}>
          {/* Layer 1 nodes */}
          {[40, 70, 100, 130, 160, 190].map((y, i) => (
            <g key={`l1-${i}`}>
              <rect x="20" y={y - 10} width="100" height="20" rx="4" fill={C.L1} fillOpacity="0.15" stroke={C.L1} strokeOpacity="0.4" />
              <text x="70" y={y + 4} fontSize="9" fill={C.inkSoft} textAnchor="middle" fontFamily="JetBrains Mono">
                {['Login', 'Active', 'Idle', 'Tenure', 'Salary', 'Survey'][i]}
              </text>
            </g>
          ))}

          {/* Layer 2 nodes */}
          {[55, 100, 145, 190].map((y, i) => (
            <g key={`l2-${i}`}>
              <rect x="220" y={y - 10} width="100" height="20" rx="4" fill={C.L2} fillOpacity="0.15" stroke={C.L2} strokeOpacity="0.4" />
              <text x="270" y={y + 4} fontSize="9" fill={C.inkSoft} textAnchor="middle" fontFamily="JetBrains Mono">
                {['Activity Δ', 'Idle Ratio', 'Salary Δ', 'Promo Delay'][i]}
              </text>
            </g>
          ))}

          {/* Layer 3 nodes */}
          {[70, 110, 150].map((y, i) => (
            <g key={`l3-${i}`}>
              <rect x="420" y={y - 10} width="100" height="20" rx="4" fill={C.L3} fillOpacity="0.18" stroke={C.L3} strokeOpacity="0.5" />
              <text x="470" y={y + 4} fontSize="9" fill={C.inkSoft} textAnchor="middle" fontFamily="JetBrains Mono">
                {['Drop Flag', 'Idle Flag', 'Promo Flag'][i]}
              </text>
            </g>
          ))}

          {/* Layer 4 */}
          <rect x="620" y="100" width="100" height="20" rx="4" fill={C.L4} fillOpacity="0.18" stroke={C.L4} strokeOpacity="0.5" />
          <text x="670" y="114" fontSize="9" fill={C.inkSoft} textAnchor="middle" fontFamily="JetBrains Mono">Burnout · 82%</text>

          {/* Layer 5 */}
          <circle cx="850" cy="110" r="32" fill={C.rCrit} fillOpacity="0.15" stroke={C.rCrit} strokeWidth="2" />
          <text x="850" y="106" fontSize="20" fill={C.rCrit} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight="700">78</text>
          <text x="850" y="122" fontSize="8" fill={C.muted} textAnchor="middle" fontFamily="JetBrains Mono">/ 100</text>

          {/* Connections L1 → L2 */}
          {[
            [120, 40, 220, 55], [120, 70, 220, 55], [120, 100, 220, 100],
            [120, 130, 220, 145], [120, 160, 220, 145], [120, 190, 220, 190],
          ].map(([x1, y1, x2, y2], i) => (
            <path key={`c1-${i}`} d={`M ${x1} ${y1} C ${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}`}
              stroke={C.L1} strokeOpacity="0.3" strokeWidth="1.5" fill="none" />
          ))}

          {/* Connections L2 → L3 */}
          {[
            [320, 55, 420, 70], [320, 100, 420, 110], [320, 145, 420, 150], [320, 190, 420, 150],
          ].map(([x1, y1, x2, y2], i) => (
            <path key={`c2-${i}`} d={`M ${x1} ${y1} C ${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}`}
              stroke={C.L2} strokeOpacity="0.4" strokeWidth="1.5" fill="none" />
          ))}

          {/* Connections L3 → L4 */}
          {[[520, 70, 620, 110], [520, 110, 620, 110], [520, 150, 620, 110]].map(([x1, y1, x2, y2], i) => (
            <path key={`c3-${i}`} d={`M ${x1} ${y1} C ${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}`}
              stroke={C.L3} strokeOpacity="0.5" strokeWidth="2" fill="none" />
          ))}

          {/* L4 → L5 */}
          <path d="M 720 110 C 770 110, 800 110, 820 110" stroke={C.L4} strokeOpacity="0.6" strokeWidth="2.5" fill="none" />
          <text x="770" y="106" fontSize="9" fill={C.muted} textAnchor="middle" fontFamily="JetBrains Mono">+82% boost</text>

          {/* Layer labels */}
          {[70, 270, 470, 670, 850].map((x, i) => (
            <text key={`label-${i}`} x={x} y="215" fontSize="9" fill={C.muted} textAnchor="middle" fontFamily="JetBrains Mono" letterSpacing="0.06em">
              LAYER {i + 1}
            </text>
          ))}
        </svg>
      </div>
    </div>
  );
}

// ============================================================
// PAGE: PATTERNS — pattern detail with scatter chart
// ============================================================
function PatternsPage({ onOpenEmployee }) {
  const [active, setActive] = useState('burnout');
  const pattern = PATTERNS.find(p => p.id === active);
  const scatterData = SCATTER_BY_PATTERN[active] || [];

  return (
    <div>
      <div style={{ marginBottom: 22 }}>
        <Eyebrow color={C.L4}>LAYER 4 · RISK PATTERNS</Eyebrow>
        <h1 style={{ fontFamily: '"Bricolage Grotesque", serif', fontSize: 26, fontWeight: 600, margin: '8px 0 4px', color: C.ink, letterSpacing: '-0.025em' }}>
          Four archetypes covering 487 at-risk employees
        </h1>
        <p style={{ fontSize: 13, color: C.muted, margin: 0 }}>Click any pattern to drill into its members and recommended interventions.</p>
      </div>

      {/* Pattern selector */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 22 }}>
        {PATTERNS.map((p) => {
          const Icon = p.icon;
          const isActive = p.id === active;
          return (
            <button
              key={p.id}
              onClick={() => setActive(p.id)}
              style={{
                background: isActive ? p.soft : C.surface,
                border: `1px solid ${isActive ? p.color : C.border}`,
                borderRadius: 10, padding: 14, cursor: 'pointer', fontFamily: 'inherit',
                textAlign: 'left', position: 'relative', overflow: 'hidden',
                transition: 'all 0.15s',
              }}
            >
              {isActive && <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: p.color }} />}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <div style={{ width: 28, height: 28, borderRadius: 7, background: p.soft, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={14} color={p.color} />
                </div>
                <Mono size={20} weight={700} color={p.color}>{p.count}</Mono>
              </div>
              <div style={{ fontSize: 12.5, fontWeight: 600, color: C.ink, marginBottom: 2 }}>{p.label}</div>
              <div style={{ fontSize: 10, color: C.muted, lineHeight: 1.4 }}>{p.confidence}% confidence · {p.sevenDayDelta > 0 ? '+' : ''}{p.sevenDayDelta} this week</div>
            </button>
          );
        })}
      </div>

      {/* Scatter + Detail side by side */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 14, marginBottom: 22 }}>

        <div className="card" style={{ padding: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
            <div>
              <Eyebrow color={pattern.color}>2D FEATURE SPACE</Eyebrow>
              <h3 style={{ fontFamily: '"Bricolage Grotesque", serif', fontSize: 15, fontWeight: 600, margin: '6px 0 0', color: C.ink, letterSpacing: '-0.02em' }}>
                Employees clustered by {pattern.label.toLowerCase()} signals
              </h3>
            </div>
            <Pill color={pattern.color} soft={pattern.soft} dot>{scatterData.length} plotted</Pill>
          </div>
          <div style={{ height: 280, marginTop: 16, marginLeft: -8 }}>
            <ResponsiveContainer>
              <ScatterChart margin={{ top: 16, right: 16, left: 0, bottom: 24 }}>
                <CartesianGrid stroke={C.border} strokeDasharray="2 4" />
                <XAxis type="number" dataKey="x" name="Workload pressure" axisLine={false} tickLine={false} tick={{ fill: C.dim, fontSize: 10, fontFamily: 'JetBrains Mono' }} domain={[0, 100]} label={{ value: active === 'opportunity' ? 'Performance' : 'Workload pressure', position: 'bottom', fill: C.muted, fontSize: 10, offset: 8 }} />
                <YAxis type="number" dataKey="y" name="Activity drop" axisLine={false} tickLine={false} tick={{ fill: C.dim, fontSize: 10, fontFamily: 'JetBrains Mono' }} domain={[0, 100]} label={{ value: active === 'opportunity' ? 'Comp gap %' : 'Activity drop %', angle: -90, position: 'insideLeft', fill: C.muted, fontSize: 10 }} />
                <Tooltip cursor={{ strokeDasharray: '3 3', stroke: C.borderHi }} contentStyle={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 8, fontSize: 11 }} />
                <Scatter data={scatterData}>
                  {scatterData.map((d, i) => (
                    <Cell key={i} fill={pattern.color} fillOpacity={0.55 + (d.score / 200)} />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: C.muted, paddingTop: 12, borderTop: `1px solid ${C.border}`, marginTop: 8 }}>
            <span>Each dot = one employee</span>
            <span>Darker = higher risk score</span>
            <span>Cluster centroid: ({Math.round(scatterData.reduce((s, d) => s + d.x, 0) / scatterData.length)}, {Math.round(scatterData.reduce((s, d) => s + d.y, 0) / scatterData.length)})</span>
          </div>
        </div>

        <div className="card" style={{ padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <div style={{ width: 36, height: 36, borderRadius: 9, background: pattern.soft, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {React.createElement(pattern.icon, { size: 16, color: pattern.color })}
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: C.ink }}>{pattern.label}</div>
              <div style={{ fontSize: 11, color: C.muted }}>{pattern.desc}</div>
            </div>
          </div>

          <Eyebrow>SIGNATURE FLAGS</Eyebrow>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, margin: '8px 0 16px' }}>
            {pattern.flags.map((f) => (
              <span key={f} style={{
                fontSize: 10, padding: '3px 7px', borderRadius: 4,
                background: pattern.soft, color: pattern.color, fontWeight: 600,
                fontFamily: 'JetBrains Mono',
              }}>{f}</span>
            ))}
          </div>

          <Eyebrow>RECOMMENDED INTERVENTION</Eyebrow>
          <div style={{ marginTop: 8, padding: 12, background: pattern.soft, borderRadius: 8, fontSize: 12, color: C.ink, fontWeight: 500 }}>
            {pattern.topAction}
          </div>

          <div style={{ marginTop: 16, paddingTop: 14, borderTop: `1px solid ${C.border}` }}>
            <Eyebrow>HISTORICAL OUTCOMES</Eyebrow>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 8 }}>
              <div>
                <Mono size={20} weight={700} color={C.emerald}>74%</Mono>
                <div style={{ fontSize: 10, color: C.muted }}>Retention after intervention</div>
              </div>
              <div>
                <Mono size={20} weight={700} color={C.brand}>−24 pts</Mono>
                <div style={{ fontSize: 10, color: C.muted }}>Avg score reduction</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pattern members list */}
      <div className="card">
        <div style={{ padding: '16px 22px', borderBottom: `1px solid ${C.border}` }}>
          <Eyebrow>EMPLOYEES IN THIS PATTERN · CLICK TO DRILL DOWN</Eyebrow>
        </div>
        {PEOPLE_EXTRA.filter(p => p.pattern === pattern.label.replace(' Risk', '').replace('Disengagement', 'Disengagement').replace('Opportunity', 'Opportunity')).slice(0, 6).map((e, i) => {
          const meta = riskMeta(e.score);
          return (
            <div key={e.id} className="row-hover" onClick={() => onOpenEmployee(e)} style={{
              padding: '12px 22px', display: 'grid', gridTemplateColumns: '1fr 1fr 90px 80px 90px',
              gap: 14, alignItems: 'center', cursor: 'pointer',
              borderBottom: `1px solid ${C.border}`,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Avatar initials={e.initials} size={30} tone="auto" />
                <div>
                  <div style={{ fontSize: 12.5, fontWeight: 600, color: C.ink }}>{e.name}</div>
                  <div style={{ fontSize: 10, color: C.muted }}>{e.role} · {e.dept}</div>
                </div>
              </div>
              <div style={{ fontSize: 11, color: C.inkSoft }}>{e.topDriver}</div>
              <Mono size={11} color={C.ink}>{e.tenure}y</Mono>
              <Mono size={14} weight={600} color={meta.color}>{e.score}</Mono>
              <Pill color={meta.color} soft={meta.soft} dot>{meta.label}</Pill>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================
// PAGE: HIERARCHY — visual SVG tree + manager effectiveness
// ============================================================
function HierarchyPage() {
  const [view, setView] = useState('tree');

  return (
    <div>
      <div style={{ marginBottom: 22 }}>
        <Eyebrow color={C.brand}>ORG HIERARCHY · FULL DRILL-DOWN</Eyebrow>
        <h1 style={{ fontFamily: '"Bricolage Grotesque", serif', fontSize: 26, fontWeight: 600, margin: '8px 0 4px', color: C.ink, letterSpacing: '-0.025em' }}>
          The whole organization, ranked by risk
        </h1>
        <p style={{ fontSize: 13, color: C.muted, margin: 0 }}>Toggle between visual tree and manager-effectiveness heatmap.</p>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
        {['tree', 'heatmap'].map((v) => (
          <button
            key={v}
            onClick={() => setView(v)}
            style={{
              background: view === v ? C.brand : C.surface,
              color: view === v ? '#fff' : C.inkSoft,
              border: `1px solid ${view === v ? C.brand : C.border}`,
              borderRadius: 7, padding: '7px 14px', fontSize: 12, fontWeight: 600,
              cursor: 'pointer', fontFamily: 'inherit',
              display: 'inline-flex', alignItems: 'center', gap: 6,
            }}
          >
            {v === 'tree' ? <GitBranch size={11} /> : <LayoutGrid size={11} />}
            {v === 'tree' ? 'Visual tree' : 'Manager heatmap'}
          </button>
        ))}
      </div>

      {view === 'tree' && (
        <div className="card" style={{ padding: 22, overflowX: 'auto' }}>
          <svg viewBox="0 0 1200 540" width="100%" style={{ minWidth: 1100, display: 'block' }}>
            {/* Root */}
            <rect x="500" y="20" width="200" height="58" rx="10" fill={C.brand} />
            <text x="600" y="42" fontSize="13" fill="#fff" textAnchor="middle" fontFamily="Bricolage Grotesque" fontWeight="600">{ORG.name}</text>
            <text x="600" y="60" fontSize="10" fill="rgba(255,255,255,0.85)" textAnchor="middle" fontFamily="JetBrains Mono">Risk {ORG.risk} · {fmt(ORG.headcount)} ppl</text>

            {/* Lines from root to BUs */}
            {ORG.children.map((bu, i) => {
              const xs = [80, 240, 400, 600, 760, 920, 1080];
              const x = xs[i];
              return (
                <line key={`line-${i}`} x1="600" y1="78" x2={x + 80} y2="155"
                  stroke={C.borderHi} strokeWidth="1" />
              );
            })}

            {/* BU nodes */}
            {ORG.children.map((bu, i) => {
              const xs = [80, 240, 400, 600, 760, 920, 1080];
              const x = xs[i];
              const meta = riskMeta(bu.risk);
              return (
                <g key={bu.name}>
                  <rect x={x} y="155" width="160" height="76" rx="8"
                    fill={C.surface} stroke={meta.color} strokeWidth="1.5" />
                  <rect x={x} y="155" width="160" height="3" fill={meta.color} />
                  <text x={x + 80} y="178" fontSize="12" fill={C.ink} textAnchor="middle" fontFamily="Plus Jakarta Sans" fontWeight="600">{bu.name}</text>
                  <text x={x + 80} y="194" fontSize="9" fill={C.muted} textAnchor="middle" fontFamily="Plus Jakarta Sans">{bu.head}</text>
                  <text x={x + 80} y="213" fontSize="18" fill={meta.color} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight="700">{bu.risk}</text>
                  <text x={x + 80} y="225" fontSize="8" fill={C.dim} textAnchor="middle" fontFamily="JetBrains Mono">{bu.atRisk} at risk · {fmt(bu.headcount)}</text>
                </g>
              );
            })}

            {/* Show children for first 3 BUs */}
            {ORG.children.slice(0, 3).map((bu, i) => {
              const xs = [80, 240, 400];
              const baseX = xs[i];
              return bu.children.map((grp, j) => {
                const gMeta = riskMeta(grp.risk);
                const gx = baseX + (j - bu.children.length / 2 + 0.5) * 70 + 80 - 40;
                const gy = 320 + (j % 2) * 90;
                return (
                  <g key={`${bu.name}-${grp.name}`}>
                    <line x1={baseX + 80} y1="231" x2={gx + 40} y2={gy} stroke={C.border} strokeWidth="1" />
                    <rect x={gx} y={gy} width="80" height="50" rx="6"
                      fill={gMeta.color} fillOpacity="0.08" stroke={gMeta.color} strokeOpacity="0.5" strokeWidth="1" />
                    <text x={gx + 40} y={gy + 18} fontSize="9" fill={C.ink} textAnchor="middle" fontWeight="600" fontFamily="Plus Jakarta Sans">
                      {grp.name.length > 12 ? grp.name.slice(0, 11) + '…' : grp.name}
                    </text>
                    <text x={gx + 40} y={gy + 36} fontSize="13" fill={gMeta.color} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight="700">{grp.risk}</text>
                  </g>
                );
              });
            })}

            {/* Legend */}
            <g transform="translate(20, 480)">
              <text fontSize="9" fill={C.muted} fontFamily="JetBrains Mono" letterSpacing="0.06em">RISK LEVEL:</text>
              <rect x="80" y="-9" width="14" height="14" rx="3" fill={C.rLow} />
              <text x="100" y="2" fontSize="10" fill={C.inkSoft}>0–39 Low</text>
              <rect x="170" y="-9" width="14" height="14" rx="3" fill={C.rMed} />
              <text x="190" y="2" fontSize="10" fill={C.inkSoft}>40–59 Medium</text>
              <rect x="280" y="-9" width="14" height="14" rx="3" fill={C.rHigh} />
              <text x="300" y="2" fontSize="10" fill={C.inkSoft}>60–69 High</text>
              <rect x="380" y="-9" width="14" height="14" rx="3" fill={C.rCrit} />
              <text x="400" y="2" fontSize="10" fill={C.inkSoft}>70+ Critical</text>
            </g>
          </svg>
        </div>
      )}

      {view === 'heatmap' && (
        <div className="card" style={{ padding: 22 }}>
          <Eyebrow color={C.brand}>MANAGER EFFECTIVENESS HEATMAP</Eyebrow>
          <h3 style={{ fontFamily: '"Bricolage Grotesque", serif', fontSize: 15, fontWeight: 600, margin: '6px 0 16px', color: C.ink }}>
            Each row is a manager. Each column is a risk dimension.
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: '180px repeat(6, 1fr) 70px', gap: 6, marginBottom: 8 }}>
            <div />
            {['Burnout', 'Disengage', 'Opportunity', 'Comp gap', 'Mgr signal', 'Activity'].map(c => (
              <div key={c} style={{ fontSize: 9.5, color: C.muted, textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600, textAlign: 'center', paddingBottom: 6 }}>{c}</div>
            ))}
            <div style={{ fontSize: 9.5, color: C.muted, textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600, textAlign: 'right' }}>OVERALL</div>
          </div>

          {[
            { name: 'Anita Rao · Auth', cells: [82, 41, 22, 38, 65, 71], score: 67 },
            { name: 'Roberto Silva · Ent Sales', cells: [54, 38, 88, 78, 31, 28], score: 62 },
            { name: 'Marcus Liu · Storage', cells: [62, 71, 41, 52, 71, 51], score: 58 },
            { name: 'Carmen Diaz · Mid-Market', cells: [38, 51, 68, 64, 28, 35], score: 51 },
            { name: 'Olivia Brennan · ML', cells: [44, 51, 38, 41, 62, 41], score: 47 },
            { name: 'David Park · VP Eng', cells: [41, 35, 47, 38, 28, 31], score: 38 },
            { name: 'Sara Chen · Product', cells: [32, 28, 38, 31, 22, 26], score: 31 },
            { name: 'Kenji Watanabe · CS', cells: [21, 18, 24, 28, 19, 16], score: 22 },
          ].map((row, i) => {
            const rMeta = riskMeta(row.score);
            return (
              <div key={row.name} style={{
                display: 'grid', gridTemplateColumns: '180px repeat(6, 1fr) 70px',
                gap: 6, marginBottom: 4, alignItems: 'center',
                animation: `fadeUp 0.4s ${i * 30}ms backwards`,
              }}>
                <div style={{ fontSize: 11, color: C.ink, fontWeight: 500, paddingRight: 8 }}>{row.name}</div>
                {row.cells.map((v, j) => {
                  const m = riskMeta(v);
                  return (
                    <div key={j} title={`${v}/100`} style={{
                      aspectRatio: '2/1', background: m.color,
                      opacity: 0.18 + (v / 100) * 0.7,
                      borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 10.5, color: v > 55 ? '#fff' : C.ink, fontWeight: 600,
                      fontFamily: 'JetBrains Mono',
                    }}>{v}</div>
                  );
                })}
                <Mono size={13} weight={700} color={rMeta.color} >{row.score}</Mono>
              </div>
            );
          })}

          <div style={{ marginTop: 16, paddingTop: 12, borderTop: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', gap: 8, fontSize: 10, color: C.muted }}>
            <span>Lower</span>
            <div style={{ flex: 1, height: 4, borderRadius: 2, background: `linear-gradient(to right, ${C.rLow}, ${C.rMed}, ${C.rHigh}, ${C.rCrit})` }} />
            <span>Higher concentration of this risk</span>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================
// PAGE: PEOPLE — searchable list with filters
// ============================================================
function PeoplePage({ onOpenEmployee }) {
  const [search, setSearch] = useState('');
  const [filterPattern, setFilterPattern] = useState('All');
  const [filterRisk, setFilterRisk] = useState('All');

  const filtered = useMemo(() => {
    let list = PEOPLE_EXTRA.slice();
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(e => e.name.toLowerCase().includes(q) || e.dept.toLowerCase().includes(q));
    }
    if (filterPattern !== 'All') list = list.filter(e => e.pattern === filterPattern);
    if (filterRisk !== 'All') list = list.filter(e => riskMeta(e.score).label === filterRisk);
    return list.sort((a, b) => b.score - a.score);
  }, [search, filterPattern, filterRisk]);

  return (
    <div>
      <div style={{ marginBottom: 22, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <Eyebrow color={C.brand}>PEOPLE</Eyebrow>
          <h1 style={{ fontFamily: '"Bricolage Grotesque", serif', fontSize: 26, fontWeight: 600, margin: '8px 0 4px', color: C.ink, letterSpacing: '-0.025em' }}>
            128 employees flagged for review
          </h1>
          <p style={{ fontSize: 13, color: C.muted, margin: 0 }}>Click any row to open the full risk drill-down.</p>
        </div>
        <button className="btn-primary"><Download size={11} /> Export list</button>
      </div>

      <div className="card" style={{ padding: '14px 18px', marginBottom: 14, display: 'flex', gap: 10, alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <Search size={12} style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: C.dim }} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or department…" style={{
            width: '100%', padding: '8px 12px 8px 32px', background: C.canvasHi,
            border: `1px solid ${C.border}`, borderRadius: 7, fontSize: 12, fontFamily: 'inherit', outline: 'none',
          }} />
        </div>
        <select value={filterPattern} onChange={(e) => setFilterPattern(e.target.value)} className="bare-select">
          <option>All</option><option>Burnout</option><option>Disengagement</option><option>Opportunity</option><option>Instability</option>
        </select>
        <select value={filterRisk} onChange={(e) => setFilterRisk(e.target.value)} className="bare-select">
          <option>All</option><option>High</option><option>Medium</option><option>Low</option>
        </select>
      </div>

      <div className="card" style={{ overflow: 'hidden' }}>
        <div style={{
          display: 'grid', padding: '12px 18px',
          gridTemplateColumns: '180px 130px 110px 60px 70px 70px 110px 90px',
          gap: 14, background: C.canvasHi, borderBottom: `1px solid ${C.border}`,
        }}>
          <Th>Employee</Th><Th>Manager</Th><Th>Department</Th>
          <Th align="right">Tenure</Th><Th align="right">Engage</Th>
          <Th align="right">Score</Th><Th>Pattern</Th><Th>Status</Th>
        </div>
        {filtered.map((e, i) => {
          const meta = riskMeta(e.score);
          return (
            <div key={e.id} className="row-hover" onClick={() => onOpenEmployee(e)} style={{
              display: 'grid', padding: '12px 18px',
              gridTemplateColumns: '180px 130px 110px 60px 70px 70px 110px 90px',
              gap: 14, alignItems: 'center', cursor: 'pointer',
              borderBottom: i === filtered.length - 1 ? 'none' : `1px solid ${C.border}`,
              animation: `fadeUp 0.35s ${i * 25}ms backwards`,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <Avatar initials={e.initials} size={28} tone="auto" />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: C.ink, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{e.name}</div>
                  <Mono size={9} color={C.dim}>{e.id}</Mono>
                </div>
              </div>
              <div style={{ fontSize: 11, color: C.inkSoft }}>{e.manager}</div>
              <div style={{ fontSize: 11, color: C.inkSoft, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{e.dept}</div>
              <div style={{ textAlign: 'right' }}><Mono size={11} color={C.ink}>{e.tenure}y</Mono></div>
              <div style={{ textAlign: 'right' }}><Mono size={11} color={e.engagement < 50 ? C.rose : C.ink}>{e.engagement}</Mono></div>
              <div style={{ textAlign: 'right' }}><Mono size={14} weight={700} color={meta.color}>{e.score}</Mono></div>
              <div><Pill color={C.L4} soft="#F4ECFF">{e.pattern}</Pill></div>
              <div style={{ fontSize: 10, color: C.inkSoft }}>● {e.status}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================
// PAGE: INTERVENTIONS — kanban board
// ============================================================
function InterventionsPage() {
  const columns = [
    { id: 'backlog', label: 'Backlog', color: C.dim, items: INTERVENTIONS.backlog },
    { id: 'inProgress', label: 'In progress', color: C.brand, items: INTERVENTIONS.inProgress },
    { id: 'review', label: 'Review', color: C.amber, items: INTERVENTIONS.review },
    { id: 'done', label: 'Completed', color: C.emerald, items: INTERVENTIONS.done },
  ];

  const total = columns.reduce((s, c) => s + c.items.length, 0);
  const inFlight = INTERVENTIONS.backlog.length + INTERVENTIONS.inProgress.length + INTERVENTIONS.review.length;
  const totalImpact = columns.flatMap(c => c.items).reduce((s, x) => s + (x.impact || 0), 0);

  return (
    <div>
      <div style={{ marginBottom: 22, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <Eyebrow color={C.brand}>INTERVENTIONS</Eyebrow>
          <h1 style={{ fontFamily: '"Bricolage Grotesque", serif', fontSize: 26, fontWeight: 600, margin: '8px 0 4px', color: C.ink, letterSpacing: '-0.025em' }}>
            What's actively being done about retention
          </h1>
          <p style={{ fontSize: 13, color: C.muted, margin: 0 }}>Live kanban of every approved retention intervention.</p>
        </div>
        <button className="btn-primary"><Sparkles size={11} /> New intervention</button>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 18 }}>
        {[
          { label: 'Active interventions', value: inFlight, sub: '↑ 4 vs last week', color: C.brand, icon: Compass },
          { label: 'Risk pts in flight', value: Math.abs(totalImpact), sub: 'Predicted reduction', color: C.emerald, icon: TrendingDown },
          { label: 'Avg time to close', value: '18d', sub: 'Down from 24d', color: C.amber, icon: Clock },
          { label: 'Success rate', value: '74%', sub: 'Of completed', color: C.teal, icon: Target },
        ].map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="card" style={{ padding: 14, animation: `fadeUp 0.4s ${i * 50}ms backwards` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                <div style={{ width: 24, height: 24, borderRadius: 6, background: s.color + '15', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={12} color={s.color} />
                </div>
              </div>
              <Mono size={22} weight={700} color={C.ink}>{s.value}</Mono>
              <div style={{ fontSize: 11, color: C.ink, fontWeight: 500, marginTop: 3 }}>{s.label}</div>
              <div style={{ fontSize: 10, color: C.muted, marginTop: 1 }}>{s.sub}</div>
            </div>
          );
        })}
      </div>

      {/* Kanban */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
        {columns.map((col, ci) => (
          <div key={col.id} style={{
            background: C.canvasHi, borderRadius: 10, padding: 12,
            display: 'flex', flexDirection: 'column', gap: 8, minHeight: 400,
            animation: `fadeUp 0.4s ${ci * 50}ms backwards`,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 6px 8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <span style={{ width: 8, height: 8, borderRadius: 2, background: col.color }} />
                <span style={{ fontSize: 12, fontWeight: 600, color: C.ink }}>{col.label}</span>
              </div>
              <Mono size={11} color={C.muted}>{col.items.length}</Mono>
            </div>

            {col.items.map((item, i) => (
              <div key={item.id} className="card row-hover" style={{
                padding: 12, cursor: 'pointer',
                animation: `fadeUp 0.3s ${ci * 50 + i * 30}ms backwards`,
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 5 }}>
                  <Mono size={9} color={C.brand} weight={600}>{item.id}</Mono>
                  <Mono size={9} color={C.dim}>{item.daysOpen}d</Mono>
                </div>
                <div style={{ fontSize: 12, fontWeight: 600, color: C.ink, marginBottom: 4, lineHeight: 1.35 }}>{item.title}</div>
                <div style={{ fontSize: 10, color: C.muted, marginBottom: 9 }}>{item.subject} · {item.owner}</div>

                {item.progress !== undefined && col.id !== 'done' && (
                  <div style={{ marginBottom: 9 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                      <span style={{ fontSize: 9, color: C.muted }}>Progress</span>
                      <Mono size={9} color={col.color} weight={600}>{item.progress}%</Mono>
                    </div>
                    <div style={{ height: 4, background: C.surface, borderRadius: 2, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${item.progress}%`, background: col.color, borderRadius: 2 }} />
                    </div>
                  </div>
                )}

                {item.result && (
                  <div style={{
                    background: C.emeraldSoft, color: C.emerald, padding: '4px 8px',
                    borderRadius: 4, fontSize: 9.5, fontWeight: 600, marginBottom: 8,
                    display: 'inline-flex', alignItems: 'center', gap: 4,
                  }}>
                    <CheckCircle2 size={9} /> {item.result}
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Pill size="xs" color={col.id === 'done' ? C.emerald : C.brand} soft={col.id === 'done' ? C.emeraldSoft : C.brandSoft}>
                    {item.impact} pts
                  </Pill>
                  <ChevronRight size={11} color={C.dim} />
                </div>
              </div>
            ))}

            {col.items.length === 0 && (
              <div style={{ textAlign: 'center', padding: 20, color: C.dim, fontSize: 11 }}>No items</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// PAGE: REPORTS
// ============================================================
function ReportsPage() {
  return (
    <div>
      <div style={{ marginBottom: 22, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <Eyebrow color={C.brand}>REPORTS</Eyebrow>
          <h1 style={{ fontFamily: '"Bricolage Grotesque", serif', fontSize: 26, fontWeight: 600, margin: '8px 0 4px', color: C.ink, letterSpacing: '-0.025em' }}>
            Scheduled & one-off reports
          </h1>
          <p style={{ fontSize: 13, color: C.muted, margin: 0 }}>Configure recipients and cadence for automated retention briefings.</p>
        </div>
        <button className="btn-primary"><FileBarChart size={11} /> New report</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {REPORTS.map((r, i) => (
          <div key={r.name} className="card row-hover" style={{ padding: 16, cursor: 'pointer', animation: `fadeUp 0.4s ${i * 40}ms backwards` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: C.ink, marginBottom: 3 }}>{r.name}</div>
                <div style={{ fontSize: 11, color: C.muted }}>{r.schedule}</div>
              </div>
              <Pill color={r.kind === 'Recurring' ? C.brand : C.amber} soft={r.kind === 'Recurring' ? C.brandSoft : C.amberSoft} dot>
                {r.kind}
              </Pill>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 10, borderTop: `1px solid ${C.border}`, fontSize: 10, color: C.muted }}>
              <span>Last sent <strong style={{ color: C.ink }}>{r.last}</strong></span>
              <span>{r.recipients} recipients</span>
              <span style={{ color: C.brand, fontWeight: 600 }}>Configure ↗</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// PAGE: OVERVIEW (wraps existing components)
// ============================================================
function OverviewPage({ persona, onOpenEmployee, onOpenAction }) {
  return (
    <>
      <Hero persona={persona} />
      <FrameworkBanner />
      <KpiStrip />
      <TrendRow />
      <RiskPatternsSection />
      <AIInsight />
      <HierarchyCascade />
      <HotspotsSection />
      <ThreeTablesWired onOpenEmployee={onOpenEmployee} />
      <ExecActionsWired persona={persona} onOpenAction={onOpenAction} />
    </>
  );
}

// Wired versions of the tables and actions that use callbacks
function ThreeTablesWired({ onOpenEmployee }) {
  const [tab, setTab] = useState('individual');
  return (
    <section className="card" style={{ marginBottom: 22, overflow: 'hidden' }}>
      <div style={{ padding: '18px 22px 0', borderBottom: `1px solid ${C.border}` }}>
        <Eyebrow color={C.brand}>DRILL-DOWN TABLES</Eyebrow>
        <h2 style={{ fontFamily: '"Bricolage Grotesque", serif', fontSize: 17, fontWeight: 600, margin: '6px 0 14px', color: C.ink, letterSpacing: '-0.02em' }}>
          Risk at every level of the organization
        </h2>
        <div style={{ display: 'flex', gap: 4 }}>
          {[
            { id: 'individual', label: 'Individual employees', count: '128 flagged' },
            { id: 'team', label: 'Teams', count: '47 teams' },
            { id: 'bu', label: 'Business units', count: '7 BUs' },
          ].map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              padding: '10px 14px', background: 'transparent', border: 'none',
              fontSize: 12, fontWeight: tab === t.id ? 600 : 500,
              color: tab === t.id ? C.brand : C.muted,
              borderBottom: `2px solid ${tab === t.id ? C.brand : 'transparent'}`,
              cursor: 'pointer', fontFamily: 'inherit', marginBottom: -1,
              display: 'flex', alignItems: 'center', gap: 7,
            }}>
              {t.label}
              <span style={{
                fontSize: 9, padding: '1px 6px', borderRadius: 10,
                background: tab === t.id ? C.brandSoft : C.canvasHi,
                color: tab === t.id ? C.brand : C.muted,
                fontFamily: 'JetBrains Mono', fontWeight: 600,
              }}>{t.count}</span>
            </button>
          ))}
        </div>
      </div>
      <div style={{ overflow: 'auto' }}>
        {tab === 'individual' && <IndividualTableWired onOpen={onOpenEmployee} />}
        {tab === 'team' && <TeamTable />}
        {tab === 'bu' && <BUTable />}
      </div>
    </section>
  );
}

function IndividualTableWired({ onOpen }) {
  return (
    <div style={{ minWidth: 1280 }}>
      <div style={{
        display: 'grid', padding: '12px 22px',
        gridTemplateColumns: '180px 130px 110px 80px 80px 80px 80px 70px 110px 100px 90px',
        gap: 16, background: C.canvasHi, borderBottom: `1px solid ${C.border}`,
      }}>
        <Th>Employee</Th><Th>Manager</Th><Th>Department</Th>
        <Th align="right">Tenure</Th><Th align="right">Last promo</Th>
        <Th align="right">Salary Δ</Th><Th align="right">Engagement</Th>
        <Th align="right">Score</Th><Th>Pattern</Th><Th>Top driver</Th><Th>Status</Th>
      </div>
      {INDIVIDUALS.map((e, i) => {
        const meta = riskMeta(e.score);
        return (
          <div key={e.id} className="row-hover" onClick={() => onOpen(e)} style={{
            display: 'grid', padding: '14px 22px',
            gridTemplateColumns: '180px 130px 110px 80px 80px 80px 80px 70px 110px 100px 90px',
            gap: 16, alignItems: 'center', cursor: 'pointer',
            borderBottom: i === INDIVIDUALS.length - 1 ? 'none' : `1px solid ${C.border}`,
            animation: `fadeUp 0.4s ${i * 40}ms backwards`,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Avatar initials={e.initials} size={30} tone="auto" />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 12.5, fontWeight: 600, color: C.ink, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{e.name}</div>
                <div style={{ fontSize: 10, color: C.muted, fontFamily: 'JetBrains Mono' }}>{e.id}</div>
              </div>
            </div>
            <div style={{ fontSize: 11, color: C.inkSoft }}>{e.manager}</div>
            <div style={{ fontSize: 11, color: C.inkSoft, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{e.dept}</div>
            <div style={{ textAlign: 'right' }}><Mono size={11} color={C.ink}>{e.tenure}y</Mono></div>
            <div style={{ textAlign: 'right' }}><Mono size={11} color={e.lastPromo > 24 ? C.rose : C.ink}>{e.lastPromo === 0 ? 'Never' : `${e.lastPromo}mo`}</Mono></div>
            <div style={{ textAlign: 'right' }}><Mono size={11} color={e.salaryVsMarket < -10 ? C.rose : C.ink}>{e.salaryVsMarket > 0 ? '+' : ''}{e.salaryVsMarket}%</Mono></div>
            <div style={{ textAlign: 'right' }}><Mono size={11} color={e.engagement < 50 ? C.rose : e.engagement < 65 ? C.amber : C.ink}>{e.engagement}</Mono></div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                <Mono size={14} weight={600} color={meta.color}>{e.score}</Mono>
                <Pill size="xs" color={meta.color} soft={meta.soft}>{meta.label}</Pill>
              </div>
            </div>
            <div><Pill color={C.L4} soft="#F4ECFF">{e.pattern}</Pill></div>
            <div style={{ fontSize: 10.5, color: C.inkSoft }}>{e.topDriver}</div>
            <div style={{ fontSize: 10, color: C.inkSoft }}>
              <span style={{ color: e.status.includes('review') ? C.amber : e.status.includes('Comp') ? C.emerald : C.muted, marginRight: 4 }}>●</span>
              {e.status}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ExecActionsWired({ persona, onOpenAction }) {
  return (
    <section style={{ marginBottom: 22 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 14 }}>
        <div>
          <Eyebrow color={C.emerald}>YOUR PRIORITIES THIS WEEK</Eyebrow>
          <h2 style={{ fontFamily: '"Bricolage Grotesque", serif', fontSize: 18, fontWeight: 600, margin: '6px 0 0', color: C.ink, letterSpacing: '-0.02em' }}>
            4 actions to lower workforce risk by <span style={{ color: C.emerald }}>−59 points</span>
          </h2>
        </div>
        <div style={{ fontSize: 11, color: C.muted, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <Sparkles size={11} color={C.brand} /> Tailored for {persona.label}
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {EXEC_ACTIONS.map((a, i) => {
          const Icon = a.icon;
          return (
            <div key={i} className="card" style={{ padding: 18, animation: `fadeUp 0.5s ${i * 70}ms backwards`, position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: 3, background: a.color }} />
              <div style={{ display: 'flex', gap: 14 }}>
                <div style={{ width: 38, height: 38, borderRadius: 9, background: a.color + '15', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={17} color={a.color} strokeWidth={2} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <Pill color={a.color} soft={a.color + '15'}>{a.priority} · PRIORITY</Pill>
                    <span style={{ fontSize: 10, color: C.dim }}>· Owner: {a.owner}</span>
                  </div>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: C.ink, lineHeight: 1.4, marginBottom: 6 }}>{a.headline}</div>
                  <p style={{ fontSize: 11.5, color: C.inkSoft, margin: 0, lineHeight: 1.55 }}>{a.detail}</p>
                  <div style={{ display: 'flex', gap: 10, marginTop: 14, alignItems: 'center', flexWrap: 'wrap' }}>
                    <div style={{ background: C.emeraldSoft, color: C.emerald, padding: '4px 8px', borderRadius: 5, fontSize: 10, fontWeight: 600, fontFamily: 'JetBrains Mono', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <TrendingDown size={10} /> {a.impact}
                    </div>
                    <div style={{ flex: 1 }} />
                    <button className="btn-ghost" style={{ fontSize: 11 }}>Defer</button>
                    <button className="btn-primary" style={{ fontSize: 11 }} onClick={() => onOpenAction(a)}>
                      Approve & start <ArrowRight size={11} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
