import type { UserRole, Permission, RolePermissions } from './types'

export const ROLE_PERMISSIONS: RolePermissions = {
  admin: [
    { resource: 'dashboard', action: 'read' },
    { resource: 'processes', action: 'create' },
    { resource: 'processes', action: 'read' },
    { resource: 'processes', action: 'update' },
    { resource: 'processes', action: 'delete' },
    { resource: 'workflows', action: 'create' },
    { resource: 'workflows', action: 'read' },
    { resource: 'workflows', action: 'update' },
    { resource: 'requests', action: 'read' },
    { resource: 'requests', action: 'approve' },
    { resource: 'tools', action: 'create' },
    { resource: 'tools', action: 'read' },
    { resource: 'tools', action: 'update' },
    { resource: 'tools', action: 'delete' },
    { resource: 'users', action: 'read' },
    { resource: 'users', action: 'update' },
    { resource: 'analytics', action: 'read' },
    { resource: 'settings', action: 'read' },
    { resource: 'settings', action: 'update' },
  ],
  manager: [
    { resource: 'dashboard', action: 'read' },
    { resource: 'processes', action: 'read' },
    { resource: 'workflows', action: 'read' },
    { resource: 'requests', action: 'create' },
    { resource: 'requests', action: 'read' },
    { resource: 'requests', action: 'approve' },
    { resource: 'tools', action: 'read' },
    { resource: 'analytics', action: 'read' },
    { resource: 'settings', action: 'read' },
  ],
  approver: [
    { resource: 'dashboard', action: 'read' },
    { resource: 'processes', action: 'read' },
    { resource: 'requests', action: 'read' },
    { resource: 'requests', action: 'approve' },
    { resource: 'tools', action: 'read' },
    { resource: 'analytics', action: 'read' },
  ],
  user: [
    { resource: 'dashboard', action: 'read' },
    { resource: 'processes', action: 'read' },
    { resource: 'requests', action: 'create' },
    { resource: 'requests', action: 'read' },
    { resource: 'tools', action: 'read' },
  ],
}

export function hasPermission(role: UserRole, resource: string, action: string): boolean {
  const permissions = ROLE_PERMISSIONS[role]
  return permissions.some((p) => p.resource === resource && p.action === action)
}

export function canAccess(role: UserRole, resource: string): boolean {
  const permissions = ROLE_PERMISSIONS[role]
  return permissions.some((p) => p.resource === resource)
}

export function getAvailablePermissions(role: UserRole): Permission[] {
  return ROLE_PERMISSIONS[role]
}
