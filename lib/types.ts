/**
 * Patent Threat Intelligence Agent System - Type Definitions
 * Generated from PRD specifications
 */

export type SeverityLevel = 'critical' | 'high' | 'medium' | 'low'
export type EntityType = 'NPE' | 'Competitor' | 'University' | 'Individual'
export type ThreatStatus = 'active' | 'monitoring' | 'resolved' | 'dismissed'

// Agent IDs
export const AGENT_IDS = {
  PATENT_MONITORING_MANAGER: '6985ab09301c62c7ca2c7e51',
  PATENT_SCANNER: '6985aab8f513a931daeaad24',
  SEMANTIC_ANALYSIS: '6985aacc301c62c7ca2c7e4f',
  PRIOR_ART_RESEARCH: '6985aadee2c0086a4fc43c39',
  DOCUMENT_GENERATOR: '6985aaf1705117394b7119b6',
  NOTIFICATION: '6985ab1fb37fff3a03c07cf2',
} as const

// Severity color mapping
export const SEVERITY_COLORS = {
  critical: '#DC2626',
  high: '#F59E0B',
  medium: '#FB923C',
  low: '#10B981',
} as const

// Patent Threat
export interface PatentThreat {
  id: string
  patent_number: string
  title: string
  applicant: string
  filing_date: string
  publication_date?: string
  jurisdiction: string
  severity: SeverityLevel
  overlap_score: number
  affected_products: string[]
  technology_class: string[]
  status: ThreatStatus
  detection_date: string
  npe_flag: boolean
  entity_type: EntityType
  priority_score: number
}

// Applicant Profile
export interface ApplicantProfile {
  name: string
  entity_type: EntityType
  litigation_history: {
    total_cases: number
    cases_won: number
    cases_lost: number
    active_cases: number
  }
  patent_portfolio: {
    total_patents: number
    active_patents: number
    technology_areas: string[]
  }
  npe_indicators: {
    is_npe: boolean
    confidence_score: number
    risk_level: SeverityLevel
  }
}

// Claim Analysis
export interface ClaimAnalysis {
  claim_number: number
  claim_text: string
  overlap_score: number
  matched_product: string
  matched_features: string[]
  semantic_similarity: number
  risk_assessment: SeverityLevel
}

// Prior Art Citation
export interface PriorArtCitation {
  id: string
  reference_type: 'patent' | 'publication' | 'product'
  reference_number: string
  title: string
  publication_date: string
  relevance_score: number
  invalidation_potential: 'high' | 'medium' | 'low'
  key_excerpts: string[]
}

// Threat Detail
export interface ThreatDetail extends PatentThreat {
  applicant_profile: ApplicantProfile
  claim_analysis: ClaimAnalysis[]
  prior_art_citations: PriorArtCitation[]
  semantic_analysis: {
    product_claim_mapping: Array<{
      product: string
      claims: number[]
      similarity_score: number
    }>
    key_terms: string[]
    technology_overlap: string[]
  }
  prior_art_report?: {
    url: string
    generated_date: string
    summary: string
  }
}

// Dashboard Metrics
export interface DashboardMetrics {
  monitoring_status: 'active' | 'paused' | 'error'
  last_scan: string
  patents_scanned: number
  threats_detected: {
    critical: number
    high: number
    medium: number
    low: number
    total: number
  }
  estimated_litigation_avoided: number
  average_detection_time: number
}

// Client Configuration
export interface ClientConfiguration {
  company_name: string
  industry: string
  products: Array<{
    id: string
    name: string
    description: string
    technology_tags: string[]
  }>
  existing_patents: Array<{
    patent_number: string
    title: string
    filing_date: string
  }>
  technology_areas: string[]
  npe_watchlist: string[]
  notification_settings: {
    email: boolean
    slack: boolean
    severity_threshold: SeverityLevel
  }
}

// Analytics Data
export interface AnalyticsData {
  monthly_metrics: {
    month: string
    scans: number
    threats_detected: number
    reports_generated: number
    cost_avoided: number
  }[]
  threat_trends: {
    date: string
    critical: number
    high: number
    medium: number
    low: number
  }[]
  severity_distribution: {
    critical: number
    high: number
    medium: number
    low: number
  }
  roi_metrics: {
    total_investment: number
    litigation_avoided: number
    roi_percentage: number
  }
  false_positive_rate: number
}

// Recent Activity
export interface RecentActivity {
  id: string
  type: 'scan' | 'threat_detected' | 'report_generated' | 'alert_sent'
  timestamp: string
  description: string
  severity?: SeverityLevel
  metadata?: Record<string, any>
}

// Filter Options
export interface ThreatFilters {
  severity: SeverityLevel[]
  date_range: {
    start: string
    end: string
  } | null
  jurisdiction: string[]
  technology_class: string[]
  entity_type: EntityType[]
  status: ThreatStatus[]
}
