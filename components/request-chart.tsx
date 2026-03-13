'use client'

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'

interface RequestChartProps {
  requestsByStatus: {
    approved: number
    submitted: number
    draft: number
    rejected: number
  }
}

export function RequestChart({ requestsByStatus }: RequestChartProps) {
  const data = [
    { name: 'Approved', value: requestsByStatus.approved, color: '#10b981' },
    { name: 'Submitted', value: requestsByStatus.submitted, color: '#f59e0b' },
    { name: 'Draft', value: requestsByStatus.draft, color: '#6b7280' },
    { name: 'Rejected', value: requestsByStatus.rejected, color: '#ef4444' },
  ]

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="font-semibold text-foreground mb-4">Request Status Distribution</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, value }) => `${name}: ${value}`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry) => (
              <Cell key={`cell-${entry.name}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip formatter={(value: number) => `${value} requests`} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
