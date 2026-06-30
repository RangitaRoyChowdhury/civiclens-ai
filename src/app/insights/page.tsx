'use client';

import {
  Brain,
  TrendingUp,
  Activity,
  Layers,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip
} from 'recharts';
import {
  mockWorkOrders,
  riskZones
} from '@/lib/mock-data';

export default function InsightsPage() {

  // Custom tooltips for Recharts
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white border border-black/[0.05] p-3 rounded-lg shadow-md text-xs space-y-1">
          <p className="font-bold text-[#1f2937]">{label}</p>
          {payload.map((item: any, index: number) => (
            <p key={index} className="font-semibold text-[#15803d]">
              {item.name}: {item.value}%
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  // Mock forecasted index trend data for charts
  const forecastData = [
    { month: 'Jun', health: 87 },
    { month: 'Jul', health: 89 },
    { month: 'Aug', health: 91 },
    { month: 'Sep', health: 90 },
    { month: 'Oct', health: 93 },
    { month: 'Nov', health: 95 },
  ];

  return (
    <div className="w-full space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-black/[0.05] pb-5">
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold text-[#1f2937] tracking-tight" style={{ fontFamily: 'var(--font-family-heading)' }}>
            Civic Insights & Forecasts
          </h1>
          <p className="text-[#6b7280] text-sm">
            Strategic decision support, predictive risk mapping, and machine learning infrastructure reports.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-[#15803d]/5 border border-[#15803d]/10 py-1.5 px-3 rounded-full text-xs font-bold text-[#15803d]">
          <Brain className="w-3.5 h-3.5" />
          <span>Strategic View</span>
        </div>
      </div>

      {/* Hero: City Health Index & Health Forecast */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* City Health Index */}
        <div className="lg:col-span-5 premium-card p-6 flex flex-col justify-between border-l-4 border-l-[#15803d]">
          <div className="space-y-2">
            <span className="text-[10px] text-[#15803d] font-bold uppercase tracking-wider bg-[#15803d]/5 px-2.5 py-1 rounded-full border border-[#15803d]/10">
              City Health Score
            </span>
            <p className="text-xs text-[#6b7280] mt-3 leading-relaxed">
              Calculated dynamically using aggregate recovery indices, open priority cases, public telemetry participation, and response SLA deadlines.
            </p>
          </div>
          <div className="flex items-center gap-6 mt-6">
            <div className="flex items-baseline gap-1">
              <span className="text-5xl font-black text-[#15803d]">87</span>
              <span className="text-sm text-[#6b7280]">/100</span>
            </div>
            <div className="h-8 w-px bg-black/[0.05]" />
            <div>
              <span className="text-[9px] text-[#6b7280] uppercase block">Ecosystem Status</span>
              <span className="text-xs font-bold text-[#15803d] flex items-center gap-0.5">
                <TrendingUp className="w-3.5 h-3.5" />
                +4.2% active recovery
              </span>
            </div>
          </div>
        </div>

        {/* City Health Index Forecast Chart */}
        <div className="lg:col-span-7 premium-card p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-[#1f2937]" style={{ fontFamily: 'var(--font-family-heading)' }}>
                6-Month City Health Forecast
              </h3>
              <p className="text-[10px] text-[#6b7280] mt-0.5">AI projection modeling future ecosystem recovery</p>
            </div>
            <span className="badge-clean badge-clean-sage text-[9px]">92% Model Confidence</span>
          </div>

          <div className="h-36 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={forecastData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#15803d" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#15803d" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#6b7280" fontSize={9} tickLine={false} />
                <YAxis stroke="#6b7280" fontSize={9} tickLine={false} domain={[70, 100]} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="health" name="Forecast Score" stroke="#15803d" strokeWidth={1.5} fillOpacity={1} fill="url(#colorForecast)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Two Column Layout below */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: AI recommended actions, District Comparisons */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* AI Recommended Actions */}
          <div className="premium-card p-6 bg-white/95">
            <h3 className="text-sm font-bold text-[#1f2937] mb-4 flex items-center gap-2" style={{ fontFamily: 'var(--font-family-heading)' }}>
              <Brain className="w-4 h-4 text-[#15803d]" />
              AI Recommended Actions (Decision Support)
            </h3>
            <p className="text-xs text-[#6b7280] mb-4">
              Structured department instructions compiled via LLMs from localized image metadata.
            </p>

            <div className="space-y-4">
              {mockWorkOrders.map((wo) => (
                <div key={wo.issueId} className="bg-[#f5f8f4]/60 border border-black/[0.04] p-4 rounded-xl space-y-3">
                  <div className="flex items-center justify-between border-b border-black/[0.05] pb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#1f2937]">{wo.issueId}</span>
                      <span className="text-[9px] text-[#6b7280] bg-black/[0.04] px-1.5 py-0.5 rounded font-mono">{wo.category}</span>
                    </div>
                    <span className="badge-clean badge-clean-rose text-[9px]">
                      {wo.riskLevel} Risk
                    </span>
                  </div>

                  <div>
                    <span className="text-[9px] text-[#6b7280] uppercase block">Location Coordinates</span>
                    <p className="text-xs font-semibold text-[#1f2937] mt-0.5">{wo.location}</p>
                  </div>

                  <div className="bg-white border border-[#15803d]/10 p-3 rounded-lg">
                    <span className="text-[9px] text-[#15803d] uppercase font-bold">Autonomous Recommendations</span>
                    <p className="text-xs text-[#1f2937]/90 mt-1 leading-relaxed">{wo.recommendedAction}</p>
                  </div>

                  <p className="text-[10px] text-[#6b7280] leading-relaxed">
                    <span className="font-bold text-[#1f2937]">Impact assessment:</span> {wo.estimatedImpact}
                  </p>

                  <div className="grid grid-cols-2 gap-3 text-[10px] border-t border-black/[0.04] pt-2.5 text-[#6b7280]">
                    <div>
                      <span>SLA Deadline:</span> <span className="font-bold text-[#1f2937]">{wo.deadline}</span>
                    </div>
                    <div>
                      <span>Assigned Crew:</span> <span className="font-bold text-[#1f2937]">{wo.assignedTeam}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* District comparisons */}
          <div className="premium-card p-6">
            <h3 className="text-sm font-bold text-[#1f2937] mb-4 flex items-center gap-2" style={{ fontFamily: 'var(--font-family-heading)' }}>
              <Layers className="w-4 h-4 text-[#15803d]" />
              District Health Comparison Matrix
            </h3>
            <p className="text-xs text-[#6b7280] mb-4">
              Geographic metrics evaluated across active administrative boundaries.
            </p>

            <div className="overflow-x-auto">
              <table className="clean-table">
                <thead>
                  <tr>
                    <th>District Zone</th>
                    <th>Incidents Logged</th>
                    <th>SLA Completion</th>
                    <th>Participation</th>
                    <th>Health Rating</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-black/[0.02]">
                    <td className="font-semibold text-[#1f2937]">Salt Lake Sec V</td>
                    <td>14 active</td>
                    <td>94.2%</td>
                    <td>High</td>
                    <td className="font-bold text-[#15803d]">88 / 100</td>
                  </tr>
                  <tr className="border-b border-black/[0.02]">
                    <td className="font-semibold text-[#1f2937]">Park Street</td>
                    <td>9 active</td>
                    <td>91.5%</td>
                    <td>Medium</td>
                    <td className="font-bold text-[#15803d]">84 / 100</td>
                  </tr>
                  <tr className="border-b border-black/[0.02]">
                    <td className="font-semibold text-[#1f2937]">Gariahat</td>
                    <td>7 active</td>
                    <td>89.1%</td>
                    <td>High</td>
                    <td className="font-bold text-amber-600">79 / 100</td>
                  </tr>
                  <tr className="border-b border-black/[0.02]">
                    <td className="font-semibold text-[#1f2937]">Behala</td>
                    <td>6 active</td>
                    <td>82.4%</td>
                    <td>Low</td>
                    <td className="font-bold text-rose-600">68 / 100</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Right Column: Predictive Risks, Emerging Hotspots */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Predictive Infrastructure Risks */}
          <div className="premium-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-[#1f2937] flex items-center gap-2" style={{ fontFamily: 'var(--font-family-heading)' }}>
                <TrendingUp className="w-4 h-4 text-[#15803d]" />
                Infrastructure Risks
              </h3>
              <span className="text-[9px] font-bold text-[#15803d] bg-[#15803d]/5 border border-[#15803d]/10 px-2 py-0.5 rounded uppercase">
                AI Forecast
              </span>
            </div>
            <p className="text-xs text-[#6b7280] mb-4">
              Aggregated defect probability indexes mapping pipeline vulnerability zones.
            </p>

            <div className="space-y-4">
              {riskZones.map((zone) => (
                <div key={zone.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#1f2937] font-semibold">{zone.name.split(' — ')[1] || zone.name}</span>
                    <span className="font-bold text-[#1f2937]">{zone.risk}% Risk</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-1.5 bg-black/[0.04] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${zone.risk}%`,
                          backgroundColor: zone.risk >= 75 ? '#f43f5e' : zone.risk >= 60 ? '#f59e0b' : '#15803d'
                        }}
                      />
                    </div>
                    {zone.trend === 'increasing' ? (
                      <ArrowUpRight className="w-3.5 h-3.5 text-rose-500 flex-shrink-0" />
                    ) : zone.trend === 'decreasing' ? (
                      <ArrowDownRight className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                    ) : (
                      <Activity className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                    )}
                  </div>
                  <p className="text-[9px] text-[#6b7280]/60">{zone.issueCount} historic defects detected near segment.</p>
                </div>
              ))}
            </div>
          </div>

          {/* Emerging Hotspots */}
          <div className="premium-card p-6">
            <h3 className="text-sm font-bold text-[#1f2937] mb-4" style={{ fontFamily: 'var(--font-family-heading)' }}>
              Emerging Hotspots
            </h3>
            <p className="text-xs text-[#6b7280] mb-4">
              Density sectors showing accelerated incident reports in the past 7 days.
            </p>
            <div className="space-y-3">
              <div className="p-3 bg-rose-50/50 border border-rose-100 rounded-xl flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-rose-800">Salt Lake Sector I</h4>
                  <p className="text-[10px] text-rose-700/80 mt-0.5">Pothole clusters +180% acceleration</p>
                </div>
                <span className="badge-clean badge-clean-rose text-[9px]">High Alert</span>
              </div>
              <div className="p-3 bg-amber-50/50 border border-amber-100 rounded-xl flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-amber-800">Behala Bypass Road</h4>
                  <p className="text-[10px] text-amber-700/80 mt-0.5">Water leakage cases +110% density</p>
                </div>
                <span className="badge-clean badge-clean-amber text-[9px]">Moderate</span>
              </div>
            </div>
          </div>

          {/* Community Engagement Metrics */}
          <div className="premium-card p-6 space-y-3">
            <h3 className="text-sm font-bold text-[#1f2937]" style={{ fontFamily: 'var(--font-family-heading)' }}>
              Engagement Analysis
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-[#6b7280]">Verification Rate:</span>
                <span className="font-bold text-[#1f2937]">94.2%</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-[#6b7280]">Photo Metadata Capture:</span>
                <span className="font-bold text-[#1f2937]">98.7%</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-[#6b7280]">Duplicate Intercept Ratio:</span>
                <span className="font-bold text-[#1f2937]">87% SLA</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
