'use client';

import {
  Upload,
  Scan,
  Tags,
  Gauge,
  GitBranch,
  Zap,
  LayoutDashboard,
  Cpu,
  Brain,
  Database,
  Globe,
  Server,
  Target,
  CheckCircle
} from 'lucide-react';

const steps = [
  {
    num: 1,
    title: 'Image Upload & Telemetry Parsing',
    icon: Upload,
    purpose: 'Accept high-resolution photo feeds and extract GPS coordinate metadata.',
    input: 'Camera upload stream / Image binary + EXIF headers',
    output: 'Pixel buffer + Geolocation (Lat, Lng coords)',
    confidence: '100% telemetry resolution',
    latency: '85ms execution delay',
    color: 'text-[#15803d] bg-[#15803d]/5 border-[#15803d]/10'
  },
  {
    num: 2,
    title: 'YOLO Object Detection (Defect Localization)',
    icon: Scan,
    purpose: 'Parse and identify coordinate bounding boxes locating the defect structures.',
    input: '640x640 parsed RGB pixel buffer',
    output: 'Bounding coordinates arrays [X, Y, W, H]',
    confidence: '94.2% mean Average Precision (mAP)',
    latency: '42ms inference delay',
    color: 'text-blue-600 bg-blue-50 border-blue-100'
  },
  {
    num: 3,
    title: 'Multi-class Issue Classification',
    icon: Tags,
    purpose: 'Categorize defect type matching department dispatch requirements.',
    input: 'Normalized defect image crops',
    output: 'Softmax probabilities list per category',
    confidence: '95.8% top-1 accuracy',
    latency: '24ms evaluation delay',
    color: 'text-violet-600 bg-violet-50 border-violet-100'
  },
  {
    num: 4,
    title: 'CLIP Similarity Search (Vector Embeddings)',
    icon: GitBranch,
    purpose: 'Project the image content into a multi-modal vector space for comparing similarity.',
    input: 'Pre-processed defect crop binary',
    output: '512-dimension floating vector array',
    confidence: '91% embedding clustering precision',
    latency: '110ms vector generation',
    color: 'text-[#7db6d6] bg-[#7db6d6]/10 border-[#7db6d6]/20'
  },
  {
    num: 5,
    title: 'Duplicate Registry Scan',
    icon: Target,
    purpose: 'Scan active district nodes in a 500m geofence radius to intercept duplicate dispatches.',
    input: 'Current vector + Lat, Lng coords vs SQL DB',
    output: 'Similarity score array, duplicate match flag',
    confidence: '87% duplicate intercept rate',
    latency: '60ms PostgreSQL indexing',
    color: 'text-amber-600 bg-amber-50 border-amber-100'
  },
  {
    num: 6,
    title: 'Severity & Dimensional Estimation',
    icon: Gauge,
    purpose: 'Determine the physical sizing details of the anomaly to grade structural hazard.',
    input: 'Pixel segment count + depth map approximation',
    output: 'Severity index (integer 1-10)',
    confidence: '±1.2 severity variance margins',
    latency: '135ms processing delay',
    color: 'text-rose-600 bg-rose-50 border-rose-100'
  },
  {
    num: 7,
    title: 'Ensembled Priority Indexing',
    icon: Zap,
    purpose: 'Calculate the Civic Priority Index (CPI) based on severity, density, and public risk.',
    input: 'Severity index + traffic density indicators',
    output: 'Civic Priority Index (decimal score 1-10)',
    confidence: 'Weighted ensemble verification',
    latency: '15ms calculation delay',
    color: 'text-indigo-600 bg-indigo-50 border-indigo-100'
  },
  {
    num: 8,
    title: 'Municipality Dispatch & Work Order Synthesis',
    icon: LayoutDashboard,
    purpose: 'Compile and format detailed work instructions to dispatch appropriate crew units.',
    input: 'CPI + Category + GPS coordinates + context details',
    output: 'Structured work order card JSON payload',
    confidence: 'LLM context verification active',
    latency: '1.2s LLM generation delay',
    color: 'text-pink-600 bg-pink-50 border-pink-100'
  }
];

