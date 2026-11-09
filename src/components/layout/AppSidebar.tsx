import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  BarChart3,
  BookOpenCheck,
  ChevronsUpDown,
  ClipboardList,
  FolderOpen,
  LayoutDashboard,
  LogOut,
  MessagesSquare,
  Route as RouteIcon,
  Settings,
  WandSparkles,
} from "lucide-react";

import { Logo } from "@/components/brand/Logo";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { initials } from "@/lib/format";
import { useStore } from "@/lib/store";

export const NAV_ITEMS = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "My Materials", url: "/materials", icon: FolderOpen },
  { title: "AI Tutor", url: "/tutor", icon: MessagesSquare },
  { title: "Content Studio", url: "/studio", icon: WandSparkles },
  { title: "Practice & Assessments", url: "/practice", icon: ClipboardList },
  { title: "My Competencies", url: "/competencies", icon: BarChart3 },
  { title: "Learning Plan", url: "/plan", icon: RouteIcon },
  { title: "Profile & Settings", url: "/settings", icon: Settings },
] as const;

export function AppSidebar() {
  const { profile, tasks } = useStore();
  const { setOpenMobile, isMobile } = useSidebar();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isActive = (url: string) => pathname === url || pathname.startsWith(`${url}/`);
  const pendingToday = tasks.filter((t) => !t.done && t.week === 1).length;

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="px-3 py-4">
        <Link to="/dashboard" aria-label="Know Flow AI home" className="flex items-center px-1 group-data-[collapsible=icon]:px-0">
          <Logo className="group-data-[collapsible=icon]:[&>span:last-child]:hidden" />
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Learn</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-0.5">
              {NAV_ITEMS.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton
                    asChild
                    isActive={isActive(item.url)}
                    tooltip={item.title}
                    className="h-9 font-medium data-[active=true]:bg-sidebar-accent data-[active=true]:font-semibold data-[active=true]:text-sidebar-accent-foreground"
                  >
                    <Link to={item.url} onClick={() => isMobile && setOpenMobile(false)}>
                      <item.icon className="size-4" />
                      <span>{item.title}</span>
                      {item.url === "/plan" && pendingToday > 0 && (
                        <span className="ml-auto rounded-full bg-primary px-1.5 text-[10px] font-bold leading-4 text-primary-foreground group-data-[collapsible=icon]:hidden">
                          {pendingToday}
                        </span>
                      )}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup className="mt-auto group-data-[collapsible=icon]:hidden">
          <div className="rounded-xl border bg-primary-soft p-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-primary">
              <BookOpenCheck className="size-3.5" /> Weekly goal
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              {tasks.filter((t) => t.week === 1 && t.done).length} of {tasks.filter((t) => t.week === 1).length} tasks done this week
            </p>
          </div>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t p-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton size="lg" className="data-[state=open]:bg-sidebar-accent" aria-label="Account menu">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-secondary text-xs font-bold text-secondary-foreground">
                {initials(profile.name)}
              </span>
              <span className="grid min-w-0 flex-1 text-left leading-tight">
                <span className="truncate text-sm font-semibold">{profile.name}</span>
                <span className="truncate text-xs text-muted-foreground">{profile.email}</span>
              </span>
              <ChevronsUpDown className="ml-auto size-4 text-muted-foreground" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent side="top" align="start" className="w-56">
            <DropdownMenuLabel className="text-xs text-muted-foreground">Signed in as {profile.name}</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={() => void navigate({ to: "/settings" })}>
              <Settings className="size-4" /> Profile & Settings
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => void navigate({ to: "/login" })}>
              <LogOut className="size-4" /> Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
