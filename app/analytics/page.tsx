'use client'

import { Sidebar } from '@/components/sidebar'
import { Topbar } from '@/components/topbar'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { TrendingUp } from 'lucide-react'

// Mock analytics data
const monthlyData = [
  { month: 'Jan', approved: 45, rejected: 12, pending: 8 },
  { month: 'Feb', approved: 52, rejected: 15, pending: 10 },
  { month: 'Mar', approved: 48, rejected: 10, pending: 6 },
  { month: 'Apr', approved: 61, rejected: 8, pending: 12 },
  { month: 'May', approved: 55, rejected: 14, pending: 9 },
  { month: 'Jun', approved: 67, rejected: 11, pending: 7 },
]

const processData = [
  { name: 'Expense Approval', avgTime: 18.5, slaTarget: 24 },
  { name: 'Leave Request', avgTime: 12.3, slaTarget: 48 },
  { name: 'Purchase Order', avgTime: 42.1, slaTarget: 72 },
]

export default function AnalyticsPage() {
  return (
        <div className="flex h-screen bg-background">
          <Sidebar />
          <div className="flex-1 flex flex-col overflow-hidden">
            <Topbar />
            <main className="flex-1 overflow-auto p-6">
              <div className="space-y-6">
                {/* Header */}
                <div>
                  <h1 className="text-3xl font-bold text-foreground">Analytics & Insights</h1>
                  <p className="text-muted-foreground mt-2">Track operational metrics and performance trends</p>
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card className="bg-card border-border">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-green-500" />
                        Total Requests
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-3xl font-bold text-foreground">328</p>
                      <p className="text-xs text-green-600 mt-2">+12% from last month</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-card border-border">
                    <CardHeader>
                      <CardTitle className="text-lg">Approval Rate</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-3xl font-bold text-foreground">94.2%</p>
                      <p className="text-xs text-muted-foreground mt-2">Based on 328 requests</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-card border-border">
                    <CardHeader>
                      <CardTitle className="text-lg">Avg. Approval Time</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-3xl font-bold text-foreground">24.3h</p>
                      <p className="text-xs text-green-600 mt-2">-3.2% improvement</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Monthly Trends */}
                  <Card className="bg-card border-border">
                    <CardHeader>
                      <CardTitle>Monthly Request Trends</CardTitle>
                      <CardDescription>Request status distribution over time</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={monthlyData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                          <XAxis dataKey="month" />
                          <YAxis />
                          <Tooltip />
                          <Legend />
                          <Bar dataKey="approved" fill="#10b981" />
                          <Bar dataKey="rejected" fill="#ef4444" />
                          <Bar dataKey="pending" fill="#f59e0b" />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  {/* Average Processing Time */}
                  <Card className="bg-card border-border">
                    <CardHeader>
                      <CardTitle>Processing Time by Process</CardTitle>
                      <CardDescription>Average approval time vs SLA target</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={processData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                          <XAxis dataKey="name" />
                          <YAxis />
                          <Tooltip />
                          <Legend />
                          <Line type="monotone" dataKey="avgTime" stroke="#3b82f6" name="Avg Time (h)" strokeWidth={2} />
                          <Line type="monotone" dataKey="slaTarget" stroke="#ef4444" name="SLA Target (h)" strokeWidth={2} strokeDasharray="5 5" />
                        </LineChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                </div>

                {/* Performance by Role */}
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle>Performance by Approver Role</CardTitle>
                    <CardDescription>Approval metrics grouped by user role</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { role: 'Admin', approved: 156, avgTime: 12.5, slaCompliance: 98 },
                        { role: 'Manager', approved: 98, avgTime: 18.3, slaCompliance: 92 },
                        { role: 'Approver', approved: 74, avgTime: 28.1, slaCompliance: 88 },
                      ].map((item) => (
                        <div key={item.role} className="flex items-center justify-between p-4 rounded-lg bg-secondary/20 border border-border">
                          <div>
                            <h4 className="font-semibold text-foreground">{item.role}</h4>
                            <p className="text-sm text-muted-foreground">{item.approved} approvals</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium text-foreground">
                              <span className="text-base">{item.avgTime}h</span> avg
                            </p>
                            <p className="text-xs text-green-600">{item.slaCompliance}% SLA</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </main>
          </div>
        </div>
  )
}
