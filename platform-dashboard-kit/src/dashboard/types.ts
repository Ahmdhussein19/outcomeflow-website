export type DashboardActivityType =
  | "submission_created"
  | "submission_approved"
  | "submission_rejected"
  | "session_completed"
  | "payment_processed"
  | "application_received"

export interface DashboardActivity {
  id: string
  activity_type: DashboardActivityType
  description: string
  actor_name: string
  entity_id: string
  program_name?: string
  created_at: string
}

export interface MonthlyCount {
  month: string
  count: number
}

export interface QuarterLearners {
  quarter: string
  learners: number
}

export interface StatusCount {
  status: string
  count: number
}

export interface PipelineStageCount {
  stage: string
  count: number
}

export interface ProgramCount {
  program: string
  count: number
}

export interface TenantProgramSummary {
  program_id: string
  program_name: string
  status: "active" | "planning" | "ended"
  revenue_ytd: number
  disbursements_ytd: number
  jobs_supported: number
  grant_utilization_pct: number
  fund_cycle: string
}

export interface DashboardSubmissionRow {
  submission_id: string
  startup_name: string
  startup_code: string
  program_name: string
  cohort_name: string
  quarter_code: string
  status: string
  submitted_at: string | null
  learners: number | null
  jobs_created: number | null
}

export interface DashboardSessionRow {
  session_id: string
  topic: string
  session_type: string
  program_name: string
  startup_name: string | null
  trainer_name: string | null
  start_time: string
  status: string
  avg_rating: number | null
}

export interface DashboardPaymentRow {
  payment_id: string
  payment_type: "program" | "trainer"
  recipient_name: string
  program_name: string | null
  amount: number
  currency: string
  payment_status: string
  payment_date: string | null
  quarter_code: string | null
}

export interface MainDashboardData {
  total_programs: number
  upcoming_sessions: number
  completed_sessions: number
  total_learners: number
  total_jobs: number
  total_trainers: number
  total_cohorts: number
  total_applications: number
  total_startups: number
  trainer_payments_total: number
  trainer_payments_pending: number
  feedback_responses: number
  avg_rating: number | null
  pending_submissions: number
  pending_payments: number
  submission_rate: number
  session_completion_rate: number
  sessions_by_month: MonthlyCount[]
  learners_by_quarter: QuarterLearners[]
  submission_status_breakdown: StatusCount[]
  pipeline_stages: PipelineStageCount[]
  tenant_programs: TenantProgramSummary[]
  programs_by_startup: ProgramCount[]
  recent_submissions: DashboardSubmissionRow[]
  recent_sessions: DashboardSessionRow[]
  recent_payments: DashboardPaymentRow[]
  recent_activities: DashboardActivity[]
  startup_sectors: StartupSectorCount[]
  due_diligence_summary: DueDiligenceSummary
  due_diligence_cases: DashboardDueDiligenceRow[]
}

export interface SubmissionsDashboardData {
  total_submissions: number
  pending_review: number
  approved_count: number
  rejected_count: number
  draft_count: number
  approval_rate: number
  overdue_submissions: number
  due_this_week: number
  status_breakdown: StatusCount[]
  by_program: ProgramCount[]
  by_quarter: QuarterLearners[]
  submissions: DashboardSubmissionRow[]
}

export interface SessionsDashboardData {
  total_sessions: number
  upcoming_sessions: number
  completed_sessions: number
  cancelled_sessions: number
  avg_rating: number | null
  feedback_responses: number
  sessions_by_month: MonthlyCount[]
  by_type: StatusCount[]
  by_program: ProgramCount[]
  sessions: DashboardSessionRow[]
}

export interface PaymentsDashboardData {
  total_disbursed: number
  pending_amount: number
  trainer_payments_total: number
  program_payments_total: number
  pending_count: number
  processed_count: number
  volume_by_month: Array<{ month: string; program: number; trainer: number }>
  by_status: StatusCount[]
  payments: DashboardPaymentRow[]
}

export interface StartupSectorCount {
  sector: string
  count: number
}

export interface DashboardDueDiligenceRow {
  case_id: string
  target_name: string
  sector: string
  phase: string
  recommendation: string
  strategy: string
  readiness_score: number | null
  updated_at: string
}

export interface DueDiligenceSummary {
  active_cases: number
  ic_review: number
  completed_ytd: number
  avg_readiness: number | null
}