const techStack = [
  {
    name: 'YOLOv8',
    role: 'Computer Vision Core',
    icon: Scan,
    color: 'bg-white border-black/[0.05] text-[#15803d]',
    bullets: [
      'Real-time anomaly segmentation',
      'High accuracy localization layers',
      'Sub-50ms CPU inference metrics'
    ]
  },
  {
    name: 'CLIP Embeddings',
    role: 'Cross-modal Semantics',
    icon: GitBranch,
    color: 'bg-white border-black/[0.05] text-[#15803d]',
    bullets: [
      'Multi-modal feature projecting',
      'Zero-shot verification checks',
      'Minimizes duplicate dispatches'
    ]
  },
  {
    name: 'PostgreSql pgvector',
    role: 'Vector Database Engine',
    icon: Database,
    color: 'bg-white border-black/[0.05] text-[#15803d]',
    bullets: [
      'Sub-10ms vector search indexes',
      'Geospatial boundary querying',
      'Secure Row-Level policies'
    ]
  },
  {
    name: 'Leaflet Mapping',
    role: 'Geospatial Projection',
    icon: Globe,
    color: 'bg-white border-black/[0.05] text-[#15803d]',
    bullets: [
      'Responsive canvas rendering',
      'Light tile cluster mapping',
      'Flexible overlay layer filters'
    ]
  },
  {
    name: 'LLM Pipeline',
    role: 'Action Synthesis',
    icon: Brain,
    color: 'bg-white border-black/[0.05] text-[#15803d]',
    bullets: [
      'Autonomous work orders draft',
      'Department assignment sorting',
      'Safety guideline generation'
    ]
  },
  {
    name: 'Next.js App Router',
    role: 'Platform Host',
    icon: Server,
    color: 'bg-white border-black/[0.05] text-[#15803d]',
    bullets: [
      'Static page pre-rendering',
      'Bypasses SSR window anomalies',
      'Highly responsive UI grids'
    ]
  }
];

