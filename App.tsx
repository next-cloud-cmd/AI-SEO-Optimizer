
import React, { useState, useEffect, useRef } from 'react';
import { 
  BarChart3, 
  Settings, 
  Zap, 
  Globe, 
  ChevronDown, 
  CheckCircle2, 
  AlertCircle,
  Cpu,
  Menu,
  X,
  Loader2,
  FileDown,
  Layout,
  Activity,
  Layers,
  CircleDashed,
  Info,
  Youtube,
  Instagram,
  Video,
  Linkedin,
  Twitter,
  Facebook,
  MoreHorizontal,
  Flame,
  Rocket,
  Sparkles,
  Clapperboard,
  Music,
  Eye,
  Upload,
  Lock,
  Unlock,
  Download,
  FileCheck,
  ShieldCheck,
  Trophy,
  Languages,
  ChevronUp,
  Rss,
  Radio,
  Palette,
  Code,
  Image as ImageIcon,
  ExternalLink,
  Target,
  PlayCircle,
  Clock,
  Mic2,
  Tv,
  Type as TypeIcon,
  Trash2,
  Sparkle,
  Scissors,
  Users,
  Lightbulb,
  MessageSquare,
  TrendingUp,
  Volume2,
  Camera
} from 'lucide-react';
import { AnalysisReport, FeedbackData, EntityType, AnalysisMetric, PacingMarker } from './types';
import { analyzeEntity, processFeedbackAndLearn, fetchPlatformTrends, PlatformTrend } from './services/geminiService';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, ReferenceLine, CartesianGrid, AreaChart, Area } from 'recharts';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

// ============================================================
// AD CONFIGURATION - DO NOT REMOVE
// ============================================================
const MY_AD_DIRECT_LINK = "https://otieu.com/4/10534100";
const AD_LINK_1_START_ANALYSIS = MY_AD_DIRECT_LINK; 
const AD_LINK_2_UNLOCK_RESULTS = MY_AD_DIRECT_LINK; 
const AD_LINK_3_PDF_DOWNLOAD   = MY_AD_DIRECT_LINK; 
// ============================================================

type Language = 'en' | 'ar';

const translations = {
  en: {
    brand: "AI Optimus Pro",
    tagline: "Launch Readiness Protocol",
    features: "Capabilities",
    terminal: "Launch Terminal",
    enterprise: "Enterprise Access",
    multiLang: "Multi-Language",
    heroTitle: "Premium Website Launch & Growth Engine",
    heroDesc: "Validate your digital assets with high-fidelity neural auditing. Specialized in pre-launch optimization for websites and high-impact social media assets.",
    auditBadge: "Enterprise Ready for Launch",
    uploadMedia: "Upload Asset for Algorithmic Validation",
    uploadDesc: "Technical frame & code analysis active",
    urlPlaceholder: "https://yourwebsite.com",
    profilePlaceholder: "@username or profile link",
    videoSeoPlaceholder: "Paste video link or draft transcript...",
    goalPlaceholder: "Describe your launch or growth objectives...",
    auditBtn: "Start Audit",
    security: "Encrypted Analysis",
    universalLang: "Global Support",
    validAlgo: "Lighthouse+ Validation",
    resultsTitle: "Readiness Intelligence",
    resultsSubtitle: "Final Strategy Report • Production Ready",
    downloadBtn: "Export Technical PDF",
    customizeBtn: "Visual Designer",
    performanceIndex: "Readiness Score",
    strategicModel: "Audit Model",
    quantitative: "Technical-First",
    dynamicViral: "Conversion-Centric",
    powerScore: "Ready %",
    growthVelocity: "Core Readiness Metrics",
    summaryTitle: "Launch Executive Summary",
    roadmapTitle: "Optimization Roadmap",
    viralFrameworks: "Growth Hooks",
    accessReport: "Finalize & Launch Report",
    strategyCompiled: "Audit Complete",
    strategyDesc: "Your launch-ready audit has been finalized. We've verified all technical bottlenecks and conversion leaks.",
    advantageTitle: "The Launch Advantage",
    advantageSubtitle: "Don't just publish. Launch with certainty.",
    footerText: "Professional Grade Intelligence • Optimized for Global Startups",
    algoPulse: "Market Pulse",
    liveUpdates: "Real-time Trends",
    designerTitle: "Report Stylist",
    cssPlaceholder: "/* Custom Report Branding */\n.report-container {\n  border-radius: 40px;\n}",
    applyStyles: "Save Styles",
    resetStyles: "Default",
    cssHint: "Selectors: .report-container, .section-title, .score-value",
    hookLab: "High-Impact Hook Lab",
    hookVisual: "Visual Hooks",
    hookAudio: "Audio Cues",
    hookPacing: "Pacing Dynamics",
    hookType: "Hook Strategy",
    transcriptEditor: "Transcript Refinement",
    transcriptDesc: "Correct AI-detected text here for 100% audit accuracy.",
    transcriptPlaceholder: "Paste or type transcript draft here...",
    pacingTimeline: "Pacing Intensity Timeline",
    pacingMarker: "Pacing Marker",
    pacingIssue: "Detection",
    pacingFix: "Adjustment",
    engagementArch: "Engagement Architecture",
    engagementPattern: "Psychological Pattern",
    engagementExplanation: "AI Insights",
    engagementAdvice: "Leverage Strategy",
    pacingChartTitle: "Neural Pacing Map",
    pacingChartDesc: "Visualizing the rhythm of your content",
    trendingSynergy: "Trending Synergy Lab",
    trendingAudio: "Viral Audio Cues",
    trendingVisual: "Aesthetic Themes",
    nicheLabel: "Detected Niche"
  },
  ar: {
    brand: "إيه آي أوبتيموس برو",
    tagline: "بروتوكول جاهزية الإطلاق",
    features: "القدرات",
    terminal: "محطة الإطلاق",
    enterprise: "دخول المؤسسات",
    multiLang: "متعدد اللغات",
    heroTitle: "محرك إطلاق ونمو المواقع المتميز",
    heroDesc: "تحقق من أصولك الرقمية باستخدام التدقيق العصبي عالي الدقة. متخصصون في تحسين ما قبل الإطلاق للمواقع وأصول التواصل الاجتماعي عالية التأثير.",
    auditBadge: "جاهز للإطلاق للمؤسسات",
    uploadMedia: "تحميل الأصول للتحقق الخوارزمي",
    uploadDesc: "تحليل الكود والإطارات الفني نشط",
    urlPlaceholder: "https://yourwebsite.com",
    profilePlaceholder: "اسم المستخدم أو الرابط",
    videoSeoPlaceholder: "الصق رابط الفيديو أو مسودة النص...",
    goalPlaceholder: "صف أهداف الإطلاق أو النمو الخاصة بك...",
    auditBtn: "بدء التدقيق",
    security: "تحليل مشفر",
    universalLang: "دعم عالمي",
    validAlgo: "تحقق Lighthouse+",
    resultsTitle: "ذكاء الجاهزية",
    resultsSubtitle: "تقرير الاستراتيجية النهائي • جاهز للإنتاج",
    downloadBtn: "تصدير PDF فني",
    customizeBtn: "المصمم البصري",
    performanceIndex: "درجة الجاهزية",
    strategicModel: "نموذج التدقيق",
    quantitative: "تقني أولاً",
    dynamicViral: "محور التحويل",
    powerScore: "نسبة الجاهزية",
    growthVelocity: "مقاييس الجاهزية الأساسية",
    summaryTitle: "ملخص تنفيذي للإطلاق",
    roadmapTitle: "خارطة طريق التحسين",
    viralFrameworks: "محفزات النمو",
    accessReport: "إنهاء وإطلاق التقرير",
    strategyCompiled: "اكتمل التدقيق",
    strategyDesc: "تم الانتهاء من تدقيق جاهزية الإطلاق الخاص بك. لقد تحققنا من جميع الاختناقات الفنية وتسريبات التحويل.",
    advantageTitle: "ميزة الإطلاق",
    advantageSubtitle: "لا تكتفِ بالنشر فقط. انطلق بيقين.",
    footerText: "ذكاء على مستوى احترافي • محسن للشركات الناشئة العالمية",
    algoPulse: "نبض السوق",
    liveUpdates: "اتجاهات فورية",
    designerTitle: "منسق التقارير",
    cssPlaceholder: "/* هوية التقرير المخصصة */\n.report-container {\n  border-radius: 40px;\n}",
    applyStyles: "حفظ الأنماط",
    resetStyles: "افتراضي",
    cssHint: "المحددات: .report-container, .section-title, .score-value",
    hookLab: "مختبر الجذب عالي التأثير",
    hookVisual: "عوامل الجذب البصري",
    hookAudio: "الإشارات الصوتية",
    hookPacing: "ديناميكيات الإيقاع",
    hookType: "استراتيجية الجذب",
    transcriptEditor: "تحسين النص",
    transcriptDesc: "قم بتصحيح النص المكتشف هنا لضمان دقة التدقيق بنسبة 100%.",
    transcriptPlaceholder: "الصق أو اكتب مسودة النص هنا...",
    pacingTimeline: "الجدول الزمني لكثافة الإيقاع",
    pacingMarker: "علامة الإيقاع",
    pacingIssue: "الاكتشاف",
    pacingFix: "التعديل",
    engagementArch: "بنية التفاعل",
    engagementPattern: "النمط النفسي",
    engagementExplanation: "رؤى الذكاء الاصطناعي",
    engagementAdvice: "استراتيجية الاستغلال",
    pacingChartTitle: "خريطة الإيقاع العصبي",
    pacingChartDesc: "تصوير إيقاع المحتوى الخاص بك",
    trendingSynergy: "مختبر التآزر الرائج",
    trendingAudio: "إشارات صوتية فيروسية",
    trendingVisual: "السمات الجمالية",
    nicheLabel: "المجال المكتشف"
  }
};

