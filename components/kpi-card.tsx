import type { KPIMetric } from '@/lib/types'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

interface KPICardProps {
  kpi: KPIMetric
}

export function KPICard({ kpi }: KPICardProps) {
  const getTrendIcon = () => {
    if (kpi.trend === 'up') {
      return <TrendingUp className="w-4 h-4 text-green-500" />
    }
    if (kpi.trend === 'down') {
      return <TrendingDown className="w-4 h-4 text-amber-500" />
    }
    return <Minus className="w-4 h-4 text-slate-500" />
  }

  const getTrendColor = () => {
    if (kpi.trend === 'up') return 'text-green-600'
    if (kpi.trend === 'down') return 'text-amber-600'
    return 'text-slate-600'
  }

  const targetDiff =
    kpi.target && kpi.value > 0
      ? ((kpi.value - kpi.target) / kpi.target * 100).toFixed(1)
      : null

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm text-muted-foreground">{kpi.name}</p>
          <p className="text-3xl font-bold text-foreground mt-2">
            {kpi.value}
            {kpi.unit && <span className="text-lg ml-1">{kpi.unit}</span>}
          </p>
        </div>
        {getTrendIcon()}
      </div>

      <div className="space-y-2 text-xs">
        {kpi.target && (
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Target: {kpi.target}{kpi.unit || ''}</span>
            {targetDiff && (
              <span className={`font-semibold ${getTrendColor()}`}>
                {Number(targetDiff) > 0 ? '+' : ''}{targetDiff}%
              </span>
            )}
          </div>
        )}
        {kpi.trend && (
          <div>
            <span className={`font-medium ${getTrendColor()}`}>
              {kpi.trend === 'up' ? 'Increasing' : kpi.trend === 'down' ? 'Decreasing' : 'Stable'}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
