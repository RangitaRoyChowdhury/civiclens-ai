'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import Link from 'next/link';

interface DemoMarker {
  id: number;
  lat: number;
  lng: number;
  name: string;
  location: string;
  status: 'Resolved' | 'In Progress' | 'Urgent';
  time: string;
  confidence: number;
}

const demoMarkers: DemoMarker[] = [
  { id: 1, lat: 22.5786, lng: 88.3759, name: 'Pothole Repair', location: 'Salt Lake Sec V', status: 'Resolved', time: '2h ago', confidence: 94 },
  { id: 2, lat: 22.5696, lng: 88.3609, name: 'Streetlight Out', location: 'Park Street', status: 'In Progress', time: '10m ago', confidence: 89 },
  { id: 3, lat: 22.5826, lng: 88.3539, name: 'Water Leakage', location: 'MG Road Junction', status: 'Urgent', time: 'Just now', confidence: 92 },
  { id: 4, lat: 22.5616, lng: 88.3689, name: 'Garbage Dump', location: 'New Town Block A', status: 'Resolved', time: '1h ago', confidence: 95 },
];

export default function HeroMap() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-full h-full bg-[#f5f8f4] flex items-center justify-center border border-black/[0.05] rounded-2xl animate-pulse">
        <span className="text-xs text-[#6b7280]">Loading City Map Telemetry...</span>
      </div>
    );
  }

  const getMarkerColor = (status: 'Resolved' | 'In Progress' | 'Urgent') => {
    switch (status) {
      case 'Resolved': return '#22C55E'; // Green
      case 'In Progress': return '#F97316'; // Orange
      case 'Urgent': return '#EF4444'; // Red
    }
  };

  const getStatusBadge = (status: 'Resolved' | 'In Progress' | 'Urgent') => {
    switch (status) {
      case 'Resolved': return 'bg-green-50 text-green-700 border border-green-200';
      case 'In Progress': return 'bg-orange-50 text-orange-700 border border-orange-200';
      case 'Urgent': return 'bg-red-50 text-red-700 border border-red-200';
    }
  };

  return (
    <MapContainer
      center={[22.5726, 88.3639]}
      zoom={13}
      style={{ height: '100%', width: '100%', borderRadius: '16px' }}
      zoomControl={false}
      scrollWheelZoom={false}
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      {demoMarkers.map((marker) => (
        <CircleMarker
          key={marker.id}
          center={[marker.lat, marker.lng]}
          radius={7}
          pathOptions={{
            fillColor: getMarkerColor(marker.status),
            fillOpacity: 0.85,
            color: '#ffffff',
            weight: 1.5,
            opacity: 0.95,
          }}
        >
          <Popup className="custom-popup">
            <div className="p-1 space-y-2.5 w-56 text-[#1f2937]">
              <div className="flex items-center justify-between border-b border-black/[0.05] pb-1.5">
                <span className="text-[10px] font-mono text-[#6b7280]">{marker.time}</span>
                <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${getStatusBadge(marker.status)}`}>
                  {marker.status}
                </span>
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#1f2937] leading-tight" style={{ fontFamily: 'var(--font-family-heading)' }}>
                  {marker.name}
                </h4>
                <p className="text-[10px] text-[#6b7280] mt-0.5">{marker.location}</p>
              </div>
              <div className="flex items-center justify-between text-[10px] text-[#6b7280] bg-black/[0.02] p-1.5 rounded-md">
                <span>AI Confidence:</span>
                <span className="font-bold text-[#4e7a4d]">{marker.confidence}%</span>
              </div>
              <Link
                href="/city-map"
                className="block text-center w-full py-1.5 bg-[#4e7a4d] hover:bg-[#3d603c] text-white font-bold rounded-lg text-[10px] transition"
              >
                View Details
              </Link>
            </div>
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
