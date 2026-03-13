'use client'

import { useState } from 'react'
import { Sidebar } from '@/components/sidebar'
import { Topbar } from '@/components/topbar'
import { Button } from '@/components/ui/button'
import { ToolCard } from '@/components/tool-card'
import { mockTools } from '@/lib/mock-data'
import { Plus, Search } from 'lucide-react'

export default function ToolsPage() {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredTools = mockTools.filter(
    (tool) =>
      tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tool.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const categories = Array.from(new Set(mockTools.map((t) => t.category)))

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
                    <h1 className="text-3xl font-bold text-foreground">Tool Registry</h1>
                    <p className="text-muted-foreground mt-2">Manage internal tools and integrations</p>
                  </div>
                  <Button className="gap-2 bg-primary hover:bg-primary/90">
                    <Plus className="w-4 h-4" />
                    Add Tool
                  </Button>
                </div>

                {/* Search Bar */}
                <div className="relative">
                  <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <input
                    type="search"
                    placeholder="Search tools..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 rounded-lg bg-input border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                {/* Categories Filter */}
                <div className="flex flex-wrap gap-2">
                  <button className="px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium">
                    All Tools
                  </button>
                  {categories.map((category) => (
                    <button
                      key={category}
                      className="px-4 py-2 rounded-full bg-secondary/30 text-foreground text-sm font-medium hover:bg-secondary/50 transition-colors border border-border"
                    >
                      {category}
                    </button>
                  ))}
                </div>

                {/* Tools Grid */}
                {filteredTools.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredTools.map((tool) => (
                      <ToolCard key={tool.id} tool={tool} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 bg-card border border-border rounded-lg">
                    <p className="text-muted-foreground">No tools found</p>
                  </div>
                )}
              </div>
            </main>
          </div>
        </div>
  )
}
