import type { Process } from '@/lib/types'
import Link from 'next/link'
import { ArrowRight, Clock, User } from 'lucide-react'

interface ProcessCardProps {
  process: Process
}

export function ProcessCard({ process }: ProcessCardProps) {
  return (
    <Link href={`/processes/${process.id}`}>
      <div className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 cursor-pointer transition-all hover:shadow-lg group">
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
            {process.name}
          </h3>
          <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
        </div>

        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{process.description}</p>

        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-primary/60" />
            <span className="text-xs text-muted-foreground">
              SLA: <span className="font-medium text-foreground">{process.sla}h</span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-primary/60" />
            <span className="text-xs text-muted-foreground">
              Owner: <span className="font-medium text-foreground">{process.owner.name}</span>
            </span>
          </div>
        </div>

        <div className="pt-3 border-t border-border">
          <p className="text-xs text-muted-foreground">
            {process.workflow.steps.length} approval step{process.workflow.steps.length !== 1 ? 's' : ''}
          </p>
        </div>
      </div>
    </Link>
  )
}
