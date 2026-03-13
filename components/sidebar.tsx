// 'use client'

// import Link from 'next/link'
// import { usePathname } from 'next/navigation'
// import {
//   LayoutDashboard,
//   CheckCircle2,
//   Workflow,
//   ClipboardList,
//   Package,
//   BarChart3,
//   Bell,
//   Settings,
//   LogOut,
// } from 'lucide-react'
// import { useAuth } from '@/lib/auth-context'
// import { hasPermission } from '@/lib/rbac'
// import { Button } from '@/components/ui/button'

// const menuItems = [
//   {
//     icon: LayoutDashboard,
//     label: 'Dashboard',
//     href: '/dashboard',
//     resource: 'dashboard',
//   },
//   {
//     icon: CheckCircle2,
//     label: 'Processes',
//     href: '/processes',
//     resource: 'processes',
//   },
//   {
//     icon: Workflow,
//     label: 'Workflows',
//     href: '/workflows',
//     resource: 'workflows',
//   },
//   {
//     icon: ClipboardList,
//     label: 'Requests',
//     href: '/requests',
//     resource: 'requests',
//   },
//   {
//     icon: Package,
//     label: 'Tools',
//     href: '/tools',
//     resource: 'tools',
//   },
//   {
//     icon: BarChart3,
//     label: 'Analytics',
//     href: '/analytics',
//     resource: 'analytics',
//   },
// ]

// export function Sidebar() {
//   const pathname = usePathname()
//   const { user, logout } = useAuth()

//   if (!user) return null

//   return (
//     <aside className="w-64 bg-sidebar-background border-r border-sidebar-border overflow-y-auto flex-shrink-0">
//       <nav className="p-6 space-y-2">
//         {menuItems.map((item) => {
//           const Icon = item.icon
//           const isActive = pathname.startsWith(item.href)
//           const canAccess = hasPermission(user.role, item.resource, 'read')

//           if (!canAccess) return null

//           return (
//             <Link
//               key={item.href}
//               href={item.href}
//               className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
//                 isActive
//                   ? 'bg-sidebar-primary text-sidebar-primary-foreground'
//                   : 'text-sidebar-foreground hover:bg-sidebar-accent'
//               }`}
//             >
//               <Icon className="w-5 h-5 flex-shrink-0" />
//               <span className="font-medium">{item.label}</span>
//             </Link>
//           )
//         })}
//       </nav>

//       <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-sidebar-border bg-sidebar-background space-y-3">
//         <Link href="/notifications">
//           <Button
//             variant="ghost"
//             className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent"
//           >
//             <Bell className="w-5 h-5 mr-3" />
//             Notifications
//           </Button>
//         </Link>
//         <Link href="/settings">
//           <Button
//             variant="ghost"
//             className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent"
//           >
//             <Settings className="w-5 h-5 mr-3" />
//             Settings
//           </Button>
//         </Link>
//         <Button
//           onClick={logout}
//           variant="ghost"
//           className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent"
//         >
//           <LogOut className="w-5 h-5 mr-3" />
//           Sign Out
//         </Button>
//       </div>
//     </aside>
//   )
// }

//-----------------------------------------------------//
// 'use client'

// import Link from 'next/link'
// import { usePathname } from 'next/navigation'
// import {
//   LayoutDashboard,
//   CheckCircle2,
//   Workflow,
//   ClipboardList,
//   Package,
//   BarChart3,
//   Bell,
//   Settings,
//   LogOut,
// } from 'lucide-react'
// import { useAuth } from '@/lib/auth-context'
// import { hasPermission } from '@/lib/rbac'
// import { Button } from '@/components/ui/button'

// const menuItems = [
//   {
//     icon: LayoutDashboard,
//     label: 'Dashboard',
//     href: '/dashboard',
//     resource: 'dashboard',
//   },
//   {
//     icon: CheckCircle2,
//     label: 'Processes',
//     href: '/processes',
//     resource: 'processes',
//   },
//   {
//     icon: Workflow,
//     label: 'Workflows',
//     href: '/workflows',
//     resource: 'workflows',
//   },
//   {
//     icon: ClipboardList,
//     label: 'Requests',
//     href: '/requests',
//     resource: 'requests',
//   },
//   {
//     icon: Package,
//     label: 'Tools',
//     href: '/tools',
//     resource: 'tools',
//   },
//   // {
//   //   icon: BarChart3,
//   //   label: 'Analytics',
//   //   href: '/analytics',
//   //   resource: 'analytics',
//   // },
// ]

// export function Sidebar() {
//   const pathname = usePathname()
//   const { user, logout } = useAuth()

//   if (!user) return null

