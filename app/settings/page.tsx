'use client'

import { useState } from 'react'
import { Sidebar } from '@/components/sidebar'
import { Topbar } from '@/components/topbar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/lib/auth-context'
import { User, Building2, Bell, Shield, Save } from 'lucide-react'

export default function SettingsPage() {
  const { user, organization } = useAuth()
  const [activeTab, setActiveTab] = useState<'profile' | 'organization' | 'notifications' | 'security'>('profile')
  const [saveSuccess, setSaveSuccess] = useState(false)

  const handleSave = () => {
    setSaveSuccess(true)
    setTimeout(() => setSaveSuccess(false), 2000)
  }

  return (
      <div className="flex h-screen bg-background">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Topbar />
          <main className="flex-1 overflow-auto p-6">
            <div className="space-y-6">
              {/* Header */}
              <div>
                <h1 className="text-3xl font-bold text-foreground">Settings</h1>
                <p className="text-muted-foreground mt-2">Manage your profile and preferences</p>
              </div>

              {/* Tabs */}
              <div className="flex gap-1 border-b border-border pb-0 flex-wrap">
                {[
                  { id: 'profile' as const, label: 'Profile', icon: User },
                  { id: 'organization' as const, label: 'Organization', icon: Building2 },
                  { id: 'notifications' as const, label: 'Notifications', icon: Bell },
                  { id: 'security' as const, label: 'Security', icon: Shield },
                ].map((tab) => {
                  const Icon = tab.icon
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
                        activeTab === tab.id
                          ? 'border-primary text-primary'
                          : 'border-transparent text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {tab.label}
                    </button>
                  )
                })}
              </div>

              {/* Success Message */}
              {saveSuccess && (
                <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20 text-green-700 text-sm">
                  Settings saved successfully!
                </div>
              )}

              {/* Content */}
              {activeTab === 'profile' && (
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle>Profile Settings</CardTitle>
                    <CardDescription>Manage your personal account information</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center gap-6">
                      <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center text-2xl font-bold text-primary">
                        {user?.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')
                          .toUpperCase()}
                      </div>
                      <div>
                        <Button variant="outline" className="border-border hover:bg-secondary/30 bg-transparent">
                          Change Avatar
                        </Button>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-foreground">Full Name</label>
                        <input
                          type="text"
                          defaultValue={user?.name}
                          className="w-full mt-2 px-4 py-2 rounded-lg bg-input border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium text-foreground">Email</label>
                        <input
                          type="email"
                          defaultValue={user?.email}
                          className="w-full mt-2 px-4 py-2 rounded-lg bg-input border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium text-foreground">Role</label>
                        <div className="mt-2 px-4 py-2 rounded-lg bg-secondary/30 border border-border text-foreground capitalize">
                          {user?.role}
                        </div>
                      </div>
                    </div>

                    <Button onClick={handleSave} className="gap-2 bg-primary hover:bg-primary/90">
                      <Save className="w-4 h-4" />
                      Save Changes
                    </Button>
                  </CardContent>
                </Card>
              )}

              {activeTab === 'organization' && (
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle>Organization Settings</CardTitle>
                    <CardDescription>Manage organization details and members</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-foreground">Organization Name</label>
                        <input
                          type="text"
                          defaultValue={organization?.name}
                          className="w-full mt-2 px-4 py-2 rounded-lg bg-input border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium text-foreground">Description</label>
                        <textarea
                          defaultValue={organization?.description}
                          className="w-full mt-2 px-4 py-2 rounded-lg bg-input border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                          rows={3}
                        />
                      </div>

                      <div className="p-4 rounded-lg bg-secondary/20 border border-border">
                        <p className="text-sm text-muted-foreground">Organization ID</p>
                        <p className="font-mono text-foreground mt-2">{organization?.id}</p>
                      </div>
                    </div>

                    <Button onClick={handleSave} className="gap-2 bg-primary hover:bg-primary/90">
                      <Save className="w-4 h-4" />
                      Save Changes
                    </Button>
                  </CardContent>
                </Card>
              )}

              {activeTab === 'notifications' && (
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle>Notification Preferences</CardTitle>
                    <CardDescription>Control how and when you receive notifications</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      { id: 'approvals', label: 'Approval Requests', description: 'Get notified when a request needs your approval' },
                      { id: 'mentions', label: 'Mentions', description: 'Get notified when someone mentions you' },
                      { id: 'comments', label: 'Comments', description: 'Get notified when someone comments on your requests' },
                      { id: 'updates', label: 'Status Updates', description: 'Get notified about request status changes' },
                    ].map((option) => (
                      <div key={option.id} className="flex items-center justify-between p-4 rounded-lg bg-secondary/20 border border-border hover:border-primary/50 transition-colors">
                        <div>
                          <p className="font-medium text-foreground">{option.label}</p>
                          <p className="text-sm text-muted-foreground">{option.description}</p>
                        </div>
                        <input
                          type="checkbox"
                          defaultChecked
                          className="w-4 h-4 rounded cursor-pointer accent-primary"
                        />
                      </div>
                    ))}

                    <Button onClick={handleSave} className="gap-2 bg-primary hover:bg-primary/90">
                      <Save className="w-4 h-4" />
                      Save Preferences
                    </Button>
                  </CardContent>
                </Card>
              )}

              {activeTab === 'security' && (
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle>Security Settings</CardTitle>
                    <CardDescription>Manage your password and security options</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-foreground">Current Password</label>
                        <input
                          type="password"
                          placeholder="••••••••"
                          className="w-full mt-2 px-4 py-2 rounded-lg bg-input border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium text-foreground">New Password</label>
                        <input
                          type="password"
                          placeholder="••••••••"
                          className="w-full mt-2 px-4 py-2 rounded-lg bg-input border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium text-foreground">Confirm Password</label>
                        <input
                          type="password"
                          placeholder="••••••••"
                          className="w-full mt-2 px-4 py-2 rounded-lg bg-input border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>
                    </div>

                    <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/20 text-sm text-amber-700">
                      <p>Password must be at least 8 characters and contain uppercase, lowercase, and numbers.</p>
                    </div>

                    <Button onClick={handleSave} className="gap-2 bg-primary hover:bg-primary/90">
                      <Save className="w-4 h-4" />
                      Update Password
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </main>
        </div>
      </div>
  )
}
