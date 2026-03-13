// User & Authentication Types
export type UserRole = 'admin' | 'manager' | 'approver' | 'user'

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  organizationId: string
  departmentId?: string
  avatar?: string
  createdAt: string
}

export interface Organization {
  id: string
  name: string
  slug: string
  logo?: string
  description?: string
  createdAt: string
}

export interface Department {
  id: string
  organizationId: string
  name: string
  description?: string
}

// RBAC Types
export interface Permission {
  resource: string
  action: 'create' | 'read' | 'update' | 'delete' | 'approve'
}

export type RolePermissions = Record<UserRole, Permission[]>

// Process Management Types
export interface Process {
  id: string
  organizationId: string
  name: string
  description: string
  owner: User
  sla: number // in hours
  workflow: Workflow
  createdAt: string
  updatedAt: string
}

export interface Workflow {
  id: string
  processId: string
  name: string
  steps: WorkflowStep[]
  createdAt: string
}

export interface WorkflowStep {
  id: string
  workflowId: string
  order: number
  title: string
  description?: string
  approverRole: UserRole
  conditions?: string
}

// Request & Approval Types
export type RequestStatus = 'draft' | 'submitted' | 'approved' | 'rejected' | 'completed'
export type ApprovalStatus = 'pending' | 'approved' | 'rejected'

export interface Request {
  id: string
  organizationId: string
  processId: string
  requester: User
  status: RequestStatus
  data: Record<string, unknown>
  approvals: Approval[]
  createdAt: string
  updatedAt: string
}

export interface Approval {
  id: string
  requestId: string
  stepId: string
  approver: User
  status: ApprovalStatus
  comment?: string
  createdAt: string
}

// Tool Registry Types
export interface Tool {
  id: string
  organizationId: string
  name: string
  description: string
  category: string
  url: string
  owner: User
  relatedProcesses: string[]
  usageCount: number
  lastUsed?: string
  createdAt: string
}

// Analytics Types
export interface KPIMetric {
  id: string
  organizationId: string
  name: string
  value: number
  target?: number
  trend?: 'up' | 'down' | 'stable'
  unit?: string
}

export interface AnalyticsData {
  period: 'daily' | 'weekly' | 'monthly'
  metrics: KPIMetric[]
  chartData: unknown[]
}

// Notification Types
export type NotificationType = 'approval' | 'request' | 'comment' | 'mention' | 'system'

export interface Notification {
  id: string
  userId: string
  type: NotificationType
  title: string
  message: string
  read: boolean
  link?: string
  createdAt: string
}

export interface ActivityLog {
  id: string
  organizationId: string
  userId: string
  action: string
  resourceType: string
  resourceId: string
  details?: Record<string, unknown>
  createdAt: string
}
