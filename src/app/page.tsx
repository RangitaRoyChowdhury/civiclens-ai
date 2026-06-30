'use client';

import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Camera,
  Map as MapIcon,
  Activity,
  CheckCircle,
  Brain,
  Zap,
  TrendingUp,
  Clock,
  Users,
} from 'lucide-react';
import { motion } from 'framer-motion';

// Dynamic import of Leaflet HeroMap to prevent SSR reference errors to 'window'
const HeroMap = dynamic(() => import('@/components/HeroMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-[#f5f8f4] flex items-center justify-center border border-black/5 rounded-2xl animate-pulse">
      <span className="text-xs text-[#6b7280]">Initializing Map Layers...</span>
    </div>
  ),
});

export default function Homepage() {
  const router = useRouter();

  return (
    <div className="relative min-h-screen bg-transparent">
      
      {/* Premium AI Dashboard Gradients and Blurred Blobs (Toned Down for Calm/Clean look) */}
      <div className="absolute inset-0 -z-30 pointer-events-none overflow-hidden">
        {/* Soft Blurred Green Blob */}
        <div className="absolute top-[8%] left-[15%] w-87.5 md:w-150 h-87.5 md:h-150 rounded-full bg-[#10B981] opacity-[0.06] blur-[120px] md:blur-[180px]" />
        {/* Soft Blurred Blue Blob */}
        <div className="absolute bottom-[20%] right-[10%] w-75 md:w-125 h-75 md:h-125 rounded-full bg-[#3B82F6] opacity-[0.05] blur-[100px] md:blur-[160px]" />
      </div>

      <div className="w-full space-y-16 md:space-y-24">
        
        {/* Hero Section */}
        <section className="relative pt-6 md:pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-16 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-6 space-y-6 md:space-y-8 text-left">
            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#1f2937] tracking-tight leading-[1.1] md:leading-[1.05]"
              style={{ fontFamily: 'var(--font-family-heading)' }}
            >
              AI-Powered <br />
              <span className="text-[#15803d]">Civic Intelligence</span>
            </motion.h1>

            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-[#6b7280] text-sm md:text-base max-w-140 leading-relaxed"
            >
              Helping communities identify, verify, and resolve infrastructure issues faster. Utilizing advanced computer vision and geospatial analytics to streamline municipal response.
            </motion.p>

            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              <button 
                onClick={() => router.push('/report')}
                aria-label="Navigate to Report an Issue Page"
                className="px-6 py-3.5 bg-[#15803d] hover:bg-[#166534] text-white font-bold rounded-xl text-xs md:text-sm transition-all duration-250 shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:scale-[1.02] flex items-center justify-center gap-2 cursor-pointer border border-[#15803d]"
              >
                <Camera className="w-4 h-4" />
                Report an Issue
              </button>
              <button 
                onClick={() => router.push('/city-map')}
                aria-label="Navigate to City Map Page"
                className="px-6 py-3.5 bg-white/40 hover:bg-[#15803d]/5 text-[#15803d] border border-[#15803d] font-bold rounded-xl text-xs md:text-sm transition-all duration-250 hover:-translate-y-0.5 hover:scale-[1.02] flex items-center justify-center gap-2 cursor-pointer"
              >
                Explore City Map
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          </div>

          {/* Hero Right Visualizer (Dynamic Interactive Map) */}
          <motion.div 
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative flex justify-center items-center"
          >
            {/* Live Node Feed Card */}
            <div className="w-full max-w-130 aspect-4/3 sm:aspect-square rounded-2xl border border-black/5 bg-white/80 backdrop-blur-md shadow-sm p-6 relative overflow-hidden flex flex-col justify-between hover:-translate-y-0.5 transition-all duration-250 hover:shadow-md">
              {/* Header metrics */}
              <div className="flex justify-between items-center z-10 mb-4">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#6b7280] flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#15803d] pulse-signal-dot" />
                  LIVE NODE FEED
                </span>
                <span className="text-[10px] font-mono text-[#6b7280] font-bold">Node status: active</span>
              </div>

              {/* Dynamic Interactive Leaflet Map Container */}
              <div className="flex-1 relative rounded-xl overflow-hidden border border-black/4 bg-[#f5f8f4] shadow-inner mb-4">
                <HeroMap />
              </div>

              {/* Visualizer statistics footer */}
              <div className="flex justify-between text-center pt-3 border-t border-black/5 z-10">
                <div>
                  <p className="text-[9px] text-[#6b7280] uppercase tracking-wider font-bold">Mean Resolution</p>
                  <p className="text-sm font-extrabold text-[#15803d] mt-0.5">18.4h</p>
                </div>
                <div className="h-6 w-px bg-black/5" />
                <div>
                  <p className="text-[9px] text-[#6b7280] uppercase tracking-wider font-bold">Total Cleared</p>
                  <p className="text-sm font-extrabold text-[#15803d] mt-0.5">4,980</p>
                </div>
                <div className="h-6 w-px bg-black/5" />
                <div>
                  <p className="text-[9px] text-[#6b7280] uppercase tracking-wider font-bold">Live Dispatch</p>
                  <p className="text-sm font-extrabold text-[#15803d] mt-0.5">12 Units</p>
                </div>
              </div>

            </div>
          </motion.div>

        </section>

        {/* Separator line */}
        <hr className="border-black/5" />

        {/* Live Community Intelligence Section */}
        <section className="space-y-6">
          <div className="flex flex-col space-y-1.5">
            <h2 className="text-xs font-extrabold text-[#15803d] tracking-wider uppercase flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#15803d]" />
              LIVE COMMUNITY INTELLIGENCE
            </h2>
            <p className="text-xs text-[#6b7280]">Real-time indicators calculated across the municipal limits.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            <div className="premium-card p-5 flex flex-col justify-between shadow-sm">
              <span className="text-[9px] text-[#6b7280] uppercase font-bold tracking-wider">Issues Reported</span>
              <div className="mt-4">
                <h3 className="text-2xl md:text-3xl font-extrabold text-[#1f2937] tracking-tight">5,420</h3>
                <p className="text-[10px] text-[#15803d] font-semibold mt-1 flex items-center gap-0.5">
                  <TrendingUp className="w-3.5 h-3.5" />
                  +14% this quarter
                </p>
              </div>
            </div>

            <div className="premium-card p-5 flex flex-col justify-between shadow-sm">
              <span className="text-[9px] text-[#6b7280] uppercase font-bold tracking-wider">Issues Resolved</span>
              <div className="mt-4">
                <h3 className="text-2xl md:text-3xl font-extrabold text-[#15803d] tracking-tight">4,980</h3>
                <p className="text-[10px] text-[#6b7280] font-semibold mt-1 flex items-center gap-0.5">
                  <CheckCircle className="w-3.5 h-3.5 text-[#15803d]" />
                  91.8% success SLA
                </p>
              </div>
            </div>

            <div className="premium-card p-5 flex flex-col justify-between shadow-sm">
              <span className="text-[9px] text-[#6b7280] uppercase font-bold tracking-wider">Critical Issues</span>
              <div className="mt-4">
                <h3 className="text-2xl md:text-3xl font-extrabold text-rose-600 tracking-tight">142</h3>
                <p className="text-[10px] text-rose-500 font-semibold mt-1">High urgency dispatch</p>
              </div>
            </div>

            <div className="premium-card p-5 flex flex-col justify-between shadow-sm">
              <span className="text-[9px] text-[#6b7280] uppercase font-bold tracking-wider">Avg Resolution Time</span>
              <div className="mt-4">
                <h3 className="text-2xl md:text-3xl font-extrabold text-[#1f2937] tracking-tight">18.4h</h3>
                <p className="text-[10px] text-[#6b7280] font-semibold mt-1 flex items-center gap-0.5">
                  <Clock className="w-3.5 h-3.5 text-[#15803d]" />
                  -2.5h dispatch delay
                </p>
              </div>
            </div>

            <div className="premium-card p-5 flex flex-col justify-between shadow-sm col-span-2 md:col-span-1">
              <span className="text-[9px] text-[#6b7280] uppercase font-bold tracking-wider">Participation</span>
              <div className="mt-4">
                <h3 className="text-2xl md:text-3xl font-extrabold text-[#1f2937] tracking-tight">94.2%</h3>
                <p className="text-[10px] text-[#6b7280] font-semibold mt-1 flex items-center gap-0.5">
                  <Users className="w-3.5 h-3.5 text-[#15803d]" />
                  Active participation
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Separator line */}
        <hr className="border-black/5" />

        {/* Signature Metric Card: City Health Index */}
        <section className="premium-card p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#15803d]/5 border border-[#15803d]/10 text-[9px] font-bold text-[#15803d] uppercase">
              Signature AI Index
            </div>
            <h3 className="text-xl font-bold text-[#1f2937]" style={{ fontFamily: 'var(--font-family-heading)' }}>
              City Health Index
            </h3>
            <p className="text-xs text-[#6b7280] leading-relaxed">
              The City Health Index reflects ecosystem vitality. This calculated indicator evaluates on-time resolutions, critical backlogs, active communities, and average dispatch delays.
            </p>
          </div>
          
          <div className="flex items-center gap-5 shrink-0 bg-white/60 p-5 rounded-2xl border border-black/3">
            <div className="text-center">
              <span className="text-[10px] text-[#6b7280] uppercase font-bold block">Current Score</span>
              <div className="flex items-baseline gap-1 mt-1 justify-center">
                <span className="text-5xl font-black text-[#15803d]">87</span>
                <span className="text-sm text-[#6b7280]">/100</span>
              </div>
            </div>
            <div className="h-12 w-px bg-[#15803d]/10" />
            <div className="text-left">
              <span className="text-[10px] text-[#6b7280] uppercase font-bold block">Ecosystem Trend</span>
              <span className="text-sm font-bold text-[#15803d] mt-1.5 flex items-center gap-0.5">
                <TrendingUp className="w-4 h-4" />
                +4.2% this month
              </span>
            </div>
          </div>
        </section>

        {/* Separator line */}
        <hr className="border-black/5" />

        {/* Section 1: How CivicLens Works */}
        <section className="space-y-10">
          <div className="text-center max-w-md mx-auto space-y-2">
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#1f2937]" style={{ fontFamily: 'var(--font-family-heading)' }}>
              How CivicLens Works
            </h2>
            <p className="text-xs text-[#6b7280]">
              Four simple phases connecting citizen reporting with municipal resolution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="premium-card p-6 space-y-4 hover:-translate-y-1 transition-all duration-250 hover:shadow-md">
              <div className="w-10 h-10 rounded-xl bg-[#15803d]/5 border border-[#15803d]/10 flex items-center justify-center text-[#15803d]">
                <Camera className="w-5 h-5" />
              </div>
              <div className="text-left">
                <span className="text-[9px] font-mono text-[#6b7280] uppercase tracking-wider block font-bold">Phase 01</span>
                <h4 className="text-sm font-bold text-[#1f2937] mt-1">Image Capture</h4>
                <p className="text-xs text-[#6b7280] mt-2 leading-relaxed">
                  Snap or upload defect photos directly. Built-in telemetry captures GPS mapping variables.
                </p>
              </div>
            </div>

            <div className="premium-card p-6 space-y-4 hover:-translate-y-1 transition-all duration-250 hover:shadow-md">
              <div className="w-10 h-10 rounded-xl bg-[#15803d]/5 border border-[#15803d]/10 flex items-center justify-center text-[#15803d]">
                <Brain className="w-5 h-5" />
              </div>
              <div className="text-left">
                <span className="text-[9px] font-mono text-[#6b7280] uppercase tracking-wider block font-bold">Phase 02</span>
                <h4 className="text-sm font-bold text-[#1f2937] mt-1">AI Analysis</h4>
                <p className="text-xs text-[#6b7280] mt-2 leading-relaxed">
                  Computer vision runs structural sizing, checks duplicate registries, and scores urgency index.
                </p>
              </div>
            </div>

            <div className="premium-card p-6 space-y-4 hover:-translate-y-1 transition-all duration-250 hover:shadow-md">
              <div className="w-10 h-10 rounded-xl bg-[#15803d]/5 border border-[#15803d]/10 flex items-center justify-center text-[#15803d]">
                <Zap className="w-5 h-5" />
              </div>
              <div className="text-left">
                <span className="text-[9px] font-mono text-[#6b7280] uppercase tracking-wider block font-bold">Phase 03</span>
                <h4 className="text-sm font-bold text-[#1f2937] mt-1">Municipality Review</h4>
                <p className="text-xs text-[#6b7280] mt-2 leading-relaxed">
                  Work orders are generated autonomously and prioritized inside department command dashboards.
                </p>
              </div>
            </div>

            <div className="premium-card p-6 space-y-4 hover:-translate-y-1 transition-all duration-250 hover:shadow-md">
              <div className="w-10 h-10 rounded-xl bg-[#15803d]/5 border border-[#15803d]/10 flex items-center justify-center text-[#15803d]">
                <CheckCircle className="w-5 h-5" />
              </div>
              <div className="text-left">
                <span className="text-[9px] font-mono text-[#6b7280] uppercase tracking-wider block font-bold">Phase 04</span>
                <h4 className="text-sm font-bold text-[#1f2937] mt-1">Resolution Tracking</h4>
                <p className="text-xs text-[#6b7280] mt-2 leading-relaxed">
                  Repairs are verified on-site, logging closure and updating community safety records.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Separator line */}
        <hr className="border-black/5" />

        {/* Section 2: AI Intelligence Features */}
        <section className="space-y-8 bg-[#15803d]/5 border border-[#15803d]/10 p-8 rounded-2xl">
          <div className="max-w-md space-y-2 text-left">
            <h2 className="text-2xl font-extrabold text-[#1f2937]" style={{ fontFamily: 'var(--font-family-heading)' }}>
              AI Intelligence Features
            </h2>
            <p className="text-xs text-[#6b7280]">
              Advanced neural networks built to process and catalog infrastructure safety risks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/95 p-6 rounded-2xl border border-black/4 hover:shadow-sm hover:-translate-y-0.5 transition-all duration-250 text-left">
              <h4 className="text-sm font-bold text-[#1f2937] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#15803d]" />
                Computer Vision Detection
              </h4>
              <p className="text-xs text-[#6b7280] mt-2 leading-relaxed">
                YOLOv8 segmentations localize structural details (depth, width) in sub-50ms directly inside the upload preview.
              </p>
            </div>

            <div className="bg-white/95 p-6 rounded-2xl border border-black/4 hover:shadow-sm hover:-translate-y-0.5 transition-all duration-250 text-left">
              <h4 className="text-sm font-bold text-[#1f2937] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#15803d]" />
                Severity Assessment
              </h4>
              <p className="text-xs text-[#6b7280] mt-2 leading-relaxed">
                Automated regression algorithms index dimensions and contextual traffic indicators to score threat severity.
              </p>
            </div>

            <div className="bg-white/95 p-6 rounded-2xl border border-black/4 hover:shadow-sm hover:-translate-y-0.5 transition-all duration-250 text-left">
              <h4 className="text-sm font-bold text-[#1f2937] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#15803d]" />
                Duplicate Detection
              </h4>
              <p className="text-xs text-[#6b7280] mt-2 leading-relaxed">
                CLIP image encoding scans local zones to prevent duplicate work tickets for identical anomalies.
              </p>
            </div>
          </div>
        </section>

        {/* Separator line */}
        <hr className="border-black/5" />

        {/* Section 3: Interactive Map Preview */}
        <section className="premium-card p-6 md:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 text-left">
            <div>
              <h3 className="text-xl font-bold text-[#1f2937]" style={{ fontFamily: 'var(--font-family-heading)' }}>
                Explore the Geospatial Network
              </h3>
              <p className="text-xs text-[#6b7280] mt-1">
                Browse 50+ localized defects plotted with real-time severity markers.
              </p>
            </div>
            <Link 
              href="/city-map"
              className="px-5 py-2.5 bg-[#15803d]/10 hover:bg-[#15803d]/15 text-[#15803d] border border-[#15803d]/10 font-bold rounded-xl text-xs transition flex items-center gap-1.5"
            >
              Launch Live City Map
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Map view graphics overlay */}
          <div className="h-48 bg-[#f5f8f4]/60 border border-black/4 rounded-xl overflow-hidden relative flex items-center justify-center">
            {/* Custom visualizer outline */}
            <div className="absolute inset-0 opacity-10" style={{
              backgroundImage: 'radial-gradient(circle, #15803d 1px, transparent 1px)',
              backgroundSize: '16px 16px'
            }} />
            <div className="text-center z-10 space-y-1 bg-white/95 px-6 py-4 rounded-xl border border-black/5 shadow-sm max-w-xs">
              <MapIcon className="w-6 h-6 text-[#15803d] mx-auto" />
              <h4 className="text-xs font-bold text-[#1f2937]">Geospatial Projection Panel</h4>
              <p className="text-[10px] text-[#6b7280] leading-relaxed">
                Explore coordinates, density layers, and operational status filters.
              </p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
