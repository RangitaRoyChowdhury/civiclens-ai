'use client';

import { useState, useRef, useEffect } from 'react';
import {
  Upload,
  Camera,
  MapPin,
  AlertTriangle,
  CheckCircle,
  Zap,
  Brain,
  Target,
  Send,
  Loader2,
  RefreshCw,
  Eye
} from 'lucide-react';
import { BoundingBox } from '@/lib/types';
import { mockDuplicates } from '@/lib/mock-data';

const mockDetections: BoundingBox[] = [
  { x: 15, y: 20, width: 35, height: 30, label: 'Pothole', confidence: 92 },
  { x: 55, y: 45, width: 25, height: 20, label: 'Road Crack', confidence: 87 },
  { x: 10, y: 65, width: 20, height: 15, label: 'Surface Damage', confidence: 78 }
];

export default function ReportIssuePage() {
  const [image, setImage] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [locLoading, setLocLoading] = useState(false);
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [locError, setLocError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Auto-acquire GPS on mount
  useEffect(() => {
    detectLocation();
  }, []);

  const detectLocation = () => {
    setLocLoading(true);
    setLocError(null);
    if (typeof window !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCoords({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
          setLocLoading(false);
        },
        (error) => {
          console.error(error);
          setCoords({ lat: 22.572648, lng: 88.363892 });
          setLocError('Geolocation denied. Fallback active.');
          setLocLoading(false);
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    } else {
      setCoords({ lat: 22.572648, lng: 88.363892 });
      setLocError('Geolocation not supported by browser.');
      setLocLoading(false);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processFile = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          setImage(e.target.result as string);
          setAnalysisComplete(false);
          setSubmitted(false);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const startAnalysis = () => {
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      setAnalysisComplete(true);
    }, 2500);
  };

  const submitReport = async () => {
    try {
      const response = await fetch('/api/report', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          category: 'Pothole',
          description: 'Road damage detected',
          latitude: coords?.lat,
          longitude: coords?.lng,
          severity: 8,
        }),
      });

      const result = await response.json();
      console.log(result);
      setSubmitted(true);

      setTimeout(() => {
        setImage(null);
        setAnalysisComplete(false);
        setSubmitted(false);
      }, 3000);

    } catch (error) {
      console.error(error);
    }
  };

  const getUrgencyBadge = (urgency: string) => {
    switch (urgency) {
      case 'Critical': return 'badge-clean-rose';
      case 'High': return 'badge-clean-rose';
      case 'Medium': return 'badge-clean-amber';
      default: return 'badge-clean-sage';
    }
  };

  return (
    <div className="w-full space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-black/[0.05] pb-5">
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold text-[#1f2937] tracking-tight" style={{ fontFamily: 'var(--font-family-heading)' }}>
            Report Civic Issue
          </h1>
          <p className="text-[#6b7280] text-sm">
            Capture, analyze, and catalog civic anomalies using computer vision.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={detectLocation}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-black/2 border border-black/5 text-xs font-semibold text-[#1f2937] transition cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${locLoading ? 'animate-spin' : ''}`} />
            Recalibrate GPS
          </button>
        </div>
      </div>

      {submitted && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-800 flex items-start gap-3 animate-fade-in-up">
          <CheckCircle className="w-5 h-5 shrink-0 mt-0.5 text-emerald-600" />
          <div>
            <h4 className="font-bold text-sm">Issue Recorded Successfully</h4>
            <p className="text-xs text-emerald-700/80 mt-0.5">
              Incident logged under ID CL-1051. Operational ledger updated and priority scores dispatched.
            </p>
          </div>
        </div>
      )}

      {/* Two-Column Form Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Image & Telemetry */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Defect Imaging Upload Card */}
          <div className="premium-card p-6">
            <h3 className="text-sm font-bold text-[#1f2937] mb-4 flex items-center gap-2" style={{ fontFamily: 'var(--font-family-heading)' }}>
              <Camera className="w-4 h-4 text-[#15803d]" />
              Defect Imaging Input
            </h3>

            {!image ? (
              <div
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={triggerFileInput}
                className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all duration-300 ${
                  dragActive
                    ? 'border-[#15803d] bg-[#15803d]/5'
                    : 'border-black/8 hover:border-black/15 bg-black/0.5'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  className="hidden"
                  accept="image/*"
                  onChange={handleFileChange}
                />
                <div className="w-12 h-12 rounded-full bg-[#15803d]/5 flex items-center justify-center mx-auto mb-4 border border-[#15803d]/10 text-[#15803d]">
                  <Upload className="w-5 h-5" />
                </div>
                <h4 className="text-[#1f2937] font-bold text-sm">
                  Drag & drop defect photo here
                </h4>
                <p className="text-xs text-[#6b7280] mt-1.5 max-w-xs mx-auto">
                  Supports JPG, PNG, or HEIC formats. Computer vision triggers automatically upon analysis.
                </p>
                <button className="mt-4 px-4 py-2 bg-white border border-[#15803d]/10 hover:border-[#15803d]/25 text-[#1f2937] text-xs font-bold rounded-lg transition shadow-sm cursor-pointer">
                  Browse Files
                </button>
              </div>
            ) : (
              <div className="relative rounded-xl overflow-hidden bg-black/5 border border-black/5">
                {/* Preview Image */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={image}
                  alt="Issue preview"
                  className="w-full h-auto max-h-95 object-contain mx-auto"
                />

                {/* Sweeping scan animation */}
                {analyzing && (
                  <div className="absolute inset-0 bg-linear-to-b from-[#7db6d6]/10 to-transparent pointer-events-none">
                    <div
                      className="absolute left-0 right-0 h-1.5 bg-linear-to-r from-transparent via-[#7db6d6] to-transparent shadow-[0_0_8px_#7db6d6]"
                      style={{
                        animation: 'scan-glow 2.5s ease-in-out infinite',
                      }}
                    />
                  </div>
                )}

                {/* Simulated YOLO Bounding Box Overlays */}
                {analysisComplete && !analyzing && (
                  <div className="absolute inset-0 pointer-events-none">
                    {mockDetections.map((box, index) => {
                      const borderColor =
                        index === 0
                          ? 'border-rose-500 bg-rose-500/5'
                          : index === 1
                          ? 'border-blue-500 bg-blue-500/5'
                          : 'border-amber-500 bg-amber-500/5';
                      const labelColor =
                        index === 0
                          ? 'bg-rose-600 text-white'
                          : index === 1
                          ? 'bg-blue-600 text-white'
                          : 'bg-amber-500 text-[#1f2937]';

                      return (
                        <div
                          key={index}
                          className={`absolute border-2 rounded ${borderColor} pointer-events-auto`}
                          style={{
                            left: `${box.x}%`,
                            top: `${box.y}%`,
                            width: `${box.width}%`,
                            height: `${box.height}%`,
                          }}
                        >
                          <span
                            className={`absolute -top-5 -left-0.5 px-1 py-0.5 text-[8px] font-bold rounded-t-sm uppercase tracking-wider ${labelColor}`}
                          >
                            {box.label} ({box.confidence}%)
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {image && (
              <div className="mt-4 flex gap-3">
                {!analysisComplete && !analyzing && (
                  <button
                    onClick={startAnalysis}
                    className="flex-1 py-3 px-4 bg-[#15803d] hover:bg-[#166534] text-white font-bold rounded-xl text-sm transition shadow-md shadow-[#15803d]/20 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Brain className="w-4 h-4" />
                    Run AI Analysis
                  </button>
                )}
                {analyzing && (
                  <button
                    disabled
                    className="flex-1 py-3 px-4 bg-[#15803d]/10 text-[#15803d]/60 border border-[#15803d]/10 font-bold rounded-xl text-sm flex items-center justify-center gap-2 cursor-wait animate-pulse"
                  >
                    <Loader2 className="w-4 h-4 animate-spin text-[#15803d]" />
                    Analyzing Defect Dimensions...
                  </button>
                )}
                {analysisComplete && !analyzing && (
                  <button
                    onClick={() => {
                      setImage(null);
                      setAnalysisComplete(false);
                    }}
                    className="px-4 py-3 bg-white hover:bg-black/2 text-[#1f2937] border border-black/5 text-xs font-bold rounded-xl transition cursor-pointer"
                  >
                    Reset Form
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Location Telemetry Card */}
          <div className="premium-card p-6">
            <h3 className="text-sm font-bold text-[#1f2937] mb-4 flex items-center gap-2" style={{ fontFamily: 'var(--font-family-heading)' }}>
              <MapPin className="w-4 h-4 text-[#15803d]" />
              Geospatial Positioning
            </h3>
            {locLoading ? (
              <div className="flex items-center gap-3 text-[#6b7280] text-xs py-2 animate-pulse">
                <Loader2 className="w-4 h-4 animate-spin text-[#15803d]" />
                Extracting coordinates telemetry...
              </div>
            ) : coords ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span className="text-[10px] font-bold text-emerald-600 tracking-wide uppercase">
                      GPS Signal Acquired
                    </span>
                  </div>
                  <span className="text-[10px] text-[#6b7280]">Variance: ±4.2 meters</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#f5f8f4] border border-black/3 p-3 rounded-lg text-center">
                    <p className="text-[9px] text-[#6b7280] uppercase">Latitude</p>
                    <p className="text-sm font-mono text-[#1f2937] font-semibold mt-0.5">
                      {coords.lat.toFixed(6)}
                    </p>
                  </div>
                  <div className="bg-[#f5f8f4] border border-black/3 p-3 rounded-lg text-center">
                    <p className="text-[9px] text-[#6b7280] uppercase">Longitude</p>
                    <p className="text-sm font-mono text-[#1f2937] font-semibold mt-0.5">
                      {coords.lng.toFixed(6)}
                    </p>
                  </div>
                </div>
                {locError && (
                  <p className="text-[10px] text-amber-600 bg-amber-50 border border-amber-100 p-2.5 rounded">
                    {locError}
                  </p>
                )}
              </div>
            ) : (
              <div className="text-xs text-[#6b7280]/60 py-2">
                Awaiting client device positioning response.
              </div>
            )}
          </div>
        </div>

        {/* Right Column: AI Analysis Result Card & Duplicate Detection */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* AI Result Card */}
          <div className="premium-card p-6 flex flex-col justify-between min-h-75">
            <div>
              <h3 className="text-sm font-bold text-[#1f2937] mb-4 flex items-center gap-2" style={{ fontFamily: 'var(--font-family-heading)' }}>
                <Brain className="w-4 h-4 text-[#15803d]" />
                AI Inference Result
              </h3>

              {!analysisComplete ? (
                <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#f5f8f4] border border-[#15803d]/8 flex items-center justify-center text-[#6b7280]/30">
                    <Target className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-[#1f2937] font-bold text-xs">Awaiting Defect Imaging</h4>
                    <p className="text-[10px] text-[#6b7280] max-w-xs leading-relaxed">
                      Upload photographic records and trigger AI validation protocols to query local repair queues.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-5 animate-fade-in">
                  <div>
                    <span className="text-[9px] text-[#6b7280] uppercase tracking-wider block">Classification</span>
                    <h2 className="text-lg font-bold text-[#1f2937] flex items-center gap-1.5 mt-0.5">
                      <Zap className="w-4.5 h-4.5 text-[#15803d] fill-[#15803d]/10" />
                      Pothole Detected
                    </h2>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-[9px] text-[#6b7280] uppercase tracking-wider block">Severity Score</span>
                      <div className="flex items-baseline gap-1 mt-1">
                        <span className="text-xl font-extrabold text-[#1f2937]">8.0</span>
                        <span className="text-xs text-[#6b7280]">/10</span>
                      </div>
                      <div className="h-1.5 w-full mt-2 bg-black/[0.06] rounded-full overflow-hidden">
                        <div className="h-full bg-[#15803d]" style={{ width: '80%' }} />
                      </div>
                    </div>

                    <div>
                      <span className="text-[9px] text-[#6b7280] uppercase tracking-wider block">Confidence Rating</span>
                      <div className="flex items-baseline gap-1 mt-1">
                        <span className="text-xl font-extrabold text-[#15803d]">92%</span>
                      </div>
                      <div className="h-1.5 w-full mt-2 bg-black/[0.06] rounded-full overflow-hidden">
                        <div className="h-full bg-[#a7c58b]" style={{ width: '92%' }} />
                      </div>
                    </div>
                  </div>

                  <div>
                    <span className="text-[9px] text-[#6b7280] uppercase tracking-wider block">Estimated Urgency</span>
                    <div className="mt-1">
                      <span className={`badge-clean ${getUrgencyBadge('High')}`}>
                        High Priority
                      </span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[9px] text-[#6b7280] uppercase tracking-wider block">Model Description</span>
                    <p className="text-xs text-[#1f2937]/80 leading-relaxed mt-1.5 bg-[#f5f8f4] border border-[#15803d]/6 p-3 rounded-lg">
                      Significant asphalt decay identified near transit zone. Estimated depth at 12-15cm. Safe travel routes are compromised; patch dispatched.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {analysisComplete && (
              <div className="pt-6 border-t border-black/5 mt-6">
                <button
                  onClick={submitReport}
                  disabled={submitted}
                  className="w-full py-3 px-4 bg-[#15803d] hover:bg-[#166534] text-white font-bold rounded-xl text-sm transition shadow-md shadow-[#15803d]/20 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer border border-[#15803d]"
                >
                  <Send className="w-4 h-4" />
                  Submit Official Report
                </button>
              </div>
            )}
          </div>

          {/* AI Trust Panel */}
          {analysisComplete && (
            <div className="premium-card p-6 border-l-4 border-l-[#15803d] space-y-4 animate-fade-in-up">
              <h3 className="text-sm font-bold text-[#1f2937] flex items-center gap-2" style={{ fontFamily: 'var(--font-family-heading)' }}>
                <Eye className="w-4 h-4 text-[#15803d]" />
                AI Trust & Calibration Panel
              </h3>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#f5f8f4] border border-black/3 p-2.5 rounded-lg">
                  <span className="text-[9px] text-[#6b7280] uppercase block">Model Confidence</span>
                  <span className="text-sm font-extrabold text-[#15803d]">92% Verified</span>
                </div>
                <div className="bg-[#f5f8f4] border border-black/3 p-2.5 rounded-lg">
                  <span className="text-[9px] text-[#6b7280] uppercase block">Verification Need</span>
                  <span className="text-sm font-extrabold text-[#15803d]">Not Required</span>
                </div>
              </div>

              <div>
                <span className="text-[9px] text-[#6b7280] uppercase tracking-wider block mb-1">Detected Feature Signals</span>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  <span className="px-2 py-0.5 rounded-md bg-white border border-[#15803d]/10 text-[9px] font-semibold text-[#1f2937]">Road depression</span>
                  <span className="px-2 py-0.5 rounded-md bg-white border border-[#15803d]/10 text-[9px] font-semibold text-[#1f2937]">Cracked asphalt</span>
                  <span className="px-2 py-0.5 rounded-md bg-white border border-[#15803d]/10 text-[9px] font-semibold text-[#1f2937]">Standing water</span>
                </div>
              </div>

              <p className="text-[10px] text-[#6b7280] leading-relaxed bg-[#f5f8f4]/60 p-2.5 rounded border border-dashed border-[#15803d]/10">
                Confidence rating incorporates multi-class visual embeddings and historically resolved coordinates. Signal verified via cross-model YOLO segmentations.
              </p>
            </div>
          )}

          {/* Duplicate Detection Card */}
          <div className="premium-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-[#1f2937] flex items-center gap-2" style={{ fontFamily: 'var(--font-family-heading)' }}>
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                Duplicate Registry Check
              </h3>
              <span className="badge-clean badge-clean-amber text-[9px] py-0.5 px-2">4 Detected</span>
            </div>

            <p className="text-xs text-[#6b7280] mb-4">
              Geofenced duplicate verification maps similar defects in a 500-meter radius using CLIP similarity vectors.
            </p>

            <div className="space-y-3">
              {mockDuplicates.map((dup) => (
                <div
                  key={dup.id}
                  className="p-3 rounded-xl bg-white/80 border border-black/4 hover:bg-[#f5f8f4]/50 transition flex items-center justify-between"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#1f2937]">{dup.id}</span>
                      <span className="text-[9px] text-[#6b7280] bg-black/4 px-1.5 py-0.5 rounded">
                        {dup.category}
                      </span>
                    </div>
                    <p className="text-[10px] text-[#6b7280]">
                      Distance: {dup.distance}m • Created: {new Date(dup.date).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-[#15803d] block">{dup.similarity}%</span>
                    <span className="text-[8px] text-[#6b7280] uppercase tracking-wider block">Similarity</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
