import { CheckCircle2, Clock, AlertCircle } from 'lucide-react'

interface ProcessMetricsProps {
  totalRequests: number
  pending: number
}

export function ProcessMetrics({ totalRequests, pending }: ProcessMetricsProps) {
  const completed = totalRequests - pending
  const completionRate = totalRequests > 0 ? Math.round((completed / totalRequests) * 100) : 0

  return (
    <div className="bg-card border border-border rounded-lg p-6 min-h-[380px] ">
      <h3 className="font-semibold text-foreground mb-6">Process Metrics</h3>

      <div className="space-y-6">
        {/* Completion Rate */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-500" />
              <span className="text-sm text-muted-foreground">Completion Rate</span>
            </div>
            <span className="text-lg font-bold text-foreground">{completionRate}%</span>
          </div>
          <div className="w-full bg-secondary rounded-full h-2">
            <div
              className="bg-green-500 h-2 rounded-full transition-all"
              style={{ width: `${completionRate}%` }}
            />
          </div>
        </div>

        {/* Pending Items */}
        <div className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg border border-border">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-amber-500" />
            <span className="text-sm text-muted-foreground">Pending Review</span>
          </div>
          <span className="text-lg font-bold text-amber-500">{pending}</span>
        </div>

        {/* Total Requests */}
        <div className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg border border-border">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-blue-500" />
            <span className="text-sm text-muted-foreground">Total Requests</span>
          </div>
          <span className="text-lg font-bold text-blue-500">{totalRequests}</span>
        </div>
      </div>
    </div>
  )
}
