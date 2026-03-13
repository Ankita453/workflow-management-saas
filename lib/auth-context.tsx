'use client'

import React, { createContext, useContext, useState, useCallback } from 'react'
import type { User, Organization } from './types'
import { mockCurrentUser, mockOrganizations } from './mock-data'

interface AuthContextType {
  user: User | null
  organization: Organization | null
  organizations: Organization[]
  isLoggedIn: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  switchOrganization: (organizationId: string) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [organization, setOrganization] = useState<Organization | null>(null)
  const [organizations] = useState<Organization[]>(mockOrganizations)

  const login = useCallback(async (email: string, _password: string) => {
    // Mock login - accepts any email/password combination
    await new Promise((resolve) => setTimeout(resolve, 500))
    const newUser = {
      ...mockCurrentUser,
      email,
      name: email.split('@')[0],
      organizationId: mockOrganizations[0].id,
    }
    setUser(newUser)
    setOrganization(mockOrganizations[0])
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    setOrganization(null)
  }, [])

  const switchOrganization = useCallback((organizationId: string) => {
    const org = organizations.find((o) => o.id === organizationId)
    if (org) {
      setOrganization(org)
      if (user) {
        setUser({ ...user, organizationId })
      }
    }
  }, [organizations, user])

  const value: AuthContextType = {
    user,
    organization,
    organizations,
    isLoggedIn: !!user,
    login,
    logout,
    switchOrganization,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
