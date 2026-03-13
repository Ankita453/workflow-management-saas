import type { ActivityLog } from '@/lib/types'
import { mockUsers } from '@/lib/mock-data'
import { FileText, Plus, Check, AlertCircle } from 'lucide-react'

interface RecentActivityProps {
  activities: ActivityLog[]
}

export function RecentActivity({ activities }: RecentActivityProps) {
  const getActionIcon = (action: string) => {
    switch (action) {
      case 'created':
        return <Plus className="w-4 h-4 text-blue-500" />
      case 'approved':
        return <Check className="w-4 h-4 text-green-500" />
      case 'updated':
        return <AlertCircle className="w-4 h-4 text-amber-500" />
      default:
        return <FileText className="w-4 h-4 text-slate-500" />
    }
  }

  const getActionLabel = (action: string) => {
    switch (action) {
      case 'created':
        return 'Created'
      case 'approved':
        return 'Approved'
      case 'updated':
        return 'Updated'
      default:
        return action
    }
  }

  const getUserName = (userId: string) => {
    const user = mockUsers.find((u) => u.id === userId)
    return user?.name || 'Unknown'
  }

  const formatTime = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000)
    
    if (seconds < 60) return 'just now'
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`
    return `${Math.floor(seconds / 86400)}d ago`
  }

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="font-semibold text-foreground mb-4">Recent Activity</h3>

      <div className="space-y-3">
        {activities.map((activity) => (
          <div key={activity.id} className="flex gap-4 pb-3 border-b border-border last:border-0 last:pb-0">
            <div className="flex-shrink-0 mt-1">
              {getActionIcon(activity.action)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground">
                <span className="font-medium">{getUserName(activity.userId)}</span>
                {' '}
                <span className="text-muted-foreground">
                  {getActionLabel(activity.action).toLowerCase()} a {activity.resourceType.toLowerCase()}
                </span>
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {formatTime(activity.createdAt)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
