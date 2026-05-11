// Configuration for the EPR Service Blueprint
// Swimlanes and helper functions - data is now in blueprintData.json

import { User, Monitor, Activity, Building2, ClipboardCheck, Server, Database, CheckCircle } from 'lucide-react';

// Swimlanes are the same for both AS IS and TO BE views
export const allSwimlanes = [
  { id: 'producer', title: 'Producer Experience', icon: User, color: 'bg-blue-50 border-blue-200' },
  { id: 'frontstage', title: 'Front Stage (UI)', icon: Monitor, color: 'bg-white border-gray-200' },
  { id: 'backstage', title: 'Behind the Scenes', icon: Activity, color: 'bg-gray-50 border-gray-200' },
  { id: 'packuk', title: 'PackUK (Scheme Admin)', icon: Building2, color: 'bg-orange-50 border-orange-200' },
  { id: 'regulator', title: 'Regulator Action', icon: ClipboardCheck, color: 'bg-purple-50 border-purple-200' },
  { id: 'systems', title: 'Systems & Tools', icon: Server, color: 'bg-indigo-50 border-indigo-200' },
  { id: 'data', title: 'Data Entities', icon: Database, color: 'bg-emerald-50 border-emerald-200' },
  { id: 'moments', title: 'Moments of Truth', icon: CheckCircle, color: 'bg-amber-50 border-amber-200' },
];

// Import JSON data
import blueprintDataJson from './blueprintData.json';

// Default TO BE phases (fallback if JSON doesn't have phases)
const defaultToBePhases = [
  { id: 'p1', title: '1. Awareness & Eligibility', description: 'Determining obligation' },
  { id: 'p2', title: '2. Set up your EPR account', description: 'Create an account and register your organisation' },
  { id: 'p3', title: '3. Manage account', description: 'User and business management' },
  { id: 'p4', title: '4. Reporting & Compliance', description: 'Submission and Validation' },
  { id: 'p5', title: '5. Financial Obligation', description: 'Fees and PRNs' },
  { id: 'p6', title: '6. Certification & Assurance', description: 'Review and Status' },
];

// Get data from JSON or use defaults
const asIsPhases = blueprintDataJson?.asIs?.phases || [];
const asIsGridData = blueprintDataJson?.asIs?.gridData || {};

const toBePhases = (blueprintDataJson?.toBe?.phases && blueprintDataJson.toBe.phases.length > 0)
  ? blueprintDataJson.toBe.phases
  : defaultToBePhases;
const toBeGridData = blueprintDataJson?.toBe?.gridData || {};

// Export function to get phases based on view type
export const getPhases = (viewType = 'toBe') => {
  return viewType === 'asIs' ? asIsPhases : toBePhases;
};

// Export function to get gridData based on view type
export const getGridData = (viewType = 'toBe') => {
  return viewType === 'asIs' ? asIsGridData : toBeGridData;
};

// Default exports for backward compatibility (TO BE view)
export const phases = toBePhases;
export const gridData = toBeGridData;
