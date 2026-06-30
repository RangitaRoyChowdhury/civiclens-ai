
Readme · MD
# CivicLens AI
 
**AI-powered civic issue reporting and prioritization platform for local governments.**
 
CivicLens AI helps municipal authorities identify, prioritize, and manage public infrastructure issues — potholes, broken streetlights, water leakage, garbage accumulation, and more — by combining citizen reporting, AI-assisted severity analysis, and a real-time operational dashboard.
 
---
 
## Table of Contents
 
- [Overview](#overview)
- [Problem Statement](#problem-statement)
- [Solution](#solution)
- [Screenshots](#screenshots)
- [Core Features](#core-features)
- [System Architecture](#system-architecture)
- [Tech Stack](#tech-stack)
- [Google Technologies Used](#google-technologies-used)
- [Project Status](#project-status)
- [Getting Started](#getting-started)
- [Roadmap](#roadmap)
- [Impact](#impact)
---
 
## Overview
 
Existing civic complaint systems are fragmented across phone calls, emails, social media, and government portals, with no intelligent way to triage what matters most. CivicLens AI centralizes reporting and uses AI to score the severity of each issue, so cities can focus resources on the problems that matter most, first.
 
## Problem Statement
 
- High reporting friction for citizens
- No centralized visibility into civic issues
- Manual, slow triaging of complaints
- No intelligent prioritization mechanism
- Delayed response to high-impact issues
- Poor data-driven decision making
- Limited transparency into resolution status
## Solution
 
CivicLens AI provides an end-to-end civic issue management workflow:
 
1. Citizens report issues through a simple interface
2. Reports are stored in a centralized cloud database
3. AI assesses issue severity and urgency
4. Critical incidents are automatically prioritized
5. Authorities get a real-time operational dashboard
6. Trends and severity distributions are visualized
7. The platform lays the foundation for future smart-city integrations
---
 
## Screenshots
 
### Landing Page
![Landing Page](./screenshots/Landing-page.png)
 
### Citizen Reporting Page
![Report Page](./screenshots/report.png)
 
### Operational Dashboard / Map View
![Dashboard Map](./screenshots/maps.png)
 
 
---
 
## Core Features
 
### 1. Citizen Reporting Portal
Citizens submit issues with category, description, location, severity, and timestamp. Supported categories include potholes, water leakage, garbage accumulation, broken streetlights, road damage, and public safety concerns.
 
### 2. AI-Assisted Severity Analysis
Integrated with **Google Gemini** to evaluate description context, urgency indicators, public safety impact, and infrastructure impact — generating a severity score used to auto-prioritize reports.
 
### 3. Operational Dashboard
- **Active Operations Ledger** — sortable table of report ID, category, severity, status, priority score, and location
- **Priority Queue** — surfaces the highest-priority incidents needing immediate attention
- **City Health Score** — a single metric combining open issue count, resolution rate, critical incident volume, and response performance
- **Monthly Trend Analysis** — visualizes complaint volume and reporting patterns over time
- **Severity Distribution Analytics** — breakdown of low/medium/high priority complaints
### 4. Geospatial Awareness
Each report stores latitude/longitude, laying the groundwork for GIS integration, heatmaps, and smart dispatch.
 
---
 
## System Architecture
 
```
Citizen Report
      ↓
Next.js Frontend
      ↓
API Layer
      ↓
Supabase Database
      ↓
AI Analysis (Gemini)
      ↓
Operational Dashboard
      ↓
Municipal Decision Making
```
 
---
 
## Tech Stack
 
| Layer | Technology |
|---|---|
| Frontend | Next.js, React, TypeScript, Tailwind CSS |
| Backend | Next.js API Routes |
| Database | Supabase (PostgreSQL) |
| AI | Google Gemini API |
| Data Visualization | Recharts |
| Deployment | Vercel-compatible |
 
## Google Technologies Used
 
**Google Gemini** powers natural language understanding, severity assessment, complaint analysis, and priority generation — enabling intelligent evaluation of civic reports beyond simple keyword matching. Planned future uses include report summarization, duplicate detection, resolution recommendations, and predictive maintenance insights.
 
---
 
## Project Status
 
### ✅ Fully Implemented
- Frontend: landing page, reporting page, dashboard page, navigation
- Database: Supabase integration, report storage, API connectivity
- Backend: API routes, database insertion, report retrieval
- Dashboard: operational ledger, priority queue, trend visualizations, severity analytics
### 🚧 In Progress
**AI Severity Scoring** — Gemini integration is being wired into the report submission pipeline:
 
```
Report Submission → Gemini Analysis → Severity Score Generation → Database Storage → Dashboard Prioritization
```
 
---
 
## Getting Started
 
```bash
# Clone the repository
git clone https://github.com/RangitaRoyChowdhury/civiclens-ai.git
cd civiclens-ai
 
# Install dependencies
npm install
 
# Configure environment variables
cp .env.example .env.local
# Add your Supabase and Gemini API credentials to .env.local
 
# Run the development server
npm run dev
```
 
Visit `http://localhost:3000` to view the app.
 
### Required Environment Variables
 
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
GEMINI_API_KEY=
```
 
---
 
## Roadmap
 
- [ ] Smart duplicate detection for repeated complaints
- [ ] Image-based analysis via Gemini Vision (potholes, road damage, garbage overflow)
- [ ] Interactive GIS mapping and heatmaps
- [ ] Predictive infrastructure maintenance using historical data
- [ ] Government workflow / ticketing system integration
- [ ] Real-time citizen notifications (acceptance, status, resolution)
- [ ] Resource optimization for maintenance crew dispatch
---
 
## Impact
 
CivicLens AI transforms civic issue management from a reactive, manual process into a proactive, data-driven workflow — helping local governments respond faster, allocate resources more effectively, improve infrastructure maintenance, increase transparency, and build citizen trust.
 
---