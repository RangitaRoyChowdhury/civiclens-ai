import { Issue, IssueCategory, IssueStatus, DuplicateReport, RiskZone, WorkOrder } from './types';

// Kolkata, India coordinates as base
const BASE_LAT = 22.5726;
const BASE_LNG = 88.3639;

function randomOffset(range: number): number {
  return (Math.random() - 0.5) * range * 2;
}

function randomDate(daysBack: number): string {
  const date = new Date();
  date.setDate(date.getDate() - Math.floor(Math.random() * daysBack));
  return date.toISOString();
}

const streetNames = [
  'Park Street', 'MG Road', 'Salt Lake Sector V', 'New Town', 'Ballygunge',
  'Gariahat', 'Jadavpur', 'Behala', 'Tollygunge', 'Alipore',
  'Esplanade', 'Sealdah', 'Howrah Bridge', 'Dum Dum', 'Barrackpore',
  'Lake Town', 'Rajarhat', 'Kalighat', 'Bhowanipore', 'Entally',
  'College Street', 'Shyambazar', 'Bagbazar', 'Sovabazar', 'Ultadanga',
  'Kasba', 'Garia', 'Narendrapur', 'Sonarpur', 'Baruipur',
  'Ward 12', 'Ward 15', 'Ward 8', 'Ward 22', 'Ward 31',
  'Ward 45', 'Ward 53', 'Ward 67', 'Ward 74', 'Ward 88',
  'Sector 1', 'Sector 3', 'Sector 5', 'Block A', 'Block C',
  'Main Road', 'Ring Road', 'NH-16 Junction', 'Bypass Rd', 'Central Ave'
];

const descriptions: Record<IssueCategory, string[]> = {
  'Pothole': [
    'Large pothole on main carriageway causing traffic disruption. Approximate diameter 60cm, depth 15cm.',
    'Deep pothole near intersection with exposed aggregate. Risk of vehicle damage and accidents.',
    'Multiple potholes spanning 3m stretch. Road surface severely deteriorated after monsoon.',
    'Pothole forming at drainage joint. Water accumulation worsening damage daily.',
    'Critical pothole on bus route. Multiple tire damage reports from commuters.',
  ],
  'Garbage Dump': [
    'Unauthorized garbage accumulation blocking pedestrian pathway. Mixed waste including plastic and organic.',
    'Overflowing municipal waste bin. Waste scattered across 5m radius area.',
    'Construction debris dumped on public land. Contains hazardous materials requiring special handling.',
    'Open garbage dump attracting stray animals. Health hazard for nearby residential area.',
    'Waste accumulation near storm drain. Risk of drainage blockage during rain.',
  ],
  'Broken Streetlight': [
    'Street light non-functional for past 2 weeks. Dark zone creating safety hazard for pedestrians.',
    'LED panel damaged. Flickering light causing visibility issues for motorists.',
    'Complete pole damage from vehicle collision. Exposed wiring presents electrocution risk.',
    'Multiple street lights out in residential block. Area completely dark after sunset.',
    'Street light timing malfunction. Light remains off during night hours.',
  ],
  'Road Crack': [
    'Longitudinal crack extending 8m along road edge. Width increasing, suggesting subsurface issues.',
    'Alligator cracking pattern indicating base failure. Requires full-depth repair.',
    'Transverse crack across full road width. Water infiltration causing further deterioration.',
    'Block cracking in parking area. Surface may collapse under heavy vehicle load.',
    'Reflective cracking on recently overlaid surface. Underlying structural issue unresolved.',
  ],
  'Water Leakage': [
    'Underground pipe leak flooding road surface. Estimated flow rate: 200 liters/hour.',
    'Fire hydrant leak creating slippery conditions. Continuous water flow for 3+ days.',
    'Sewage overflow from manhole. Contaminated water spreading to adjacent properties.',
    'Water main break causing low pressure in residential area. Road surface undermined.',
    'Leaking valve at junction box. Clean water being wasted continuously.',
  ],
  'Graffiti': [
    'Extensive vandalism on heritage building wall. Paint damage to protected surface.',
    'Offensive graffiti near school zone. Requires immediate removal for community standards.',
  ],
  'Fallen Tree': [
    'Large tree fallen across road blocking both lanes. Power lines entangled in branches.',
    'Partially uprooted tree leaning on building. Imminent collapse risk during wind.',
  ],
  'Damaged Sidewalk': [
    'Broken concrete slabs creating trip hazard. ADA accessibility completely compromised.',
    'Tree root displacement causing 10cm elevation change. Multiple pedestrian injuries reported.',
  ],
};

const categories: IssueCategory[] = [
  'Pothole', 'Pothole', 'Pothole', 'Pothole', 'Pothole',
  'Pothole', 'Pothole', 'Pothole', 'Pothole', 'Pothole',
  'Pothole', 'Pothole', 'Pothole', 'Pothole', 'Pothole',
  'Pothole', 'Pothole', 'Pothole', 'Pothole', 'Pothole',
  'Garbage Dump', 'Garbage Dump', 'Garbage Dump', 'Garbage Dump', 'Garbage Dump',
  'Garbage Dump', 'Garbage Dump', 'Garbage Dump', 'Garbage Dump', 'Garbage Dump',
  'Broken Streetlight', 'Broken Streetlight', 'Broken Streetlight', 'Broken Streetlight',
  'Broken Streetlight', 'Broken Streetlight', 'Broken Streetlight', 'Broken Streetlight',
  'Road Crack', 'Road Crack', 'Road Crack', 'Road Crack',
  'Road Crack', 'Road Crack', 'Road Crack',
  'Water Leakage', 'Water Leakage', 'Water Leakage', 'Water Leakage', 'Water Leakage',
];