const Navbar = ({ lang, setLang }: { lang: Language, setLang: (l: Language) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const t = translations[lang];

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] glass-card border-b border-indigo-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2.5 rounded-xl shadow-lg shadow-indigo-200">
              <Target className="text-white w-7 h-7" />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black gradient-text tracking-tighter leading-none">{t.brand}</span>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400 mt-1">{t.tagline}</span>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-10">
            <a href="#features" className="text-gray-500 hover:text-indigo-600 font-bold transition-all text-sm uppercase tracking-widest">{t.features}</a>
            <a href="#analyzer" className="text-gray-500 hover:text-indigo-600 font-bold transition-all text-sm uppercase tracking-widest">{t.terminal}</a>
            
            <div className="relative">
              <button 
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-3 bg-white px-4 py-2 rounded-2xl border-2 border-indigo-50 hover:border-indigo-200 transition-all shadow-sm"
              >
                <Languages size={16} className="text-indigo-600" />
                <span className="text-xs font-black text-indigo-600 uppercase">{lang === 'en' ? 'English' : 'العربية'}</span>
                <ChevronDown size={14} className={`text-indigo-600 transition-transform ${showDropdown ? 'rotate-180' : ''}`} />
              </button>
              {showDropdown && (
                <div className="absolute top-full mt-3 right-0 w-40 bg-white rounded-2xl shadow-2xl border border-indigo-50 py-2 animate-fade-in overflow-hidden">
                  <button onClick={() => { setLang('en'); setShowDropdown(false); }} className={`w-full px-5 py-3 text-left text-xs font-black hover:bg-indigo-50 transition-colors ${lang === 'en' ? 'text-indigo-600 bg-indigo-50/50' : 'text-gray-500'}`}>ENGLISH</button>
                  <button onClick={() => { setLang('ar'); setShowDropdown(false); }} className={`w-full px-5 py-3 text-left text-xs font-black hover:bg-indigo-50 transition-colors ${lang === 'ar' ? 'text-indigo-600 bg-indigo-50/50' : 'text-gray-500'}`}>العربية</button>
                </div>
              )}
            </div>

            <button className="bg-gray-900 text-white px-8 py-3 rounded-2xl font-black hover:bg-black transition-all shadow-xl active:scale-95 text-xs uppercase tracking-widest">
              {t.enterprise}
            </button>
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 p-2">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-white border-t p-6 space-y-6 flex flex-col items-center text-center shadow-2xl">
          <a href="#features" className="text-gray-900 font-black w-full py-4 text-lg border-b border-gray-50">{t.features}</a>
          <a href="#analyzer" className="text-gray-900 font-black w-full py-4 text-lg border-b border-gray-50">{t.terminal}</a>
          <div className="flex gap-8 py-2">
             <button onClick={() => setLang('en')} className={`text-sm font-black ${lang === 'en' ? 'text-indigo-600' : 'text-gray-400'}`}>ENGLISH</button>
             <button onClick={() => setLang('ar')} className={`text-sm font-black ${lang === 'ar' ? 'text-indigo-600' : 'text-gray-400'}`}>العربية</button>
          </div>
          <button className="bg-indigo-600 text-white px-10 py-5 rounded-3xl w-full font-black text-xl shadow-2xl shadow-indigo-100">{t.enterprise}</button>
        </div>
      )}
    </nav>
  );
};

const FeatureCard = ({ icon: Icon, title, desc }: { icon: any; title: string; desc: string }) => (
  <div className="bg-white p-12 rounded-[3.5rem] border border-gray-100 hover:border-indigo-100 transition-all hover:shadow-[0_40px_100px_rgba(0,0,0,0.08)] group text-left">
    <div className="bg-indigo-50 w-20 h-20 rounded-3xl flex items-center justify-center text-indigo-600 mb-10 shadow-sm group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500">
      <Icon className="w-10 h-10" />
    </div>
    <h3 className="text-2xl font-black mb-5 text-gray-900 tracking-tighter leading-none">{title}</h3>
    <p className="text-gray-500 font-bold leading-relaxed">{desc}</p>
  </div>
);

const CustomizedMetricTick = (props: any) => {
  const { x, y, payload, metrics } = props;
  const metric = metrics?.find((m: AnalysisMetric) => m.label === payload.value);
  return (
    <foreignObject x={x - 180} y={y - 15} width={170} height={40}>
      <div className="flex items-center justify-end gap-3 h-full pr-3 group relative">
        <span className="text-[11px] font-black text-gray-900 truncate text-right max-w-[130px] metric-label uppercase tracking-tighter">{payload.value}</span>
        <div className="cursor-pointer text-indigo-200 hover:text-indigo-600 transition-all">
          <Info size={14} />
        </div>
        <div className="absolute bottom-full right-0 mb-4 w-64 p-5 bg-gray-900 text-white text-[12px] rounded-3xl shadow-2xl opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-[100] font-bold leading-relaxed text-left border border-white/10">
          <div className="font-black text-indigo-400 uppercase tracking-widest text-[10px] mb-2">{payload.value}</div>
          {metric?.description || "Technical audit data point."}
          <div className="absolute top-full right-5 border-8 border-transparent border-t-gray-900"></div>
        </div>
      </div>
    </foreignObject>
  );
};

const PacingTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const data: PacingMarker = payload[0].payload;
    return (
      <div className="bg-gray-900 text-white p-6 rounded-3xl shadow-2xl border border-white/10 max-w-xs animate-fade-in">
        <div className="flex items-center gap-3 mb-3">
           <Clock size={16} className="text-indigo-400" />
           <span className="font-black text-xs uppercase tracking-widest">{data.segment}</span>
        </div>
        <div className="flex items-center gap-3 mb-4">
           <TrendingUp size={16} className="text-yellow-400" />
           <span className="font-black text-xs uppercase tracking-widest">Intensity: {data.intensity}%</span>
        </div>
        {data.intensity < 60 && (
          <div className="space-y-3 pt-3 border-t border-white/10">
            <p className="text-[10px] font-black text-red-400 uppercase">Detection</p>
            <p className="text-xs font-bold leading-relaxed opacity-80">{data.issue}</p>
            <p className="text-[10px] font-black text-green-400 uppercase">Correction</p>
            <p className="text-xs font-bold leading-relaxed">{data.fix}</p>
          </div>
        )}
      </div>
    );
  }
  return null;
};

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [url, setUrl] = useState('');
  const [entityType, setEntityType] = useState<EntityType>('website');
  const [context, setContext] = useState('');
  const [transcript, setTranscript] = useState('');
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [activeExportStep, setActiveExportStep] = useState(0);
  const [report, setReport] = useState<AnalysisReport | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showExportModal, setShowExportModal] = useState(false);
  const [showCssModal, setShowCssModal] = useState(false);
  const [customCss, setCustomCss] = useState('');
  
  const [isAnalysisAdStarted, setIsAnalysisAdStarted] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);

  const [trends, setTrends] = useState<PlatformTrend[]>([]);
  const [isLoadingTrends, setIsLoadingTrends] = useState(false);

  const resultsRef = useRef<HTMLDivElement>(null);
  const reportContentRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const t = translations[lang];

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const getTrends = async () => {
      setIsLoadingTrends(true);
      try {
        const data = await fetchPlatformTrends(entityType, lang);
        setTrends(data);
      } catch (e) {
        console.error("Failed to fetch trends");
      } finally {
        setIsLoadingTrends(false);
      }
    };
    getTrends();
  }, [entityType, lang]);

  const exportSteps = [
    { label: 'Technical Capture', icon: Layout },
    { label: 'Performance Mapping', icon: Target },
    { label: 'Audit Compilation', icon: Layers },
    { label: 'Finalizing PDF', icon: FileDown }
  ];

  const platforms = [
    { id: 'website', icon: Globe, label: 'Website', color: 'indigo' },
    { id: 'video_seo', icon: PlayCircle, label: 'Video SEO', color: 'purple' },
    { id: 'youtube', icon: Youtube, label: 'YouTube', color: 'red' },
    { id: 'instagram', icon: Instagram, label: 'Instagram', color: 'pink' },
    { id: 'tiktok', icon: Video, label: 'TikTok', color: 'cyan' },
    { id: 'video_file', icon: Clapperboard, label: 'Video Lab', color: 'slate' },
    { id: 'linkedin', icon: Linkedin, label: 'Linkedin', color: 'blue' },
    { id: 'twitter', icon: Twitter, label: 'Twitter', color: 'sky' },
    { id: 'facebook', icon: Facebook, label: 'Facebook', color: 'blue' },
    { id: 'other', icon: MoreHorizontal, label: 'Other', color: 'gray' }
  ];

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url && !videoFile) return;

    window.open(AD_LINK_1_START_ANALYSIS, '_blank');
    setIsAnalysisAdStarted(true);
    
    setIsLoading(true);
    setError(null);
    setReport(null);
    setIsUnlocked(false);

    try {
      let videoBase64 = "";
      if (videoFile) {
        const reader = new FileReader();
        reader.readAsDataURL(videoFile);
        videoBase64 = await new Promise((resolve) => {
          reader.onload = () => resolve(reader.result?.toString().split(',')[1] || "");
        });
      }

      const finalContext = entityType === 'video_file' && transcript 
        ? `Transcript: ${transcript}\n\nAdditional Goals: ${context}`
        : context;

      const data = await analyzeEntity(
        { url, videoBase64: videoBase64 || undefined, mimeType: videoFile?.type },
        entityType,
        finalContext
      );
      setReport(data);
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    } catch (err: any) {
      setError("Audit sequence failed. Neural models busy.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleUnlockResults = () => {
    window.open(AD_LINK_2_UNLOCK_RESULTS, '_blank');
    setIsUnlocked(true);
  };

  const handleExportPDF = async () => {
    if (!reportContentRef.current) return;
    window.open(AD_LINK_3_PDF_DOWNLOAD, '_blank');

    setIsExporting(true);
    setShowExportModal(false);
    setExportProgress(5);
    setActiveExportStep(0);
    
    try {
      setExportProgress(20);
      await new Promise(r => setTimeout(r, 600));
      setActiveExportStep(1);
      setExportProgress(45);
      const canvas = await html2canvas(reportContentRef.current, { scale: 3, useCORS: true, logging: false });
      setActiveExportStep(2);
      setExportProgress(75);
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgData = canvas.toDataURL('image/png', 1.0);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const imgHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, imgHeight);
      setActiveExportStep(3);
      setExportProgress(95);
      await new Promise(r => setTimeout(r, 800)); 
      setExportProgress(100);
      pdf.save(`AI-Optimus-Report-${entityType}.pdf`);
      setTimeout(() => {
        setIsExporting(false);
        setActiveExportStep(0);
      }, 500);
    } catch (err) {
      setError("Export interrupted.");
      setIsExporting(false);
    }
  };

  const selectedPlatform = platforms.find(p => p.id === entityType) || platforms[0];

  return (
    <div className={`min-h-screen text-left overflow-x-hidden bg-white selection:bg-indigo-100 ${lang === 'ar' ? 'rtl font-sans' : 'ltr font-sans'}`}>
      <Navbar lang={lang} setLang={setLang} />

      {customCss && <style dangerouslySetInnerHTML={{ __html: customCss }} />}

      {/* Hero Section */}
      <section className="pt-52 pb-32 px-4 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-50/50 via-white to-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-3 bg-white border border-indigo-100 text-indigo-700 px-8 py-3 rounded-full text-xs font-black mb-12 shadow-xl animate-fade-in uppercase tracking-[0.2em]">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
            </span>
            {t.auditBadge}
          </div>
          <h1 className="text-6xl md:text-[7rem] font-black mb-12 leading-[0.9] max-w-6xl tracking-tighter text-gray-900">
            {lang === 'en' ? (
               <>Publish <span className="gradient-text">Certainty</span> Launch <span className="text-indigo-600/30">Growth</span></>
            ) : (
               <>انطلق <span className="gradient-text">بثقة</span> وحقق <span className="text-indigo-600/30">النمو</span></>
            )}
          </h1>
          <p className="text-xl md:text-3xl text-gray-500 mb-20 max-w-4xl leading-relaxed font-bold tracking-tight">
            {t.heroDesc}
          </p>
          
          <div id="analyzer" className="w-full max-w-7xl flex flex-col xl:flex-row gap-10 relative z-20">
            {/* Analyzer Console */}
            <div className="flex-[2.5] bg-white p-10 md:p-16 rounded-[4.5rem] shadow-[0_50px_100px_rgba(0,0,0,0.06)] no-print border border-gray-100">
              <div className="flex flex-wrap justify-center gap-4 mb-16">
                  {platforms.map((t) => (
                      <button 
                          key={t.id}
                          onClick={() => setEntityType(t.id as EntityType)}
                          className={`flex flex-col items-center gap-3 p-4 min-w-[100px] rounded-3xl font-black transition-all group ${
                              entityType === t.id 
                              ? 'bg-gray-900 text-white shadow-2xl scale-110' 
                              : 'bg-gray-50 text-gray-400 hover:bg-gray-100'
                          }`}
                      >
                          <t.icon className={`w-7 h-7 ${entityType === t.id ? 'animate-pulse' : ''}`} />
                          <span className="text-[10px] uppercase tracking-widest truncate w-full px-1">{t.label}</span>
                      </button>
                  ))}
              </div>

              <form onSubmit={handleAnalyze} className="flex flex-col gap-8">
                {entityType === 'video_file' ? (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div 
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full border-4 border-dashed border-gray-100 rounded-[3rem] p-12 flex flex-col items-center justify-center gap-6 bg-gray-50 hover:bg-indigo-50/30 hover:border-indigo-200 transition-all cursor-pointer group min-h-[400px]"
                    >
                      <input type="file" ref={fileInputRef} onChange={(e) => {
                        if (e.target.files && e.target.files[0]) setVideoFile(e.target.files[0]);
                      }} accept="video/*" className="hidden" />
                      <div className="bg-gray-900 text-white p-6 rounded-[2rem] group-hover:scale-110 transition-transform shadow-2xl">
                        <Upload className="w-10 h-10" />
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-black text-gray-900 truncate max-w-[200px]">{videoFile ? videoFile.name : t.uploadMedia}</p>
                        <p className="text-gray-400 font-bold text-base mt-2">{t.uploadDesc}</p>
                      </div>
                    </div>

                    <div className="bg-gray-950 p-10 rounded-[3rem] flex flex-col gap-6 shadow-2xl relative group">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4 text-white">
                                <div className="bg-indigo-600 p-2 rounded-xl">
                                    <TypeIcon size={20} />
                                </div>
                                <div className="text-left">
                                    <h4 className="font-black text-sm uppercase tracking-widest">{t.transcriptEditor}</h4>
                                    <p className="text-[10px] text-gray-500 font-bold">{t.transcriptDesc}</p>
                                </div>
                            </div>
                            <button 
                                type="button"
                                onClick={() => setTranscript('')}
                                className="text-gray-600 hover:text-red-400 transition-colors"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                        <textarea 
                            value={transcript}
                            onChange={(e) => setTranscript(e.target.value)}
                            placeholder={t.transcriptPlaceholder}
                            className="flex-grow bg-white/5 border-2 border-white/10 rounded-2xl p-6 text-indigo-300 font-mono text-sm outline-none resize-none focus:border-indigo-500/50 transition-all custom-scrollbar h-[250px]"
                        />
                        <div className="absolute bottom-6 right-6 flex items-center gap-2 opacity-50 group-hover:opacity-100 transition-opacity">
                            <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Neural Link Active</span>
                            <Sparkle size={12} className="text-indigo-400 animate-pulse" />
                        </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-6">
                    <div className="relative">
                      <input 
                        type="text" 
                        placeholder={entityType === 'website' ? t.urlPlaceholder : entityType === 'video_seo' ? t.videoSeoPlaceholder : t.profilePlaceholder}
                        required
                        className={`w-full px-10 py-7 rounded-3xl border-2 border-gray-100 bg-gray-50 focus:bg-white focus:border-indigo-600 outline-none transition-all font-black text-2xl shadow-sm ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                      />
                      <div className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none">
                        <Globe size={28} />
                      </div>
                    </div>
                  </div>
                )}
                
                <div className="flex flex-col md:flex-row gap-6">
                  <textarea
                    placeholder={entityType === 'video_seo' ? 'Paste transcript text here for deep SEO audit...' : t.goalPlaceholder}
                    className={`flex-grow px-10 py-7 rounded-3xl border-2 border-gray-100 bg-gray-50 focus:bg-white outline-none h-32 font-bold text-lg resize-none shadow-sm ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                    value={context}
                    onChange={(e) => setContext(e.target.value)}
                  />
                  <button 
                    type="submit" 
                    disabled={isLoading || (!url && !videoFile)}
                    className="md:w-72 bg-indigo-600 text-white rounded-[2rem] font-black flex items-center justify-center gap-4 transition-all hover:bg-indigo-700 hover:shadow-[0_25px_60px_rgba(79,70,229,0.3)] disabled:opacity-50 shadow-2xl active:scale-95"
                  >
                    {isLoading ? <Loader2 className="animate-spin w-8 h-8" /> : <Zap className="w-8 h-8 fill-current" />}
                    <span className="text-xl">{isLoading ? 'AUDITING...' : t.auditBtn}</span>
                  </button>
                </div>
                <div className="flex flex-wrap justify-center gap-10 items-center mt-6 opacity-30 grayscale">
                    <div className="flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.3em]">
                        <ShieldCheck size={18} /> {t.security}
                    </div>
                    <div className="flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.3em]">
                        <Languages size={18} /> {t.universalLang}
                    </div>
                    <div className="flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.3em]">
                        <Target size={18} /> {t.validAlgo}
                    </div>
                </div>
              </form>
            </div>

            {/* Pulse Console */}
            <div className="flex-1 bg-gray-50 p-12 rounded-[4.5rem] border border-gray-100 flex flex-col h-[600px] xl:h-auto overflow-hidden">
                <div className="flex items-center justify-between mb-10">
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <Radio className="text-red-500 w-6 h-6" />
                            <div className="absolute inset-0 bg-red-500 animate-ping rounded-full opacity-30"></div>
                        </div>
                        <h3 className="font-black text-sm uppercase tracking-[0.3em] text-gray-900">{t.algoPulse}</h3>
                    </div>
                    <div className="bg-white text-indigo-600 px-4 py-1.5 rounded-full text-[10px] font-black uppercase shadow-sm border border-indigo-50">
                        {selectedPlatform.label}
                    </div>
                </div>

                <div className="flex-grow overflow-y-auto space-y-6 pr-3 custom-scrollbar">
                    {isLoadingTrends ? (
                        [1,2,3,4].map(i => (
                            <div key={i} className="animate-pulse bg-gray-200 h-28 rounded-3xl"></div>
                        ))
                    ) : trends.length > 0 ? (
                        trends.map((trend) => (
                            <div key={trend.id} className="bg-white p-7 rounded-[2rem] border border-gray-50 hover:border-indigo-200 transition-all group cursor-default shadow-sm hover:shadow-xl">
                                <div className="flex justify-between items-start mb-3">
                                    <span className={`text-[9px] font-black uppercase px-2.5 py-1 rounded-lg ${trend.category === 'Algorithm' ? 'bg-gray-900 text-white' : 'bg-indigo-100 text-indigo-700'}`}>
                                        {trend.category}
                                    </span>
                                    <span className={`text-[9px] font-black uppercase flex items-center gap-1 ${trend.impact === 'High' ? 'text-red-500' : 'text-yellow-600'}`}>
                                        <AlertCircle size={10} /> {trend.impact}
                                    </span>
                                </div>
                                <h4 className="text-base font-black text-gray-900 mb-2 leading-tight group-hover:text-indigo-600 transition-colors">{trend.headline}</h4>
                                <p className="text-[11px] text-gray-400 font-bold leading-relaxed">{trend.description}</p>
                            </div>
                        ))
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-gray-300">
                            <Rss className="w-16 h-16 mb-6 opacity-10" />
                            <p className="text-sm font-black uppercase tracking-widest">{t.liveUpdates}</p>
                        </div>
                    )}
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Audit Intelligence View */}
      {report && (
        <section ref={resultsRef} className="py-32 px-4 bg-gray-50/50">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-10 no-print">
              <div className="flex items-center gap-8 text-left">
                <div className="bg-gray-900 p-8 rounded-[2.5rem] text-white shadow-2xl shadow-gray-200 rotate-[-4deg]">
                    {React.createElement(selectedPlatform.icon, { className: 'w-12 h-12' })}
                </div>
                <div>
                    <h2 className="text-5xl font-black tracking-tighter text-gray-900 leading-none">{selectedPlatform.label} {t.resultsTitle}</h2>
                    <div className="flex items-center gap-3 mt-4">
                       <span className="text-indigo-600 font-black text-xs uppercase tracking-widest bg-indigo-50 px-4 py-1.5 rounded-full">{t.resultsSubtitle}</span>
                       <span className="text-gray-300 font-black text-[10px] uppercase tracking-widest">• VERIFIED BY OPTIMUS AI</span>
                    </div>
                </div>
              </div>
              <div className="flex gap-4">
                <button 
                  onClick={() => setShowCssModal(true)}
                  className="bg-white border-2 border-gray-100 text-gray-900 px-8 py-5 rounded-3xl font-black flex items-center gap-3 shadow-sm hover:shadow-xl transition-all active:scale-95"
                >
                  <Palette size={22} />
                  {t.customizeBtn}
                </button>
                <button 
                  onClick={() => setShowExportModal(true)}
                  className="bg-indigo-600 text-white px-10 py-5 rounded-3xl font-black flex items-center gap-4 shadow-2xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95"
                >
                  <FileDown size={22} />
                  {t.downloadBtn}
                </button>
              </div>
            </div>

            <div className="relative">
              {/* Report Canvas */}
              <div ref={reportContentRef} className={`report-container bg-white p-12 md:p-24 rounded-[5rem] border-2 border-gray-100 shadow-[0_80px_160px_rgba(0,0,0,0.08)] relative overflow-hidden transition-all duration-1000 ${!isUnlocked ? 'blur-[80px] grayscale pointer-events-none select-none opacity-20' : ''}`}>
                
                <div className={`absolute top-0 ${lang === 'ar' ? 'left-0' : 'right-0'} p-20 text-gray-100 pointer-events-none opacity-20`}>
                   {React.createElement(selectedPlatform.icon, { className: 'w-96 h-96' })}
                </div>

                <div className="flex flex-col xl:flex-row justify-between items-start mb-24 gap-16 relative z-10 text-left">
                    <div className="flex-1">
                      <div className="inline-flex items-center gap-2 bg-indigo-600 text-white px-5 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest mb-8">
                         <Target size={14} /> {t.performanceIndex}
                      </div>
                      <h3 className="text-7xl font-black mb-6 text-gray-900 tracking-tighter section-title leading-none">Intelligence<br/>Overview</h3>
                      <p className="text-indigo-600 font-black text-2xl truncate max-w-lg report-url border-b-2 border-indigo-50 pb-4">{report.url || 'Internal Asset Audit'}</p>
                      <div className="mt-8 flex items-center gap-6">
                          <div className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-gray-400 bg-gray-50 px-4 py-2 rounded-xl">
                              <Activity size={16} /> {t.strategicModel}: {report.strategy === 'A' ? t.quantitative : t.dynamicViral}
                          </div>
                          <div className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-gray-400 bg-gray-50 px-4 py-2 rounded-xl">
                              <CheckCircle2 size={16} className="text-green-500" /> SECURE
                          </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-12 bg-white p-14 rounded-[4rem] border-2 border-indigo-50 shadow-[0_30px_70px_rgba(79,70,229,0.08)]">
                      <div className="text-center">
                        <div className="text-[10rem] font-black text-gray-900 leading-none score-value tracking-tighter">{report.overallScore}</div>
                        <div className="text-[11px] font-black text-indigo-400 uppercase tracking-[0.6em] mt-8">{t.powerScore}</div>
                      </div>
                      <div className="w-[1px] h-32 bg-gray-100"></div>
                      <div className="max-w-[240px] text-2xl text-gray-900 font-black leading-[1.2]">
                          {report.overallScore > 85 
                            ? (lang === 'en' ? 'Asset verified for professional scale-up.' : 'تم التحقق من الأصول للتوسع المهني.')
                            : (lang === 'en' ? 'Critical technical adjustments mandatory.' : 'التعديلات الفنية الحرجة إلزامية.')}
                      </div>
                    </div>
                </div>

                {/* Trending Synergy Lab Section */}
                {report.entityType === 'video_file' && report.videoData && (
                  <div className="mb-24 p-12 md:p-16 bg-gradient-to-br from-indigo-50 to-white rounded-[4rem] border-2 border-indigo-100 relative z-10 overflow-hidden text-left trending-synergy-section">
                    <div className="absolute top-0 right-0 p-12 opacity-5">
                       <Zap size={120} className="text-indigo-600" />
                    </div>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
                       <div className="flex items-center gap-6">
                          <div className="bg-gray-900 p-4 rounded-3xl text-white shadow-xl">
                            <Sparkles size={32} />
                          </div>
                          <div>
                            <h3 className="text-4xl font-black text-gray-900 tracking-tighter uppercase">{t.trendingSynergy}</h3>
                            <div className="flex items-center gap-3 mt-2">
                               <div className="bg-indigo-600 text-white px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest">{t.nicheLabel}</div>
                               <span className="text-indigo-600 font-black text-sm uppercase tracking-widest">{report.videoData.nicheIdentified}</span>
                            </div>
                          </div>
                       </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                       <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm relative overflow-hidden group">
                          <div className="absolute top-6 right-6 text-indigo-100 group-hover:text-indigo-600 transition-colors">
                             <Volume2 size={32} />
                          </div>
                          <h4 className="text-xl font-black text-gray-900 mb-8 flex items-center gap-4">
                             <Music size={24} className="text-indigo-600" />
                             {t.trendingAudio}
                          </h4>
                          <div className="space-y-4">
                             {report.videoData.trendingAudioSuggestions?.map((audio, i) => (
                               <div key={i} className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl border border-transparent hover:border-indigo-100 hover:bg-white transition-all cursor-default">
                                  <div className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-xs font-black">#{i+1}</div>
                                  <span className="font-bold text-gray-700">{audio}</span>
                               </div>
                             ))}
                          </div>
                       </div>
                       <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm relative overflow-hidden group">
                          <div className="absolute top-6 right-6 text-indigo-100 group-hover:text-indigo-600 transition-colors">
                             <Camera size={32} />
                          </div>
                          <h4 className="text-xl font-black text-gray-900 mb-8 flex items-center gap-4">
                             <ImageIcon size={24} className="text-indigo-600" />
                             {t.trendingVisual}
                          </h4>
                          <div className="space-y-4">
                             {report.videoData.visualThemes?.map((theme, i) => (
                               <div key={i} className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl border border-transparent hover:border-indigo-100 hover:bg-white transition-all cursor-default">
                                  <div className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-xs font-black">#{i+1}</div>
                                  <span className="font-bold text-gray-700">{theme}</span>
                               </div>
                             ))}
                          </div>
                       </div>
                    </div>
                  </div>
                )}

                {/* Video Granular Analysis Section (0-5s Hook Lab) */}
                {report.entityType === 'video_file' && report.videoData?.hookBreakdown && (
                  <div className="mb-24 p-12 md:p-16 bg-gray-50 rounded-[4rem] border-2 border-indigo-100/50 relative z-10 overflow-hidden text-left hook-lab-section">
                    <div className="flex items-center gap-6 mb-12">
                      <div className="bg-indigo-600 p-4 rounded-3xl text-white shadow-xl">
                        <Clapperboard size={32} />
                      </div>
                      <h3 className="text-4xl font-black text-gray-900 tracking-tighter uppercase">{t.hookLab}</h3>
                      <div className="ml-auto flex items-center gap-2 bg-indigo-100 text-indigo-700 px-5 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest">
                        <Clock size={14} /> 0-5s Audit
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                       <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
                          <div className="flex items-center gap-4 mb-5 text-indigo-600">
                             <Tv size={24} />
                             <span className="font-black text-xs uppercase tracking-widest">{t.hookVisual}</span>
                          </div>
                          <p className="text-sm font-bold text-gray-600 leading-relaxed">{report.videoData.hookBreakdown.visualHook}</p>
                       </div>
                       <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
                          <div className="flex items-center gap-4 mb-5 text-indigo-600">
                             <Mic2 size={24} />
                             <span className="font-black text-xs uppercase tracking-widest">{t.hookAudio}</span>
                          </div>
                          <p className="text-sm font-bold text-gray-600 leading-relaxed">{report.videoData.hookBreakdown.audioCues}</p>
                       </div>
                       <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
                          <div className="flex items-center gap-4 mb-5 text-indigo-600">
                             <Activity size={24} />
                             <span className="font-black text-xs uppercase tracking-widest">{t.hookPacing}</span>
                          </div>
                          <p className="text-sm font-bold text-gray-600 leading-relaxed">{report.videoData.hookBreakdown.pacingDynamics}</p>
                       </div>
                       <div className="bg-gray-900 p-8 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group">
                          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-125 transition-transform">
                             <Sparkles size={40} />
                          </div>
                          <div className="flex items-center gap-4 mb-5 text-indigo-400">
                             <Target size={24} />
                             <span className="font-black text-xs uppercase tracking-widest">{t.hookType}</span>
                          </div>
                          <p className="text-lg font-black leading-tight">{report.videoData.hookBreakdown.hookType}</p>
                       </div>
                    </div>
                  </div>
                )}

                {/* Engagement Architecture Section */}
                {report.entityType === 'video_file' && report.videoData?.engagementPatterns && (
                  <div className="mb-24 space-y-12 relative z-10 text-left engagement-arch-section">
                    <h3 className="text-3xl font-black flex items-center gap-5 text-gray-900 tracking-tight section-title uppercase">
                      <Users className="text-indigo-600 w-10 h-10" />
                      {t.engagementArch}
                    </h3>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                       {report.videoData.engagementPatterns.map((ep, i) => (
                         <div key={i} className="bg-white p-10 rounded-[3.5rem] border-2 border-gray-50 shadow-sm hover:shadow-2xl transition-all relative overflow-hidden group engagement-pattern-card flex flex-col">
                            <div className="absolute -top-4 -right-4 bg-indigo-50 w-24 h-24 rounded-full flex items-center justify-center text-indigo-200 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500">
                               <Lightbulb size={32} />
                            </div>
                            <h4 className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.3em] mb-4">{t.engagementPattern}</h4>
                            <p className="text-xl font-black text-gray-900 mb-6 leading-tight">{ep.pattern}</p>
                            
                            <div className="space-y-4 flex-grow">
                                <div className="flex items-start gap-3">
                                   <MessageSquare size={16} className="text-indigo-300 mt-1 flex-shrink-0" />
                                   <div className="space-y-1">
                                      <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{t.engagementExplanation}</span>
                                      <p className="text-[13px] text-gray-500 font-medium leading-relaxed">{ep.explanation}</p>
                                   </div>
                                </div>
                                <div className="w-full h-[1px] bg-gray-50"></div>
                                <div className="flex items-start gap-3">
                                   <Zap size={16} className="text-yellow-500 mt-1 flex-shrink-0" />
                                   <div className="space-y-1">
                                      <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{t.engagementAdvice}</span>
                                      <p className="text-indigo-600 font-black leading-relaxed text-sm italic">"{ep.advice}"</p>
                                   </div>
                                </div>
                            </div>
                         </div>
                       ))}
                    </div>
                  </div>
                )}

                {/* Granular Pacing Timeline & Chart */}
                {report.entityType === 'video_file' && report.videoData?.pacingBreakdown && (
                  <div className="mb-24 space-y-12 relative z-10 text-left pacing-timeline-section">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
                        <div>
                           <h3 className="text-3xl font-black flex items-center gap-5 text-gray-900 tracking-tight section-title uppercase mb-2">
                             <Activity className="text-indigo-600 w-10 h-10" />
                             {t.pacingTimeline}
                           </h3>
                           <p className="text-gray-400 font-bold ml-[60px]">{t.pacingChartDesc}</p>
                        </div>
                        <div className="bg-gray-100 px-6 py-3 rounded-2xl flex items-center gap-4">
                           <div className="flex items-center gap-2">
                              <div className="w-3 h-3 bg-indigo-600 rounded-full"></div>
                              <span className="text-[10px] font-black uppercase text-gray-500">Fast Pacing</span>
                           </div>
                           <div className="flex items-center gap-2">
                              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                              <span className="text-[10px] font-black uppercase text-gray-500">Attention Drop</span>
                           </div>
                        </div>
                    </div>

                    <div className="bg-gray-50 rounded-[4rem] p-12 border border-gray-200/50 shadow-inner">
                        <div className="h-[300px] w-full mb-12">
                           <ResponsiveContainer width="100%" height="100%">
                              <AreaChart data={report.videoData.pacingBreakdown}>
                                <defs>
                                  <linearGradient id="colorIntensity" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
                                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                                  </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                                <XAxis 
                                  dataKey="startTime" 
                                  tick={{ fill: '#9ca3af', fontWeight: 800, fontSize: 10 }}
                                  axisLine={false}
                                  tickLine={false}
                                  tickFormatter={(v) => `${v}s`}
                                />
                                <YAxis domain={[0, 100]} hide />
                                <Tooltip content={<PacingTooltip />} cursor={{ stroke: '#4f46e5', strokeWidth: 2, strokeDasharray: '5 5' }} />
                                <Area 
                                  type="monotone" 
                                  dataKey="intensity" 
                                  stroke="#4f46e5" 
                                  strokeWidth={4}
                                  fillOpacity={1} 
                                  fill="url(#colorIntensity)" 
                                  animationDuration={2000}
                                />
                                <ReferenceLine y={60} stroke="#f87171" strokeDasharray="3 3" label={{ position: 'right', value: 'Drop Zone', fill: '#f87171', fontSize: 10, fontWeight: 900 }} />
                              </AreaChart>
                           </ResponsiveContainer>
                        </div>

                        <div className="space-y-6">
                          {report.videoData.pacingBreakdown.map((marker, i) => (
                            <div key={i} className={`bg-white p-10 rounded-[3rem] border-l-[12px] shadow-sm hover:shadow-xl transition-all group flex flex-col md:flex-row gap-10 items-start md:items-center ${marker.intensity < 60 ? 'border-red-500' : 'border-indigo-600'}`}>
                               <div className="flex flex-col gap-2 min-w-[140px]">
                                  <div className="bg-gray-900 text-white px-5 py-2 rounded-2xl text-xs font-black tracking-widest flex items-center gap-3">
                                    <Clock size={14} /> {marker.segment}
                                  </div>
                                  <div className="flex items-center justify-center gap-2 mt-2">
                                     <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{t.pacingMarker} #{i+1}</span>
                                     <span className={`text-[10px] font-black px-2 py-0.5 rounded-lg ${marker.intensity < 60 ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-600'}`}>{marker.intensity}%</span>
                                  </div>
                               </div>
                               <div className="flex-1 space-y-4">
                                  <div className="flex items-center gap-4">
                                    <div className={`p-2 rounded-xl ${marker.intensity < 60 ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-400'}`}><AlertCircle size={20} /></div>
                                    <h4 className="font-black text-lg text-gray-900 uppercase tracking-tight">{t.pacingIssue}</h4>
                                  </div>
                                  <p className="text-gray-500 font-bold leading-relaxed">{marker.issue || (lang === 'en' ? 'Pacing is optimized for current narrative flow.' : 'الإيقاع محسن لسير السرد الحالي.')}</p>
                               </div>
                               <div className="w-[1px] h-20 bg-gray-200 hidden md:block"></div>
                               <div className="flex-1 space-y-4">
                                  <div className="flex items-center gap-4">
                                    <div className="bg-green-100 p-2 rounded-xl text-green-600"><Scissors size={20} /></div>
                                    <h4 className="font-black text-lg text-gray-900 uppercase tracking-tight">{t.pacingFix}</h4>
                                  </div>
                                  <p className="text-indigo-600 font-black leading-relaxed">{marker.fix || (lang === 'en' ? 'No intervention required.' : 'لا يوجد تدخل مطلوب.')}</p>
                               </div>
                            </div>
                          ))}
                        </div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-20 mb-24 relative z-10 text-left metrics-grid">
                  <div className="space-y-12">
                      <h3 className="text-3xl font-black flex items-center gap-5 text-gray-900 tracking-tight section-title uppercase">
                          <BarChart3 className="text-indigo-600 w-10 h-10" />
                          {t.growthVelocity}
                      </h3>
                      <div className="h-[400px] w-full bg-gray-50 rounded-[3.5rem] p-12 border border-gray-100/50">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={report.metrics} layout="vertical" margin={{ left: 30 }}>
                            <XAxis type="number" hide domain={[0, 100]} />
                            <YAxis 
                              dataKey="label" 
                              type="category" 
                              width={180} 
                              tick={<CustomizedMetricTick metrics={report.metrics} />} 
                              axisLine={false} 
                              tickLine={false} 
                            />
                            <Tooltip cursor={{ fill: 'rgba(79, 70, 229, 0.03)', radius: 15 }} />
                            <Bar dataKey="score" radius={[0, 15, 15, 0]} barSize={34} className="metric-bar">
                              {report.metrics.map((entry, index) => (
                                <Cell key={index} fill={entry.score > 80 ? '#111827' : entry.score > 50 ? '#4f46e5' : '#ef4444'} />
                              ))}
                            </Bar>
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                  </div>
                  
                  <div className="bg-gray-900 p-16 rounded-[4.5rem] text-white flex flex-col justify-center relative overflow-hidden text-left shadow-2xl executive-summary border border-white/10">
                      <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-600/20 rounded-full blur-[120px]"></div>
                      <h3 className="text-3xl font-black mb-10 flex items-center gap-5 text-indigo-400 tracking-tight uppercase">
                        <Zap className="fill-indigo-400 w-8 h-8" />
                        {t.summaryTitle}
                      </h3>
                      <p className="text-indigo-50 font-black text-2xl leading-snug border-l-4 border-indigo-500/40 pl-10 summary-text italic">
                        "{report.aiSummary}"
                      </p>
                      <div className="mt-12 flex items-center gap-4 text-indigo-300/40 font-black text-[10px] uppercase tracking-[0.4em]">
                         Neural Insights Verified • 2025 Release
                      </div>
                  </div>
                </div>

                {/* Recommendations */}
                <div className="mb-24 space-y-12 relative z-10 text-left recommendations-section">
                    <h3 className="text-3xl font-black flex items-center gap-5 text-gray-900 tracking-tight section-title uppercase">
                      <Flame className="text-orange-500 w-10 h-10" />
                      {t.roadmapTitle}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {report.recommendations.map((rec, i) => (
                          <div key={i} className="bg-gray-50 p-10 rounded-[3rem] border border-gray-100 hover:border-indigo-600 transition-all group recommendation-card hover:bg-white hover:shadow-2xl">
                              <div className="flex justify-between items-start mb-6">
                                <span className="bg-indigo-600 text-white px-5 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest">{rec.category}</span>
                                <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${rec.impact === 'High' ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-700'}`}>{rec.impact} Impact</span>
                              </div>
                              <h4 className="text-2xl font-black text-gray-900 mb-4 card-title leading-tight">{rec.title}</h4>
                              <p className="text-gray-500 font-bold leading-relaxed text-base card-details">{rec.details}</p>
                          </div>
                        ))}
                    </div>
                </div>

                {/* Growth Hooks */}
                {report.contentIdeas && (
                  <div className="mb-10 p-16 bg-gray-900 rounded-[4.5rem] text-white relative z-10 shadow-2xl overflow-hidden content-ideas-banner border border-white/5">
                     <Rocket className="absolute -bottom-10 -right-10 text-white w-64 h-64 opacity-5 rotate-12" />
                     <h3 className="text-3xl font-black mb-12 flex items-center gap-5 section-title uppercase">
                        <Sparkles className="w-10 h-10 text-yellow-400" /> 
                        {t.viralFrameworks}
                     </h3>
                     <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {report.contentIdeas.map((idea, i) => (
                           <div key={i} className="bg-white/5 p-8 rounded-3xl border border-white/10 font-black text-lg flex flex-col gap-6 content-idea-item hover:bg-white/10 transition-colors">
                              <div className="bg-white/10 w-12 h-12 rounded-xl flex items-center justify-center text-2xl">⚡</div>
                              <span className="leading-tight text-indigo-50">{idea}</span>
                           </div>
                        ))}
                     </div>
                  </div>
                )}
              </div>

              {/* Reveal Gate Overlay */}
              {!isUnlocked && (
                <div className="absolute inset-0 z-50 flex items-center justify-center p-8 no-print">
                   <div className="bg-white p-16 md:p-24 rounded-[5rem] shadow-[0_100px_200px_rgba(0,0,0,0.2)] border border-gray-100 flex flex-col items-center text-center max-w-2xl animate-fade-in">
                      <div className="w-32 h-32 bg-gray-900 rounded-[3rem] flex items-center justify-center text-white mb-10 shadow-2xl animate-bounce">
                        <Lock className="w-12 h-12" />
                      </div>
                      <h3 className="text-6xl font-black mb-6 text-gray-900 tracking-tighter leading-none">{t.strategyCompiled}</h3>
                      <p className="text-gray-500 font-bold text-xl mb-14 leading-relaxed max-w-lg">
                        {t.strategyDesc}
                      </p>
                      <button 
                        onClick={handleUnlockResults}
                        className="w-full bg-indigo-600 text-white rounded-[2.5rem] py-8 font-black text-3xl shadow-[0_30px_70px_rgba(79,70,229,0.4)] hover:bg-indigo-700 active:scale-95 transition-all flex items-center justify-center gap-6 group"
                      >
                        <Unlock className="w-10 h-10 group-hover:rotate-12 transition-transform" />
                        {t.accessReport}
                      </button>
                      <div className="mt-12 flex items-center gap-5 text-xs font-black text-gray-400 uppercase tracking-[0.4em]">
                         <ShieldCheck size={20} className="text-green-500" /> AES-256 AUDIT SECURITY
                      </div>
                   </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Capabilities Section */}
      <section id="features" className="py-40 px-4 bg-white text-center">
         <div className="max-w-7xl mx-auto">
           <h2 className="text-6xl md:text-8xl font-black mb-16 tracking-tighter text-gray-900">{t.advantageTitle}</h2>
           <p className="text-indigo-600 font-black uppercase tracking-[0.5em] text-sm mb-32">{t.advantageSubtitle}</p>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
              <FeatureCard icon={Globe} title={lang === 'en' ? "Web Launch Lab" : "مختبر إطلاق الويب"} desc={lang === 'en' ? "Deep technical audits for new websites ensuring zero-day SEO performance." : "تدقيق فني عميق للمواقع الجديدة لضمان أداء السيو من اليوم الأول."} />
              <FeatureCard icon={Languages} title={lang === 'en' ? "Global Visibility" : "الرؤية العالمية"} desc={lang === 'en' ? "Multi-region algorithmic checks across all world languages and cultures." : "تحققات خوارزمية متعددة المناطق عبر جميع لغات وثقافات العالم."} />
              <FeatureCard icon={Activity} title={lang === 'en' ? "Real-time Auditing" : "التدقيق الفوري"} desc={lang === 'en' ? "Instant analysis of trends to pivot your strategy before the competition." : "تحليل فوري للاتجاهات لتغيير استراتيجيتك قبل المنافسين."} />
              <FeatureCard icon={ShieldCheck} title={lang === 'en' ? "Security+ SEO" : "الأمان+ السيو"} desc={lang === 'en' ? "Combined security header validation with organic ranking factors." : "التحقق من رؤوس الأمان المدمجة مع عوامل الترتيب العضوي."} />
           </div>
         </div>
      </section>

      {/* Designer Modal */}
      {showCssModal && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-gray-900/80 backdrop-blur-xl p-6 animate-fade-in">
           <div className="bg-white rounded-[4.5rem] p-12 md:p-16 max-w-3xl w-full shadow-2xl border border-gray-100 relative overflow-hidden">
              <button onClick={() => setShowCssModal(false)} className="absolute top-10 right-10 text-gray-400 hover:text-gray-900 transition-colors">
                 <X size={32} />
              </button>
              <div className="flex items-center gap-6 mb-12">
                <div className="bg-gray-900 p-4 rounded-2xl text-white shadow-xl">
                    <Palette size={32} />
                </div>
                <div>
                   <h3 className="text-4xl font-black text-gray-900 tracking-tight">{t.designerTitle}</h3>
                   <p className="text-xs font-black text-indigo-500 uppercase tracking-widest mt-1">BRANDING OVERRIDE ENGINE</p>
                </div>
              </div>

              <div className="space-y-8">
                 <div className="bg-gray-950 rounded-[2.5rem] p-8 shadow-inner border border-white/5">
                    <textarea 
                      className="w-full h-72 bg-transparent text-indigo-300 font-mono text-sm outline-none resize-none custom-scrollbar"
                      placeholder={t.cssPlaceholder}
                      value={customCss}
                      onChange={(e) => setCustomCss(e.target.value)}
                    />
                 </div>
                 <div className="bg-indigo-50 p-8 rounded-[2.5rem] border border-indigo-100 flex items-start gap-5">
                    <Info size={24} className="text-indigo-600 flex-shrink-0 mt-1" />
                    <p className="text-sm font-bold text-indigo-900 leading-relaxed">
                        {t.cssHint}
                    </p>
                 </div>
                 <div className="flex gap-6">
                    <button onClick={() => setShowCssModal(false)} className="flex-1 bg-gray-900 text-white py-6 rounded-3xl font-black text-xl shadow-2xl hover:bg-black transition-all">
                       {t.applyStyles}
                    </button>
                    <button onClick={() => setCustomCss('')} className="px-10 border-2 border-gray-100 text-gray-400 rounded-3xl font-black hover:bg-gray-50 transition-all">
                       {t.resetStyles}
                    </button>
                 </div>
              </div>
           </div>
        </div>
      )}

      {/* Export Confirmation */}
      {showExportModal && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-gray-900/80 backdrop-blur-xl p-8 animate-fade-in">
            <div className="bg-white rounded-[5rem] p-16 max-w-xl w-full shadow-2xl border border-gray-100 text-center relative overflow-hidden">
                <div className="bg-gray-50 w-28 h-28 rounded-[2.5rem] flex items-center justify-center text-gray-900 mb-10 mx-auto shadow-inner">
                    <FileCheck className="w-14 h-14" />
                </div>
                <h3 className="text-5xl font-black mb-6 tracking-tighter">{lang === 'en' ? 'Prepare PDF?' : 'تجهيز PDF؟'}</h3>
                <p className="text-gray-400 mb-12 font-bold text-lg leading-relaxed px-6">
                  {lang === 'en' ? `Assembling a high-fidelity document including code audit data and readiness metrics for ${selectedPlatform.label}.` : `تجميع مستند عالي الدقة يتضمن بيانات تدقيق الكود ومقاييس الجاهزية لـ ${selectedPlatform.label}.`}
                </p>
                <div className="flex flex-col gap-6">
                    <button onClick={handleExportPDF} className="w-full bg-indigo-600 text-white rounded-[2.5rem] py-7 font-black text-2xl shadow-2xl hover:bg-indigo-700 transition-all flex items-center justify-center gap-4">
                      <Download size={28} />
                      {lang === 'en' ? 'Download Assets' : 'تحميل الأصول'}
                    </button>
                    <button onClick={() => setShowExportModal(false)} className="w-full py-4 font-black text-gray-400 hover:text-gray-600 transition-colors uppercase tracking-widest text-xs">
                      {lang === 'en' ? 'Cancel Export' : 'إلغاء التصدير'}
                    </button>
                </div>
            </div>
        </div>
      )}

      {/* Loading Experience */}
      {isExporting && (
        <div className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-gray-950 text-white p-10">
            <div className="relative mb-24">
                <CircleDashed className="w-64 h-64 animate-spin text-indigo-500 opacity-20" />
                <CircleDashed className="absolute inset-0 w-64 h-64 animate-[spin_3s_linear_infinite] text-indigo-400" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-7xl font-black text-white tracking-tighter tabular-nums">{exportProgress}%</span>
                </div>
            </div>
            <div className="max-w-xl w-full space-y-8">
              <h2 className="text-5xl font-black mb-4 tracking-tighter text-center uppercase">{lang === 'en' ? 'Assembling Report' : 'تجميع التقرير'}</h2>
              <div className="space-y-4">
                {exportSteps.map((step, index) => (
                  <div key={index} className={`flex items-center gap-6 p-6 rounded-3xl border-2 transition-all duration-700 ${index === activeExportStep ? 'bg-indigo-600/20 border-indigo-500/50 scale-105 shadow-2xl' : index < activeExportStep ? 'bg-green-500/10 border-green-500/30 opacity-60' : 'opacity-20 border-transparent'}`}>
                    {index < activeExportStep ? <CheckCircle2 className="w-6 h-6 text-green-400" /> : <step.icon className="w-6 h-6" />}
                    <p className="font-black text-lg uppercase tracking-widest">{step.label}</p>
                  </div>
                ))}
              </div>
            </div>
        </div>
      )}

      {error && (
        <div className="fixed bottom-12 left-1/2 -translate-x-1/2 z-[150] animate-fade-in w-full max-w-2xl px-6">
            <div className="bg-red-50 text-red-900 p-8 rounded-[2.5rem] flex items-center gap-8 border-4 border-red-100 shadow-[0_40px_100px_rgba(239,68,68,0.2)]">
                <div className="bg-red-600 text-white p-4 rounded-2xl shadow-lg">
                    <AlertCircle size={32} />
                </div>
                <div className="text-left flex-1">
                    <h4 className="font-black text-2xl mb-1">{lang === 'en' ? 'Audit Interrupted' : 'تم مقاطعة التدقيق'}</h4>
                    <p className="font-bold text-red-700/70">{error}</p>
                </div>
                <button onClick={() => setError(null)} className="p-3 hover:bg-red-100 rounded-2xl transition-colors">
                    <X size={28} />
                </button>
            </div>
        </div>
      )}

      <footer className="py-32 bg-gray-950 text-white border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
              <div className="flex items-center gap-4 mb-16">
                  <div className="bg-indigo-600 p-3 rounded-2xl shadow-xl shadow-indigo-500/20"><Target className="w-10 h-10" /></div>
                  <div className="flex flex-col text-left">
                    <span className="text-4xl font-black tracking-tighter leading-none">{t.brand}</span>
                    <span className="text-[10px] font-black uppercase tracking-[0.5em] text-indigo-400 mt-2">Enterprise Audit Network</span>
                  </div>
              </div>
              <p className="font-black text-white/20 uppercase tracking-[0.5em] text-xs mb-10 text-center">{t.footerText}</p>
              <div className="flex gap-10 opacity-30 font-black text-[10px] uppercase tracking-widest">
                  <a href="#" className="hover:text-white transition-colors">Privacy Protocol</a>
                  <a href="#" className="hover:text-white transition-colors">Security Standards</a>
                  <a href="#" className="hover:text-white transition-colors">API Access</a>
              </div>
          </div>
      </footer>
    </div>
  );
}
