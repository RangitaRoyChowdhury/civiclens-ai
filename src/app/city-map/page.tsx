'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import {
  Map as MapIcon,
  Filter,
  Eye,
  Flame,
  AlertCircle,
  CheckCircle,
  MapPin
} from 'lucide-react';
import { mockIssues } from '@/lib/mock-data';

// Dynamic import of map component to bypass SSR references
const MapView = dynamic(() => import('@/components/MapView'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[500px] bg-white border border-black/[0.05] rounded-2xl flex flex-col items-center justify-center space-y-4 shadow-sm animate-pulse">
      <div className="w-10 h-10 rounded-full border-2 border-t-[#15803d] border-black/[0.05] animate-spin" />
      <span className="text-xs text-[#6b7280] font-medium">Projecting live city mapping canvas...</span>
    </div>
  ),
});

export default function CityMapPage() {
  const [viewMode, setViewMode] = useState<'pins' | 'heatmap'>('pins');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [minSeverity, setMinSeverity] = useState<number>(1);
  const [selectedStatus, setSelectedStatus] = useState<string>('All');

  const categories = ['All', 'Pothole', 'Garbage Dump', 'Broken Streetlight', 'Road Crack', 'Water Leakage'];
  const statuses = ['All', 'Open', 'In Progress', 'Resolved', 'Critical'];

  // Filter coordinates registry
  const filteredIssues = mockIssues.filter((issue) => {
    const matchesCategory = selectedCategory === 'All' || issue.category === selectedCategory;
    const matchesSeverity = issue.severity >= minSeverity;
    const matchesStatus = selectedStatus === 'All' || issue.status === selectedStatus;
    return matchesCategory && matchesSeverity && matchesStatus;
  });

  const totalIssues = filteredIssues.length;
  const criticalIssues = filteredIssues.filter(i => i.status === 'Critical' || i.severity >= 8).length;
  const openIssues = filteredIssues.filter(i => i.status === 'Open').length;
  const resolvedIssues = filteredIssues.filter(i => i.status === 'Resolved').length;

  return (
    <div className="w-full space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-black/[0.05] pb-5">
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold text-[#1f2937] tracking-tight" style={{ fontFamily: 'var(--font-family-heading)' }}>
            City Intelligence Map
          </h1>
          <p className="text-[#6b7280] text-sm">
            Analyzing 50+ live reports with active severity weighting and hotspot clustering.
          </p>
        </div>

        {/* View Switch Tabs */}
        <div className="flex bg-white/80 backdrop-blur-sm border border-black/[0.05] p-1 rounded-xl w-fit shadow-sm">
          <button
            onClick={() => setViewMode('pins')}
            className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              viewMode === 'pins'
                ? 'bg-[#15803d] text-white shadow-sm'
                : 'text-[#6b7280] hover:text-[#1f2937] hover:bg-black/[0.02]'
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            Pins View
          </button>
          <button
            onClick={() => setViewMode('heatmap')}
            className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              viewMode === 'heatmap'
                ? 'bg-[#15803d] text-white shadow-sm'
                : 'text-[#6b7280] hover:text-[#1f2937] hover:bg-black/[0.02]'
            }`}
          >
            <Flame className="w-3.5 h-3.5" />
            Heatmap Layer
          </button>
        </div>
      </div>

      {/* Primary Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Floating Filters Card */}
        <div className="lg:col-span-4 premium-card p-6 space-y-6">
          <h3 className="text-sm font-bold text-[#1f2937] flex items-center gap-2" style={{ fontFamily: 'var(--font-family-heading)' }}>
            <Filter className="w-4 h-4 text-[#15803d]" />
            Geospatial Filters
          </h3>

          <div className="space-y-4">
            <div>
              <label className="text-[9px] text-[#6b7280] uppercase tracking-wider block mb-1.5 font-bold">
                Incident Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full bg-white border border-black/[0.08] hover:border-black/[0.15] text-xs text-[#1f2937] font-semibold rounded-xl px-3 py-2.5 outline-none transition focus:border-[#15803d]"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[9px] text-[#6b7280] uppercase tracking-wider block mb-1.5 font-bold">
                Operational Status
              </label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full bg-white border border-black/[0.08] hover:border-black/[0.15] text-xs text-[#1f2937] font-semibold rounded-xl px-3 py-2.5 outline-none transition focus:border-[#15803d]"
              >
                {statuses.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-[9px] text-[#6b7280] uppercase tracking-wider block font-bold">
                  Minimum Severity Threshold
                </label>
                <span className="text-xs font-bold text-[#15803d]">{minSeverity}+</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={minSeverity}
                onChange={(e) => setMinSeverity(parseInt(e.target.value))}
                className="w-full accent-[#15803d] bg-black/[0.06] h-1.5 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-[8px] text-[#6b7280]/60 mt-1 font-mono">
                <span>1 (Low)</span>
                <span>5 (Medium)</span>
                <span>10 (Severe)</span>
              </div>
            </div>
          </div>

          {/* Map Legend */}
          <div className="pt-4 border-t border-black/[0.05] space-y-3">
            <h4 className="text-[9px] text-[#6b7280] uppercase tracking-wider font-bold">Map Legend</h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-[#6b7280] font-semibold">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#f43f5e]" /> Critical (Severity 7+)
                </span>
                <span className="font-bold text-[#1f2937]">{filteredIssues.filter(i => i.severity >= 7).length}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-[#6b7280] font-semibold">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]" /> Moderate (Severity 4-6)
                </span>
                <span className="font-bold text-[#1f2937]">{filteredIssues.filter(i => i.severity >= 4 && i.severity < 7).length}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-[#6b7280] font-semibold">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#15803d]" /> Routine (Severity 1-3)
                </span>
                <span className="font-bold text-[#1f2937]">{filteredIssues.filter(i => i.severity < 4).length}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Map Canvas & Metrics */}
        <div className="lg:col-span-8 space-y-6">
          {/* Quick Metrics Row (Consistent Widths, Aligned to Grid) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white/80 border border-black/[0.04] p-4 rounded-xl flex items-center gap-3 shadow-sm">
              <div className="w-9 h-9 rounded-lg bg-[#15803d]/5 border border-[#15803d]/10 flex items-center justify-center text-[#15803d] shrink-0">
                <MapIcon className="w-4 h-4" />
              </div>
              <div className="truncate">
                <p className="text-[9px] text-[#6b7280] uppercase font-bold tracking-wider truncate">Visible Cases</p>
                <p className="text-base font-extrabold text-[#1f2937] mt-0.5">{totalIssues}</p>
              </div>
            </div>

            <div className="bg-white/80 border border-black/[0.04] p-4 rounded-xl flex items-center gap-3 shadow-sm">
              <div className="w-9 h-9 rounded-lg bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 shrink-0">
                <AlertCircle className="w-4 h-4" />
              </div>
              <div className="truncate">
                <p className="text-[9px] text-[#6b7280] uppercase font-bold tracking-wider truncate">Critical Threat</p>
                <p className="text-base font-extrabold text-[#1f2937] mt-0.5">{criticalIssues}</p>
              </div>
            </div>

            <div className="bg-white/80 border border-black/[0.04] p-4 rounded-xl flex items-center gap-3 shadow-sm">
              <div className="w-9 h-9 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 shrink-0">
                <Eye className="w-4 h-4" />
              </div>
              <div className="truncate">
                <p className="text-[9px] text-[#6b7280] uppercase font-bold tracking-wider truncate">Open Dispatch</p>
                <p className="text-base font-extrabold text-[#1f2937] mt-0.5">{openIssues}</p>
              </div>
            </div>

            <div className="bg-white/80 border border-black/[0.04] p-4 rounded-xl flex items-center gap-3 shadow-sm">
              <div className="w-9 h-9 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                <CheckCircle className="w-4 h-4" />
              </div>
              <div className="truncate">
                <p className="text-[9px] text-[#6b7280] uppercase font-bold tracking-wider truncate">Resolved SLA</p>
                <p className="text-base font-extrabold text-[#1f2937] mt-0.5">{resolvedIssues}</p>
              </div>
            </div>
          </div>

          {/* Map canvas */}
          <div className="h-[520px] rounded-2xl overflow-hidden border border-black/[0.06] shadow-sm relative bg-white">
            <MapView issues={filteredIssues} viewMode={viewMode} />
          </div>
        </div>

      </div>
    </div>
  );
}
