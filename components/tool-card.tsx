import type { Tool } from '@/lib/types'
import { ExternalLink, Tag, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ToolCardProps {
  tool: Tool
}

export function ToolCard({ tool }: ToolCardProps) {
  const usageLevel = tool.usageCount > 3000 ? 'high' : tool.usageCount > 1000 ? 'medium' : 'low'
  const usageLevelColor =
    usageLevel === 'high' ? 'text-green-600' : usageLevel === 'medium' ? 'text-amber-600' : 'text-slate-600'

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-all hover:shadow-lg group">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">{tool.name}</h3>
          <p className="text-xs text-muted-foreground mt-1">{tool.category}</p>
        </div>
        <Button
          size="sm"
          variant="ghost"
          className="text-muted-foreground hover:text-primary"
          asChild
        >
          <a href={tool.url} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="w-4 h-4" />
          </a>
        </Button>
      </div>

      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{tool.description}</p>

      {/* Usage Stats */}
      <div className="mb-4 p-3 rounded-lg bg-secondary/20 border border-border">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-muted-foreground">Usage</span>
          <span className={`text-xs font-semibold ${usageLevelColor}`}>{usageLevel.toUpperCase()}</span>
        </div>
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-amber-500" />
          <span className="text-sm font-medium text-foreground">{tool.usageCount} uses</span>
        </div>
        {tool.lastUsed && (
          <p className="text-xs text-muted-foreground mt-2">Last used: {tool.lastUsed}</p>
        )}
      </div>

      {/* Related Processes */}
      {tool.relatedProcesses.length > 0 && (
        <div className="mb-4">
          <p className="text-xs text-muted-foreground mb-2">Related Processes:</p>
          <div className="flex flex-wrap gap-1">
            {tool.relatedProcesses.map((processId) => (
              <span
                key={processId}
                className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs bg-primary/10 text-primary"
              >
                <Tag className="w-3 h-3" />
                {processId}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Owner */}
      <div className="pt-3 border-t border-border">
        <p className="text-xs text-muted-foreground">
          Owner: <span className="font-medium text-foreground">{tool.owner.name}</span>
        </p>
      </div>
    </div>
  )
}