const statuses: IssueStatus[] = ['Open', 'In Progress', 'Resolved', 'Critical'];

export const mockIssues: Issue[] = categories.map((category, index) => {
  const severity = Math.floor(Math.random() * 10) + 1;
  const confidence = Math.floor(Math.random() * 20) + 80;
  const status = index < 8 ? 'Critical' as IssueStatus :
    index < 20 ? 'Open' as IssueStatus :
    index < 35 ? statuses[Math.floor(Math.random() * 3)] :
    statuses[Math.floor(Math.random() * 4)];
  const descList = descriptions[category];
  const description = descList[index % descList.length];
  const priorityScore = Math.round((severity * 0.6 + (confidence / 10) * 0.4) * 10) / 10;

  return {
    id: `CL-${String(1001 + index)}`,
    image_url: `/placeholder-${category.toLowerCase().replace(/ /g, '-')}.jpg`,
    category,
    severity: Math.min(severity + (status === 'Critical' ? 2 : 0), 10),
    confidence,
    latitude: BASE_LAT + randomOffset(0.04),
    longitude: BASE_LNG + randomOffset(0.05),
    status,
    description,
    priority_score: priorityScore,
    created_at: randomDate(60),
    location_name: streetNames[index % streetNames.length],
  };
});

// Sort by severity descending for priority queue
export const priorityQueue = [...mockIssues]
  .sort((a, b) => b.severity - a.severity)
  .slice(0, 10);

export const mockDuplicates: DuplicateReport[] = [
  { id: 'CL-0987', category: 'Pothole', distance: 73, similarity: 89, date: '2026-06-20' },
  { id: 'CL-0954', category: 'Pothole', distance: 142, similarity: 76, date: '2026-06-18' },
  { id: 'CL-0921', category: 'Road Crack', distance: 215, similarity: 71, date: '2026-06-15' },
  { id: 'CL-0898', category: 'Pothole', distance: 340, similarity: 64, date: '2026-06-12' },
];

export const riskZones: RiskZone[] = [
  { name: 'Zone A — Salt Lake', risk: 84, trend: 'increasing', issueCount: 14 },
  { name: 'Zone B — Park Street', risk: 71, trend: 'stable', issueCount: 9 },
  { name: 'Zone C — Gariahat', risk: 63, trend: 'decreasing', issueCount: 7 },
  { name: 'Zone D — Behala', risk: 58, trend: 'increasing', issueCount: 6 },
  { name: 'Zone E — New Town', risk: 45, trend: 'stable', issueCount: 4 },
];

export const mockWorkOrders: WorkOrder[] = [
  {
    issueId: 'CL-1001',
    category: 'Pothole',
    severity: 9,
    location: 'Ward 12, Park Street',
    recommendedAction: 'Emergency road repair within 24 hours. Deploy asphalt patching unit. Divert traffic via alternate route during repair.',
    riskLevel: 'High',
    estimatedImpact: 'Vehicle damage risk — 3 incidents reported this week. Potential liability exposure.',
    deadline: '24 hours',
    assignedTeam: 'Road Maintenance Unit A',
  },
  {
    issueId: 'CL-1005',
    category: 'Water Leakage',
    severity: 8,
    location: 'Sector V, Salt Lake',
    recommendedAction: 'Dispatch plumbing crew for underground pipe inspection. Shut off valve at junction JN-45. Estimated repair time: 6 hours.',
    riskLevel: 'High',
    estimatedImpact: 'Water wastage — estimated 4800 liters/day. Road surface undermining risk.',
    deadline: '12 hours',
    assignedTeam: 'Water Supply Division',
  },
  {
    issueId: 'CL-1010',
    category: 'Broken Streetlight',
    severity: 7,
    location: 'MG Road, Near Metro',
    recommendedAction: 'Replace LED panel and check wiring. Safety inspection required for adjacent poles. Schedule during daylight hours.',
    riskLevel: 'Medium',
    estimatedImpact: 'Pedestrian safety risk in 200m dark zone. Crime rate correlation in area.',
    deadline: '48 hours',
    assignedTeam: 'Electrical Maintenance',
  },
];

// Chart data
export const categoryChartData = [
  { name: 'Pothole', count: 20, fill: '#3b82f6' },
  { name: 'Garbage', count: 10, fill: '#10b981' },
  { name: 'Streetlight', count: 8, fill: '#f59e0b' },
  { name: 'Road Crack', count: 7, fill: '#8b5cf6' },
  { name: 'Water Leak', count: 5, fill: '#06b6d4' },
];

export const severityDistribution = [
  { range: '1-2', count: 5, fill: '#10b981' },
  { range: '3-4', count: 8, fill: '#22d3ee' },
  { range: '5-6', count: 15, fill: '#f59e0b' },
  { range: '7-8', count: 14, fill: '#f97316' },
  { range: '9-10', count: 8, fill: '#f43f5e' },
];

export const statusChartData = [
  { name: 'Open', value: 18, fill: '#3b82f6' },
  { name: 'In Progress', value: 12, fill: '#f59e0b' },
  { name: 'Resolved', value: 12, fill: '#10b981' },
  { name: 'Critical', value: 8, fill: '#f43f5e' },
];

export const monthlyTrends = [
  { month: 'Jan', reported: 32, resolved: 28 },
  { month: 'Feb', reported: 28, resolved: 25 },
  { month: 'Mar', reported: 45, resolved: 30 },
  { month: 'Apr', reported: 38, resolved: 35 },
  { month: 'May', reported: 52, resolved: 40 },
  { month: 'Jun', reported: 50, resolved: 42 },
];
