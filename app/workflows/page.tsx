'use client'

import { Sidebar } from '@/components/sidebar'
import { Topbar } from '@/components/topbar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { mockProcesses } from '@/lib/mock-data'
import { Plus, ArrowDown } from 'lucide-react'

export default function WorkflowsPage() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar />
        <main className="flex-1 overflow-auto p-6">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Workflow Builder</h1>
              <p className="text-muted-foreground mt-2">Design and manage approval workflows</p>
            </div>
            <Button className="gap-2 bg-primary hover:bg-primary/90">
              <Plus className="w-4 h-4" />
              New Workflow
            </Button>
          </div>

          {/* Workflows List */}
          <div className="space-y-4">
            {mockProcesses.map((process) => (
              <Card key={process.id} className="bg-card border-border">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle>{process.name}</CardTitle>
                      <CardDescription>{process.workflow.name}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {/* Workflow Steps Visualization */}
                  <div className="space-y-2">
                    {process.workflow.steps.map((step, index) => (
                      <div key={step.id}>
                        <div className="flex items-center gap-4 p-4 rounded-lg bg-secondary/20 border border-border hover:border-primary/50 transition-colors">
                          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-semibold text-sm">
                            {index + 1}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium text-foreground">{step.title}</h4>
                            <p className="text-sm text-muted-foreground">
                              Assigned to: <span className="font-medium">{step.approverRole}</span>
                            </p>
                            {step.description && (
                              <p className="text-xs text-muted-foreground mt-1">{step.description}</p>
                            )}
                          </div>
                          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                            Edit
                          </Button>
                        </div>
                        {index < process.workflow.steps.length - 1 && (
                          <div className="flex justify-center py-2">
                            <ArrowDown className="w-4 h-4 text-muted-foreground" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Add Step Button */}
                  <div className="mt-4">
                    <Button
                      variant="outline"
                      className="w-full border-dashed border-border hover:bg-secondary/30 bg-transparent"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Step
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        </main>
      </div>
    </div>
  )
}
