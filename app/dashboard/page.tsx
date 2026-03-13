'use client'

import { KPICard } from '@/components/kpi-card'
import { RequestChart } from '@/components/request-chart'
import { ProcessMetrics } from '@/components/process-metrics'
import { RecentActivity } from '@/components/recent-activity'
import { mockKPIs, mockRequests, mockActivityLogs } from '@/lib/mock-data'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { Sidebar } from '@/components/sidebar'
import { Topbar } from '@/components/topbar'

export default function Dashboard() {
  // Calculate statistics from mock data
  const totalRequests = mockRequests.length
  const approvedRequests = mockRequests.filter((r) => r.status === 'approved').length
  const pendingRequests = mockRequests.filter((r) => r.status === 'submitted').length

  const requestsByStatus = {
    approved: approvedRequests,
    submitted: pendingRequests,
    draft: mockRequests.filter((r) => r.status === 'draft').length,
    rejected: mockRequests.filter((r) => r.status === 'rejected').length,
  }

  return (
          <div className="flex h-screen bg-background">
            <Sidebar />
            <div className="flex-1 flex flex-col overflow-hidden">
              <Topbar />
              <main className="flex-1 overflow-auto p-6">
      <div className="space-y-8">
            {/* Header */}
            <div>
              <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
              <p className="text-muted-foreground mt-2">Welcome back! Here's your operational overview</p>
            </div>

            {/* KPI Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {mockKPIs.map((kpi) => (
                <KPICard key={kpi.id} kpi={kpi} />
              ))}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <RequestChart requestsByStatus={requestsByStatus} />
              </div>
              <div>
                <ProcessMetrics totalRequests={totalRequests} pending={pendingRequests} />
              </div>
            </div>

            {/* Activity and Stats */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <RecentActivity activities={mockActivityLogs.slice(0, 5)} />
              </div>

              {/* Quick Stats */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-semibold text-foreground mb-4">Request Summary</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Total Requests</span>
                    <span className="text-xl font-bold text-foreground">{totalRequests}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Approved</span>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-green-500">{approvedRequests}</span>
                      <TrendingUp className="w-4 h-4 text-green-500" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Pending Review</span>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-amber-500">{pendingRequests}</span>
                      <TrendingDown className="w-4 h-4 text-amber-500" />
                    </div>
                  </div>
                  <div className="pt-4 border-t border-border">
                    <p className="text-xs text-muted-foreground">Approval Rate: 94.2%</p>
                  </div>
                </div>
              </div>
            </div>
      </div>
          </main>
        </div>
      </div>
  )
}
