'use client'

import { Suspense } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { UserButton, useUser } from '@clerk/nextjs'
import {
  LuPackage,
  LuSend,
  LuInbox,
  LuArrowLeft,
} from 'react-icons/lu'

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from '@/components/ui/sidebar'

const NAV = [
  { href: '/dashboard/listings', label: 'My listings', icon: LuPackage },
  { href: '/dashboard/requests', label: 'My requests', icon: LuSend },
  { href: '/dashboard/incoming', label: 'Incoming requests', icon: LuInbox },
]

export default function AppSidebar() {
  const pathname = usePathname()
  const { state } = useSidebar()
  const { user } = useUser()
  const collapsed = state === 'collapsed'

  return (
    <Sidebar collapsible="icon" variant="inset">
      <SidebarHeader className="border-b border-sidebar-border pb-3">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              render={<Link href="/" />}
              size="lg"
              tooltip="Lendloop home"
              className="flex w-full items-center gap-3 hover:bg-transparent active:bg-transparent"
            >
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-black text-sm font-black text-white select-none">
                L
              </span>
              {!collapsed && (
                <span className="text-base font-black tracking-tight text-sidebar-foreground">
                  Lendloop
                </span>
              )}
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent className="pt-2">
        <SidebarGroup>
          <SidebarGroupLabel className="text-[11px] font-semibold uppercase tracking-widest text-sidebar-foreground/40 px-2 mb-1">
            Dashboard
          </SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              {NAV.map(({ href, label, icon: Icon }) => {
                const isActive = pathname === href || pathname.startsWith(`${href}/`)

                return (
                  <SidebarMenuItem key={href}>
                    <SidebarMenuButton
                      render={<Link href={href} />}
                      isActive={isActive}
                      tooltip={label}
                      className={[
                        'flex w-full items-center gap-3 rounded-lg transition-colors',
                        isActive
                          ? 'bg-sidebar-accent text-sidebar-accent-foreground font-medium'
                          : 'text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/60',
                      ].join(' ')}
                    >
                      <Icon className={`size-4 shrink-0 ${isActive ? 'text-grey-800' : ''}`} />
                      <span>{label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border pt-3">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              render={<Link href="/" />}
              tooltip="Back to site"
              className="flex w-full items-center gap-3 text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent/60 rounded-lg transition-colors"
            >
              <LuArrowLeft className="size-4 shrink-0" />
              <span>Back Home</span>
            </SidebarMenuButton>
          </SidebarMenuItem>

          <SidebarMenuItem>
            <div className="flex items-center gap-2.5 px-2 py-1.5">
              <Suspense fallback={<span className="size-7 rounded-full bg-sidebar-accent animate-pulse" />}>
                <UserButton
                  userProfileMode="navigation"
                  userProfileUrl="/profile"
                />
              </Suspense>

              {!collapsed && user && (
                <span className="truncate text-sm font-medium text-sidebar-foreground leading-none">
                  {user.fullName ?? user.username ?? user.primaryEmailAddress?.emailAddress}
                </span>
              )}
            </div>
          </SidebarMenuItem>

        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}