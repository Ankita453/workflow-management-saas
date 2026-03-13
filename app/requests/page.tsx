'use client'

import { useState } from 'react'
import { Sidebar } from '@/components/sidebar'
import { Topbar } from '@/components/topbar'
import { Button } from '@/components/ui/button'
import { RequestCard } from '@/components/request-card'
import { mockRequests } from '@/lib/mock-data'
import { Plus, Filter } from 'lucide-react'

type StatusFilter = 'all' | 'draft' | 'submitted' | 'approved' | 'rejected' | 'completed'

export default function RequestsPage() {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')

  const filteredRequests =
    statusFilter === 'all'
      ? mockRequests
      : mockRequests.filter((r) => r.status === statusFilter)

  const statuses = [
    { value: 'all' as const, label: 'All', count: mockRequests.length },
    { value: 'draft' as const, label: 'Draft', count: mockRequests.filter((r) => r.status === 'draft').length },
    { value: 'submitted' as const, label: 'Submitted', count: mockRequests.filter((r) => r.status === 'submitted').length },
    { value: 'approved' as const, label: 'Approved', count: mockRequests.filter((r) => r.status === 'approved').length },
    { value: 'rejected' as const, label: 'Rejected', count: mockRequests.filter((r) => r.status === 'rejected').length },
    { value: 'completed' as const, label: 'Completed', count: mockRequests.filter((r) => r.status === 'completed').length }, // Added missing status
  ]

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
                  <h1 className="text-3xl font-bold text-foreground">Requests & Approvals</h1>
                  <p className="text-muted-foreground mt-2">Track and manage approval requests</p>
                </div>
                <Button className="gap-2 bg-primary hover:bg-primary/90">
                  <Plus className="w-4 h-4" />
                  New Request
                </Button>
              </div>

              {/* Filter Tabs */}
              <div className="flex flex-wrap gap-2 border-b border-border pb-4">
                {statuses.map((status) => (
                  <button
                    key={status.value}
                    onClick={() => setStatusFilter(status.value)}
                    className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                      statusFilter === status.value
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {status.label} ({status.count})
                  </button>
                ))}
              </div>

              {/* Requests List */}
              {filteredRequests.length > 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {filteredRequests.map((request) => (
                    <RequestCard key={request.id} request={request} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-card border border-border rounded-lg">
                  <Filter className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
                  <p className="text-muted-foreground">No requests found</p>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
  )
}
