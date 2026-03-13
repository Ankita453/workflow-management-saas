'use client';

import type { Request } from '@/lib/types'
import Link from 'next/link'
import { CheckCircle2, Clock, AlertCircle, XCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface RequestCardProps {
  request: Request
}

export function RequestCard({ request }: RequestCardProps) {
  const getStatusIcon = () => {
    switch (request.status) {
      case 'approved':
        return <CheckCircle2 className="w-5 h-5 text-green-500" />
      case 'submitted':
        return <Clock className="w-5 h-5 text-amber-500" />
      case 'rejected':
        return <XCircle className="w-5 h-5 text-red-500" />
      case 'draft':
        return <AlertCircle className="w-5 h-5 text-slate-500" />
      default:
        return <CheckCircle2 className="w-5 h-5 text-slate-500" />
    }
  }

  const getStatusBadgeColor = () => {
    switch (request.status) {
      case 'approved':
        return 'bg-green-500/20 text-green-700'
      case 'submitted':
        return 'bg-amber-500/20 text-amber-700'
      case 'rejected':
        return 'bg-red-500/20 text-red-700'
      case 'draft':
        return 'bg-slate-500/20 text-slate-700'
      default:
        return 'bg-slate-500/20 text-slate-700'
    }
  }

  const pendingApprovals = request.approvals.filter((a) => a.status === 'pending').length
  const totalSteps = request.approvals.length
  const progress = totalSteps > 0 ? Math.round(((totalSteps - pendingApprovals) / totalSteps) * 100) : 0

  return (
    <Link href={`/requests/${request.id}`}>
      <div className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 cursor-pointer transition-all hover:shadow-lg group">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
              Request #{request.id.slice(-4).toUpperCase()}
            </h3>
            <p className="text-sm text-muted-foreground">{request.requester.name}</p>
          </div>
          <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeColor()}`}>
            {getStatusIcon()}
            <span className="capitalize">{request.status}</span>
          </div>
        </div>

        {/* Details */}
        <div className="space-y-3 mb-4">
          {Object.entries(request.data).map(([key, value]) => (
            <div key={key} className="text-sm">
              <span className="text-muted-foreground capitalize">{key.replace(/([A-Z])/g, ' $1')}:</span>
              <span className="ml-2 font-medium text-foreground">
                {typeof value === 'object' ? JSON.stringify(value) : String(value)}
              </span>
            </div>
          ))}
        </div>

        {/* Progress */}
        {totalSteps > 0 && (
          <div className="mb-4 pb-4 border-t border-border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-muted-foreground">Approval Progress</span>
              <span className="text-xs font-medium text-foreground">{progress}%</span>
            </div>
            <div className="w-full bg-secondary rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
            {pendingApprovals > 0 && (
              <p className="text-xs text-amber-600 mt-2">
                {pendingApprovals} pending approval{pendingApprovals !== 1 ? 's' : ''}
              </p>
            )}
          </div>
        )}

        {/* Action */}
        <Button
          variant="outline"
          className="w-full border-border hover:bg-secondary/30 bg-transparent"
          onClick={(e) => {
            e.preventDefault()
          }}
        >
          View Details
        </Button>
      </div>
    </Link>
  )
}
