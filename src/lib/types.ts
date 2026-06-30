export type IssueCategory =
  | 'Pothole'
  | 'Garbage Dump'
  | 'Broken Streetlight'
  | 'Road Crack'
  | 'Water Leakage'
  | 'Graffiti'
  | 'Fallen Tree'
  | 'Damaged Sidewalk';

export type IssueStatus = 'Open' | 'In Progress' | 'Resolved' | 'Critical';

export type UrgencyLevel = 'Low' | 'Medium' | 'High' | 'Critical';

export interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  confidence: number;
}

export interface Detection {
  boundingBoxes: BoundingBox[];
  category: IssueCategory;
  severity: number;
  confidence: number;
  description: string;
  urgency: UrgencyLevel;
}

export interface DuplicateReport {
  id: string;
  category: IssueCategory;
  distance: number;
  similarity: number;
  date: string;
}

export interface Issue {
  id: string;
  image_url: string;
  category: IssueCategory;
  severity: number;
  confidence: number;
  latitude: number;
  longitude: number;
  status: IssueStatus;
  description: string;
  priority_score: number;
  created_at: string;
  location_name: string;
  detections?: BoundingBox[];
}

export interface RiskZone {
  name: string;
  risk: number;
  trend: 'increasing' | 'stable' | 'decreasing';
  issueCount: number;
}

export interface WorkOrder {
  issueId: string;
  category: IssueCategory;
  severity: number;
  location: string;
  recommendedAction: string;
  riskLevel: string;
  estimatedImpact: string;
  deadline: string;
  assignedTeam: string;
}
