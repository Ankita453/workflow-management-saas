// 'use client'

// import Link from 'next/link'
// import { ChevronDown, Search, Menu } from 'lucide-react'
// import { useAuth } from '@/lib/auth-context'
// import { Button } from '@/components/ui/button'
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from '@/components/ui/dropdown-menu'

// export function Topbar() {
//   const { user, organization, organizations, switchOrganization } = useAuth()

//   if (!user || !organization) return null

//   return (
//     <header className="h-16 bg-card border-b border-border flex items-center px-6">
//       <div className="flex items-center justify-between w-full">
//         <div className="flex items-center gap-4">
//           <Link href="/dashboard" className="flex items-center gap-2">
//             <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
//               <span className="text-primary-foreground font-bold text-sm">OP</span>
//             </div>
//             <span className="font-bold text-lg text-foreground hidden sm:inline">OpsPulse</span>
//           </Link>
//         </div>

//         <div className="flex items-center gap-4 ml-auto">
//           <div className="relative hidden lg:flex items-center">
//             <Search className="absolute left-3 w-4 h-4 text-muted-foreground" />
//             <input
//               type="search"
//               placeholder="Search..."
//               className="pl-10 pr-4 py-2 rounded-lg bg-input border border-border text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
//             />
//           </div>

//           {organizations.length > 1 && (
//             <DropdownMenu>
//               <DropdownMenuTrigger asChild>
//                 <Button
//                   variant="outline"
//                   className="gap-2 border-border hover:bg-secondary/30 bg-transparent"
//                 >
//                   {organization.name}
//                   <ChevronDown className="w-4 h-4" />
//                 </Button>
//               </DropdownMenuTrigger>
//               <DropdownMenuContent align="end" className="w-56 bg-card border-border">
//                 <DropdownMenuLabel className="text-muted-foreground">Organizations</DropdownMenuLabel>
//                 <DropdownMenuSeparator className="bg-border" />
//                 {organizations.map((org) => (
//                   <DropdownMenuItem
//                     key={org.id}
//                     onClick={() => switchOrganization(org.id)}
//                     className={`cursor-pointer ${
//                       org.id === organization.id ? 'bg-primary/10 text-primary' : ''
//                     }`}
//                   >
//                     {org.name}
//                   </DropdownMenuItem>
//                 ))}
//               </DropdownMenuContent>
//             </DropdownMenu>
//           )}

//           <DropdownMenu>
//             <DropdownMenuTrigger asChild>
//               <Button
//                 variant="ghost"
//                 className="gap-2 text-foreground hover:bg-secondary/30"
//               >
//                 <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
//                   <span className="text-xs font-semibold text-primary">
//                     {user.name
//                       .split(' ')
//                       .map((n) => n[0])
//                       .join('')
//                       .toUpperCase()}
//                   </span>
//                 </div>
//                 <span className="hidden sm:inline">{user.name}</span>
//                 <ChevronDown className="w-4 h-4" />
//               </Button>
//             </DropdownMenuTrigger>
//             <DropdownMenuContent align="end" className="w-56 bg-card border-border">
//               <DropdownMenuLabel className="text-foreground">{user.name}</DropdownMenuLabel>
//               <p className="px-2 py-1 text-xs text-muted-foreground">{user.email}</p>
//               <DropdownMenuSeparator className="bg-border" />
//               <DropdownMenuItem className="cursor-pointer">Profile Settings</DropdownMenuItem>
//               <DropdownMenuItem className="cursor-pointer">Preferences</DropdownMenuItem>
//               <DropdownMenuSeparator className="bg-border" />
//               <DropdownMenuItem className="cursor-pointer">Help & Support</DropdownMenuItem>
//             </DropdownMenuContent>
//           </DropdownMenu>
//         </div>
//       </div>
//     </header>
//   )
// }


'use client'

import { ChevronDown, Search } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export function Topbar() {
  const { user, organization, organizations, switchOrganization } = useAuth()

  if (!user || !organization) return null

  return (
    <header className="h-16 bg-card border-b border-border flex items-center px-6 sticky top-0 z-10">
      <div className="flex items-center justify-between w-full">
        {/* SEARCH BAR */}
        <div className="relative flex items-center">
          <Search className="absolute left-3 w-4 h-4 text-muted-foreground" />
          <input
            type="search"
            placeholder="Search..."
            className="pl-10 pr-4 py-2 w-64 rounded-lg bg-input border border-border text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* RIGHT SECTION: ORG & USER */}
        <div className="flex items-center gap-4">
          {organizations.length > 1 && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2 border-border bg-transparent">
                  {organization.name}
                  <ChevronDown className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>Organizations</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {organizations.map((org) => (
                  <DropdownMenuItem
                    key={org.id}
                    onClick={() => switchOrganization(org.id)}
                    className={org.id === organization.id ? 'bg-primary/10 text-primary' : ''}
                  >
                    {org.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-xs font-semibold text-primary">
                    {user.name.split(' ').map((n) => n[0]).join('').toUpperCase()}
                  </span>
                </div>
                <span className="hidden sm:inline">{user.name}</span>
                <ChevronDown className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>{user.name}</DropdownMenuLabel>
              <p className="px-2 py-1 text-xs text-muted-foreground">{user.email}</p>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Profile Settings</DropdownMenuItem>
              <DropdownMenuItem>Help & Support</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}