//   return (
//     <aside className="w-64 bg-sidebar-background border-r border-sidebar-border flex-shrink-0 flex flex-col">
//       <nav className="p-6 space-y-2 flex-1 overflow-y-auto">
//         {menuItems.map((item) => {
//           const Icon = item.icon
//           const isActive = pathname.startsWith(item.href)
//           const canAccess = hasPermission(user.role, item.resource, 'read')

//           if (!canAccess) return null

//           return (
//             <Link
//               key={item.href}
//               href={item.href}
//               className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
//                 isActive
//                   ? 'bg-sidebar-primary text-sidebar-primary-foreground'
//                   : 'text-sidebar-foreground hover:bg-sidebar-accent'
//               }`}
//             >
//               <Icon className="w-5 h-5 flex-shrink-0" />
//               <span className="font-medium">{item.label}</span>
//             </Link>
//           )
//         })}
//       </nav>

//       <div className="p-6 border-t border-sidebar-border bg-sidebar-background space-y-2 flex-shrink-0">
//         <Link href="/notifications" className="block">
//           <Button
//             variant="ghost"
//             className="w-full justify-start px-4 py-3 text-sidebar-foreground hover:bg-sidebar-accent"
//           >
//             <Bell className="w-5 h-5 mr-3 flex-shrink-0" />
//             <span>Notifications</span>
//           </Button>
//         </Link>
//         <Link href="/settings" className="block">
//           <Button
//             variant="ghost"
//             className="w-full justify-start px-4 py-3 text-sidebar-foreground hover:bg-sidebar-accent"
//           >
//             <Settings className="w-5 h-5 mr-3 flex-shrink-0" />
//             <span>Settings</span>
//           </Button>
//         </Link>
//         <Button
//           onClick={logout}
//           variant="ghost"
//           className="w-full justify-start px-4 py-3 text-sidebar-foreground hover:bg-sidebar-accent"
//         >
//           <LogOut className="w-5 h-5 mr-3 flex-shrink-0" />
//           <span>Sign Out</span>
//         </Button>
//       </div>
//     </aside>
//   )
// }


'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  CheckCircle2,
  Workflow,
  ClipboardList,
  Package,
  Bell,
  Settings,
  LogOut,
} from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { hasPermission } from '@/lib/rbac'
import { Button } from '@/components/ui/button'

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard', resource: 'dashboard' },
  { icon: CheckCircle2, label: 'Processes', href: '/processes', resource: 'processes' },
  { icon: Workflow, label: 'Workflows', href: '/workflows', resource: 'workflows' },
  { icon: ClipboardList, label: 'Requests', href: '/requests', resource: 'requests' },
  { icon: Package, label: 'Tools', href: '/tools', resource: 'tools' },
]

export function Sidebar() {
  const pathname = usePathname()
  const { user, logout } = useAuth()

  if (!user) return null

  return (
    <aside className="w-64 bg-sidebar-background border-r border-sidebar-border flex-shrink-0 flex flex-col h-screen">
      {/* BRANDING SECTION - Moved from Topbar */}
      <div className="h-16 flex items-center px-6 border-b border-sidebar-border/50">
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">OP</span>
          </div>
          <span className="font-bold text-lg text-foreground">OpsPulse</span>
        </Link>
      </div>

      {/* NAVIGATION */}
      <nav className="p-4 space-y-4 flex-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname.startsWith(item.href)
          const canAccess = hasPermission(user.role, item.resource, 'read')

          if (!canAccess) return null

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent'
              }`}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              <span className="font-medium">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      {/* BOTTOM ACTIONS */}
      <div className="p-4 border-t border-sidebar-border bg-sidebar-background space-y-4 flex-shrink-0">
        <Link href="/notifications" className="block">
          <Button
            variant="ghost"
            className="w-full justify-start px-4 py-3 text-sidebar-foreground hover:bg-sidebar-accent"
          >
            <Bell className="w-5 h-5 mr-3 flex-shrink-0" />
            <span>Notifications</span>
          </Button>
        </Link>
        <Link href="/settings" className="block">
          <Button
            variant="ghost"
            className="w-full justify-start px-4 py-3 text-sidebar-foreground hover:bg-sidebar-accent"
          >
            <Settings className="w-5 h-5 mr-3 flex-shrink-0" />
            <span>Settings</span>
          </Button>
        </Link>
        <Button
          onClick={logout}
          variant="ghost"
          className="w-full justify-start px-4 py-3 text-sidebar-foreground hover:bg-sidebar-accent"
        >
          <LogOut className="w-5 h-5 mr-3 flex-shrink-0" />
          <span>Sign Out</span>
        </Button>
      </div>
    </aside>
  )
}