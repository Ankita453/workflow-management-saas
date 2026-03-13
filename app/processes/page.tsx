'use client'

import { useState } from 'react'
import { Sidebar } from '@/components/sidebar'
import { Topbar } from '@/components/topbar'
import { Button } from '@/components/ui/button'
import { ProcessCard } from '@/components/process-card'
import { mockProcesses } from '@/lib/mock-data'
import { Plus, Search } from 'lucide-react'

export default function ProcessesPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [showNewProcess, setShowNewProcess] = useState(false)

  const filteredProcesses = mockProcesses.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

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
                <h1 className="text-3xl font-bold text-foreground">Processes</h1>
                <p className="text-muted-foreground mt-2">Manage and configure business processes</p>
              </div>
              <Button onClick={() => setShowNewProcess(true)} className="gap-2 bg-primary hover:bg-primary/90">
                <Plus className="w-4 h-4" />
                New Process
              </Button>
            </div>

            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <input
                type="search"
                placeholder="Search processes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg bg-input border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Processes Grid */}
            {filteredProcesses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredProcesses.map((process) => (
                  <ProcessCard key={process.id} process={process} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-card border border-border rounded-lg">
                <p className="text-muted-foreground">No processes found</p>
              </div>
            )}

            {/* New Process Modal Placeholder */}
            {showNewProcess && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <div className="bg-card border border-border rounded-lg max-w-md w-full p-6">
                  <h2 className="text-xl font-bold text-foreground mb-4">Create New Process</h2>
                  <form className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-foreground">Process Name</label>
                      <input
                        type="text"
                        placeholder="Enter process name"
                        className="w-full mt-2 px-3 py-2 rounded-lg bg-input border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground">Description</label>
                      <textarea
                        placeholder="Describe the process"
                        className="w-full mt-2 px-3 py-2 rounded-lg bg-input border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        rows={3}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground">SLA (hours)</label>
                      <input
                        type="number"
                        placeholder="24"
                        className="w-full mt-2 px-3 py-2 rounded-lg bg-input border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div className="flex gap-3 pt-4">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setShowNewProcess(false)}
                        className="flex-1 border-border hover:bg-secondary/30"
                      >
                        Cancel
                      </Button>
                      <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90">
                        Create
                      </Button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
