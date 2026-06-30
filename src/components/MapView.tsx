'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import { Issue } from '@/lib/types';

interface MapViewProps {
  issues: Issue[];
  viewMode: 'pins' | 'heatmap';
}

export default function MapView({ issues, viewMode }: MapViewProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-full h-full bg-[#f5f8f4] flex items-center justify-center border border-black/[0.05] rounded-2xl animate-pulse">
        <span className="text-xs text-[#6b7280]">Initializing geospatial visualizer...</span>
      </div>
    );
  }

  const getSeverityColor = (severity: number) => {
    if (severity >= 7) return '#f43f5e'; // Rose (High)
    if (severity >= 4) return '#f59e0b'; // Amber (Medium)
    return '#4e7a4d'; // Forest Green (Low)
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'Critical': return 'badge-clean-rose';
      case 'Open': return 'badge-clean-blue';
      case 'In Progress': return 'badge-clean-amber';
      case 'Resolved': return 'badge-clean-sage';
      default: return 'badge-clean-blue';
    }
  };

  return (
    <MapContainer
      center={[22.5726, 88.3639]}
      zoom={13}
      style={{ height: '100%', width: '100%', borderRadius: '16px' }}
      zoomControl={false}
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
      />

      {issues.map((issue) => {
        const severityColor = getSeverityColor(issue.severity);

        if (viewMode === 'heatmap') {
          const radius = issue.severity * 3.5 + 10;
          const opacity = 0.12 + (issue.severity / 10) * 0.18;

          return (
            <g key={`heatmap-${issue.id}`}>
              <CircleMarker
                center={[issue.latitude, issue.longitude]}
                radius={radius}
                pathOptions={{
                  fillColor: severityColor,
                  fillOpacity: opacity,
                  stroke: false,
                }}
              />
              <CircleMarker
                center={[issue.latitude, issue.longitude]}
                radius={3.5}
                pathOptions={{
                  fillColor: severityColor,
                  fillOpacity: 0.95,
                  color: '#ffffff',
                  weight: 1,
                  opacity: 0.9,
                }}
              >
                <Popup className="custom-popup">
                  <div className="p-1 space-y-3 w-64 text-[#1f2937]">
                    <div className="flex items-center justify-between border-b border-black/[0.05] pb-2">
                      <span className="text-xs font-bold text-[#1f2937]">{issue.id}</span>
                      <span className={`badge-clean ${getStatusBadgeClass(issue.status)} text-[9px] py-0.5 px-1.5`}>
                        {issue.status}
                      </span>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#1f2937] tracking-tight" style={{ fontFamily: 'var(--font-family-heading)' }}>
                        {issue.category}
                      </h4>
                      <p className="text-[10px] text-[#6b7280] mt-0.5">{issue.location_name}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-[#6b7280]">Severity</span>
                      <div className="flex-1 severity-bar bg-black/[0.04]">
                        <div
                          className="severity-fill"
                          style={{
                            width: `${issue.severity * 10}%`,
                            backgroundColor: severityColor,
                          }}
                        />
                      </div>
                      <span className="text-xs font-bold text-[#1f2937]">{issue.severity}/10</span>
                    </div>
                    <p className="text-xs text-[#6b7280] leading-relaxed border-t border-black/[0.03] pt-2">
                      {issue.description}
                    </p>
                    <div className="flex justify-between items-center text-[9px] text-[#6b7280]/60 pt-1">
                      <span>Ref: CL-INSP-{issue.id.split('-')[1]}</span>
                      <span>{new Date(issue.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                </Popup>
              </CircleMarker>
            </g>
          );
        }

        return (
          <CircleMarker
            key={`pin-${issue.id}`}
            center={[issue.latitude, issue.longitude]}
            radius={issue.status === 'Critical' ? 8 : 6.5}
            pathOptions={{
              fillColor: severityColor,
              fillOpacity: 0.85,
              color: '#ffffff',
              weight: 1.5,
              opacity: 0.95,
            }}
          >
            <Popup className="custom-popup">
              <div className="p-1 space-y-3 w-64 text-[#1f2937]">
                <div className="flex items-center justify-between border-b border-black/[0.05] pb-2">
                  <span className="text-xs font-bold text-[#1f2937]">{issue.id}</span>
                  <span className={`badge-clean ${getStatusBadgeClass(issue.status)} text-[9px] py-0.5 px-1.5`}>
                    {issue.status}
                  </span>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1f2937] tracking-tight" style={{ fontFamily: 'var(--font-family-heading)' }}>
                    {issue.category}
                  </h4>
                  <p className="text-[10px] text-[#6b7280] mt-0.5">{issue.location_name}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-[#6b7280]">Severity</span>
                  <div className="flex-1 severity-bar bg-black/[0.04]">
                    <div
                      className="severity-fill"
                      style={{
                        width: `${issue.severity * 10}%`,
                        backgroundColor: severityColor,
                      }}
                    />
                  </div>
                  <span className="text-xs font-bold text-[#1f2937]">{issue.severity}/10</span>
                </div>
                <p className="text-xs text-[#6b7280] leading-relaxed border-t border-black/[0.03] pt-2">
                  {issue.description}
                </p>
                <div className="flex justify-between items-center text-[9px] text-[#6b7280]/60 pt-1">
                  <span>Ref: CL-INSP-{issue.id.split('-')[1]}</span>
                  <span>{new Date(issue.created_at).toLocaleDateString()}</span>
                </div>
              </div>
            </Popup>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}