export default function AIPipelinePage() {
  return (
    <div className="w-full space-y-12 animate-fade-in">
      
      {/* Hero */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="badge-clean badge-clean-sage text-[10px] uppercase font-bold tracking-wider px-3 py-1">
          Technical Architecture
        </span>
        <h1 
          className="text-4xl font-extrabold text-[#1f2937] tracking-tight"
          style={{ fontFamily: 'var(--font-family-heading)' }}
        >
          How Our AI Works
        </h1>
        <p className="text-[#6b7280] text-sm leading-relaxed max-w-2xl mx-auto">
          Technical specifications covering the model interfaces, inference networks, vector indices, and LLM synthesis nodes.
        </p>
      </div>

      {/* SLA Performance metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="premium-card p-5 text-center space-y-1">
          <p className="text-2xl font-black text-[#15803d]">94.2%</p>
          <p className="text-[9px] text-[#6b7280] uppercase font-bold tracking-wider">Detection Precision</p>
        </div>
        <div className="premium-card p-5 text-center space-y-1">
          <p className="text-2xl font-black text-[#15803d]">1.2s</p>
          <p className="text-[9px] text-[#6b7280] uppercase font-bold tracking-wider">Mean Pipeline Latency</p>
        </div>
        <div className="premium-card p-5 text-center space-y-1">
          <p className="text-2xl font-black text-[#15803d]">87%</p>
          <p className="text-[9px] text-[#6b7280] uppercase font-bold tracking-wider">Duplicate Prevention</p>
        </div>
        <div className="premium-card p-5 text-center space-y-1">
          <p className="text-2xl font-black text-[#15803d]">99.9%</p>
          <p className="text-[9px] text-[#6b7280] uppercase font-bold tracking-wider">Service Availability</p>
        </div>
      </div>

      {/* Model Spec Card */}
      <div className="premium-card p-6">
        <h3 className="text-sm font-bold text-[#1f2937] mb-4 flex items-center gap-2" style={{ fontFamily: 'var(--font-family-heading)' }}>
          <Cpu className="w-4 h-4 text-[#15803d]" />
          Model Specification: Defect Classifier v4.2
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
          <div className="bg-[#f5f8f4] border border-black/4 p-3 rounded-lg text-center shadow-sm">
            <span className="text-[9px] text-[#6b7280] uppercase block">Input Matrix</span>
            <span className="text-xs font-mono font-bold text-[#1f2937]">640x640 RGB</span>
          </div>
          <div className="text-center text-[#6b7280] font-bold">→</div>
          <div className="bg-[#f5f8f4] border border-black/4 p-3 rounded-lg text-center shadow-sm">
            <span className="text-[9px] text-[#6b7280] uppercase block">Feature Extractor</span>
            <span className="text-xs font-mono font-bold text-[#1f2937]">CSPDarknet53</span>
          </div>
          <div className="text-center text-[#6b7280] font-bold">→</div>
          <div className="bg-[#f5f8f4] border border-black/4 p-3 rounded-lg text-center shadow-sm">
            <span className="text-[9px] text-[#6b7280] uppercase block">Predictions Output</span>
            <span className="text-xs font-mono font-bold text-[#1f2937]">[Class, Coordinates]</span>
          </div>
        </div>
      </div>

      {/* Architectural Timeline flow */}
      <div className="space-y-8">
        <h2 className="text-2xl font-extrabold text-[#1f2937] text-center tracking-tight" style={{ fontFamily: 'var(--font-family-heading)' }}>
          Autonomous Pipeline Stages
        </h2>
        <div className="max-w-2xl mx-auto flex flex-col items-center">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={idx} className="w-full flex flex-col items-center">
                <div className="w-full premium-card p-6 flex items-start gap-4 hover:scale-[1.01] transition-all">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${step.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] font-bold text-[#15803d] tracking-wide uppercase font-mono">Stage 0{step.num}</span>
                        <h4 className="text-sm font-bold text-[#1f2937]">{step.title}</h4>
                      </div>
                      <span className="text-[9px] font-mono text-[#6b7280]">{step.latency}</span>
                    </div>
                    <p className="text-xs text-[#6b7280] leading-relaxed">{step.purpose}</p>
                    <div className="grid grid-cols-2 gap-4 text-[10px] bg-[#f5f8f4] border border-black/3 p-2.5 rounded-lg text-[#1f2937]">
                      <div>
                        <span className="text-[#6b7280] block text-[8px] uppercase">Input Data</span>
                        <span className="font-semibold block mt-0.5">{step.input}</span>
                      </div>
                      <div>
                        <span className="text-[#6b7280] block text-[8px] uppercase">Output Payload</span>
                        <span className="font-semibold block mt-0.5">{step.output}</span>
                      </div>
                    </div>
                    <div className="text-[9px] text-[#15803d] font-bold flex items-center gap-1">
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>{step.confidence}</span>
                    </div>
                  </div>
                </div>
                {idx !== steps.length - 1 && (
                  <div className="w-0.5 h-8 bg-gradient-to-b from-[#15803d] to-transparent my-2" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Tech stack grid */}
      <div className="space-y-6">
        <h2 className="text-2xl font-extrabold text-[#1f2937] text-center tracking-tight" style={{ fontFamily: 'var(--font-family-heading)' }}>
          Core Infrastructure Components
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {techStack.map((tech, idx) => {
            const Icon = tech.icon;
            return (
              <div key={idx} className="premium-card p-6 hover:scale-[1.02] duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-lg bg-[#f5f8f4] border border-black/4 flex items-center justify-center text-[#15803d]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1f2937]" style={{ fontFamily: 'var(--font-family-heading)' }}>{tech.name}</h4>
                    <span className="text-[10px] text-[#6b7280] font-medium block">{tech.role}</span>
                  </div>
                </div>
                <ul className="space-y-2 text-xs text-[#6b7280]">
                  {tech.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-[#15803d]" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      {/* Separator line */}
      <hr className="border-black/[0.05]" />

    </div>
  );
}
