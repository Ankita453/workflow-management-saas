'use client'

import React from 'react'

import { Sidebar } from '@/components/sidebar'
import { Topbar } from '@/components/topbar'

interface DashboardWrapperProps {
  children: React.ReactNode
}

export function DashboardWrapper({ children }: DashboardWrapperProps) {
  return (
    <div className="flex flex-col h-screen bg-background">
      <Topbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
