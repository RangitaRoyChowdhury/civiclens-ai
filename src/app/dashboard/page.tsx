'use client';

import { useState, useMemo, useEffect } from 'react';
import {
  TrendingUp,
  Zap,
  ChevronUp,
  ChevronDown,
  Activity,
  AlertOctagon
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  AreaChart,
  Area
} from 'recharts';
import {
  priorityQueue,
  severityDistribution,
  monthlyTrends
} from '@/lib/mock-data';
import { Issue, IssueStatus } from '@/lib/types';

interface TooltipPayloadItem {
  name: string;
  value: string | number;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
}

const CustomTooltip = ({
  active,
  payload,
  label,
}: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-black/5 p-3 rounded-lg shadow-md text-xs space-y-1">
        <p className="font-bold text-[#1f2937]">{label}</p>

        {payload.map((item: TooltipPayloadItem, index: number) => (
          <p
            key={index}
            className="font-semibold text-[#15803d]"
          >
            {item.name}: {item.value}
          </p>
        ))}
      </div>
    );
  }

  return null;
};

export default function DashboardPage() {
  const [issuesList, setIssuesList] = useState<Issue[]>([]);
  const [sortField, setSortField] = useState<keyof Issue>('severity');
  const [sortAsc, setSortAsc] = useState<boolean>(false);

  useEffect(() => {
    async function fetchReports() {
      const res = await fetch('/api/reports');
      const json = await res.json();
      if (json.data) {
        setIssuesList(json.data);
      }
    }
    fetchReports();
  }, []);

  const handleSort = (field: keyof Issue) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  const sortedIssues = useMemo(() => {
    return [...issuesList].sort((a, b) => {
      const valA = a[sortField];
      const valB = b[sortField];

      if (typeof valA === 'string' && typeof valB === 'string') {
        return sortAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
      }
      if (typeof valA === 'number' && typeof valB === 'number') {
        return sortAsc ? valA - valB : valB - valA;
      }
      return 0;
    });
  }, [issuesList, sortField, sortAsc]);

  const getSeverityColor = (severity: number) => {
    if (severity >= 8) return 'text-rose-600 bg-rose-50 border-rose-100';
    if (severity >= 5) return 'text-amber-600 bg-amber-50 border-amber-100';
    return 'text-[#15803d] bg-[#15803d]/5 border-[#15803d]/10';
  };

  const getStatusBadge = (status: IssueStatus) => {
    switch (status) {
      case 'Critical':
        return 'badge-clean-rose';
      case 'Open':
        return 'badge-clean-blue';
      case 'In Progress':
        return 'badge-clean-amber';
      case 'Resolved':
        return 'badge-clean-sage';
      default:
        return 'badge-clean-sage';
    }
  };

  return (
    <div className="w-full space-y-8 animate-fade-in">
      
      {/* City Health Index & Operations Stats Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* City Health Index */}
        <div className="lg:col-span-5 premium-card p-6 flex flex-col justify-between border-l-4 border-l-[#15803d]">
          <div className="space-y-2">
            <span className="text-[10px] text-[#15803d] font-bold uppercase tracking-wider bg-[#15803d]/5 px-2.5 py-1 rounded-full border border-[#15803d]/10">
              City Health Score
            </span>
            <p className="text-xs text-[#6b7280] mt-2 leading-relaxed">
              Synthesized metric calculating incident recovery rates, open critical complaints, and dispatch SLA compliance.
            </p>
          </div>
          <div className="flex items-center gap-6 mt-4">
            <div className="flex items-baseline gap-1">
              <span className="text-5xl font-black text-[#15803d]">87</span>
              <span className="text-sm text-[#6b7280]">/100</span>
            </div>
            <div className="h-8 w-px bg-black/5" />
            <div>
              <span className="text-[9px] text-[#6b7280] uppercase block">Ecosystem Status</span>
              <span className="text-xs font-bold text-[#15803d] flex items-center gap-0.5">
                <TrendingUp className="w-3.5 h-3.5" />
                +4.2% active recovery
              </span>
            </div>
          </div>
        </div>

        {/* Operational Statistics */}
        <div className="lg:col-span-7 grid grid-cols-3 gap-4">
          <div className="bg-white/80 border border-black/5 p-5 rounded-2xl flex flex-col justify-between shadow-sm">
            <span className="text-[9px] text-[#6b7280] uppercase font-bold tracking-wider">Reports Logged</span>
            <div className="mt-4">
              <h3 className="text-2xl font-extrabold text-[#1f2937]">50</h3>
              <p className="text-[9px] text-[#15803d] font-semibold mt-1">Total active cases</p>
            </div>
          </div>

          <div className="bg-white/80 border border-black/5 p-5 rounded-2xl flex flex-col justify-between shadow-sm">
            <span className="text-[9px] text-[#6b7280] uppercase font-bold tracking-wider">Critical Queue</span>
            <div className="mt-4">
              <h3 className="text-2xl font-extrabold text-rose-600">8</h3>
              <p className="text-[9px] text-rose-500 font-semibold mt-1">Needs dispatch</p>
            </div>
          </div>

          <div className="bg-white/80 border border-black/5 p-5 rounded-2xl flex flex-col justify-between shadow-sm">
            <span className="text-[9px] text-[#6b7280] uppercase font-bold tracking-wider">Resolved SLA</span>
            <div className="mt-4">
              <h3 className="text-2xl font-extrabold text-[#15803d]">12</h3>
              <p className="text-[9px] text-[#6b7280] font-semibold mt-1">Verified resolutions</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Sortable Ledger, Priority Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Ledger (All 50, No pagination) */}
        <div className="lg:col-span-8 premium-card overflow-hidden flex flex-col max-h-[750px]">
          <div className="p-6 border-b border-black/5 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-[#1f2937]" style={{ fontFamily: 'var(--font-family-heading)' }}>
                Active Operations Ledger
              </h3>
              <p className="text-xs text-[#6b7280] mt-0.5">Showing all registered complaints. Click headers to sort.</p>
            </div>
            <span className="badge-clean badge-clean-sage text-[9px] px-2.5 py-0.5">Live Feed</span>
          </div>

          <div className="overflow-y-auto flex-1">
            <table className="clean-table">
              <thead>
                <tr>
                  <th onClick={() => handleSort('id')}>ID {sortField === 'id' && (sortAsc ? <ChevronUp className="inline w-3 h-3" /> : <ChevronDown className="inline w-3 h-3" />)}</th>
                  <th onClick={() => handleSort('category')}>Category {sortField === 'category' && (sortAsc ? <ChevronUp className="inline w-3 h-3" /> : <ChevronDown className="inline w-3 h-3" />)}</th>
                  <th onClick={() => handleSort('severity')}>Severity {sortField === 'severity' && (sortAsc ? <ChevronUp className="inline w-3 h-3" /> : <ChevronDown className="inline w-3 h-3" />)}</th>
                  <th onClick={() => handleSort('status')}>Status {sortField === 'status' && (sortAsc ? <ChevronUp className="inline w-3 h-3" /> : <ChevronDown className="inline w-3 h-3" />)}</th>
                  <th onClick={() => handleSort('priority_score')}>Priority {sortField === 'priority_score' && (sortAsc ? <ChevronUp className="inline w-3 h-3" /> : <ChevronDown className="inline w-3 h-3" />)}</th>
                  <th onClick={() => handleSort('location_name')}>Location {sortField === 'location_name' && (sortAsc ? <ChevronUp className="inline w-3 h-3" /> : <ChevronDown className="inline w-3 h-3" />)}</th>
                </tr>
              </thead>
              <tbody>
                {sortedIssues.map((issue) => (
                  <tr key={issue.id}>
                    <td className="font-mono font-bold text-[#1f2937]">{issue.id}</td>
                    <td className="font-semibold text-[#1f2937]">{issue.category}</td>
                    <td>
                      <span className={`px-2 py-0.5 rounded text-xs font-bold border ${getSeverityColor(issue.severity)}`}>
                        {issue.severity}
                      </span>
                    </td>
                    <td>
                      <span className={`badge-clean ${getStatusBadge(issue.status)} text-[10px]`}>
                        {issue.status}
                      </span>
                    </td>
                    <td className="font-bold text-[#1f2937]">{issue.priority_score}</td>
                    <td className="text-[#69707d] truncate max-w-35">{issue.location_name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Operational Priority Queue & Analytics */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Priority Queue */}
          <div className="premium-card p-6">
            <h3 className="text-sm font-bold text-[#1f2937] mb-4 flex items-center justify-between" style={{ fontFamily: 'var(--font-family-heading)' }}>
              <span className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#15803d]" />
                Operational Priority Queue
              </span>
              <span className="text-[9px] bg-rose-50 text-rose-600 border border-rose-100 px-2 py-0.5 rounded">High Severity</span>
            </h3>
            <div className="space-y-3">
              {priorityQueue.slice(0, 6).map((item) => (
                <div key={item.id} className="p-3 bg-white/50 border border-black/3 rounded-xl flex items-center justify-between hover:bg-[#f5f8f4] transition">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#1f2937]">{item.id}</span>
                      <span className="text-[9px] text-[#6b7280] bg-black/4 px-1.5 py-0.5 rounded">{item.category}</span>
                    </div>
                    <p className="text-[10px] text-[#6b7280] truncate max-w-[150px]">{item.location_name}</p>
                  </div>
                  <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded border border-rose-100">
                    Sev: {item.severity}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Issue Trends Chart */}
          <div className="premium-card p-6">
            <h3 className="text-sm font-bold text-[#1f2937] mb-4 flex items-center gap-2" style={{ fontFamily: 'var(--font-family-heading)' }}>
              <Activity className="w-4 h-4 text-[#15803d]" />
              Monthly Volume Trends
            </h3>
            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyTrends} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorReported" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#15803d" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#15803d" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" stroke="#6b7280" fontSize={9} tickLine={false} />
                  <YAxis stroke="#6b7280" fontSize={9} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="reported" name="Reported" stroke="#15803d" strokeWidth={1.5} fillOpacity={1} fill="url(#colorReported)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Severity Distribution Chart */}
          <div className="premium-card p-6">
            <h3 className="text-sm font-bold text-[#1f2937] mb-4 flex items-center gap-2" style={{ fontFamily: 'var(--font-family-heading)' }}>
              <AlertOctagon className="w-4 h-4 text-rose-500" />
              Severity Weights
            </h3>
            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={severityDistribution} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                  <XAxis dataKey="range" stroke="#6b7280" fontSize={9} tickLine={false} />
                  <YAxis stroke="#6b7280" fontSize={9} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="count" radius={[3, 3, 0, 0]} fill="#a7c58b" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
