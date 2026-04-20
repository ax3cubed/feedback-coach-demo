"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  CheckSquare,
  FileSearch,
  BrainCircuit,
  Users,
  BarChart3,
  Settings,
  ArrowLeftRight,
  GraduationCap,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuButtonLabel,
  SidebarMenuItem,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

const studentNav = [
  { href: "/student", label: "Dashboard", icon: LayoutDashboard },
  { href: "/student/arc", label: "ARC Check", icon: BrainCircuit },
  { href: "/student/checklist", label: "Checklist", icon: CheckSquare },
  { href: "/student/audit", label: "Draft Audit", icon: FileSearch },
];

const staffNav = [
  { href: "/staff", label: "Dashboard", icon: LayoutDashboard },
  { href: "/staff", label: "Students", icon: Users },
  { href: "/staff", label: "Analytics", icon: BarChart3 },
  { href: "/staff", label: "Settings", icon: Settings },
];

interface AppSidebarProps {
  role: "student" | "staff";
}

function Logo() {
  const { state } = useSidebar();
  return (
    <div className={cn("flex items-center gap-2.5 px-1 py-1", state === "collapsed" && "justify-center px-0")}>
      <div className="w-8 h-8 rounded-lg bg-coach-blue flex items-center justify-center shrink-0">
        <GraduationCap size={16} color="white" strokeWidth={2.5} />
      </div>
      <div className={cn("flex flex-col min-w-0 transition-all duration-200", state === "collapsed" && "w-0 opacity-0 overflow-hidden")}>
        <span className="text-sm font-bold text-sidebar-foreground leading-tight truncate">Feedback Coach</span>
        <span className="text-[10px] text-sidebar-foreground/40 leading-tight">BUSI3020</span>
      </div>
    </div>
  );
}

function CollapseButton() {
  const { state } = useSidebar();
  return (
    <div className={cn("flex px-1", state === "collapsed" ? "justify-center px-0" : "justify-start")}>
      <SidebarTrigger />
    </div>
  );
}

export function AppSidebar({ role }: AppSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { state } = useSidebar();
  const nav = role === "student" ? studentNav : staffNav;

  return (
    <Sidebar>
      <SidebarHeader>
        <Logo />
        <CollapseButton />
      </SidebarHeader>

      <SidebarSeparator />

      <SidebarContent>
        <SidebarGroup className="pt-2">
          <SidebarGroupLabel>
            {role === "student" ? "Learning" : "Management"}
          </SidebarGroupLabel>
          <SidebarMenu>
            {nav.map(({ href, label, icon: Icon }) => (
              <SidebarMenuItem key={href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === href}
                  tooltip={label}
                >
                  <Link href={href} className="flex items-center gap-3">
                    <Icon size={18} className="shrink-0" />
                    <SidebarMenuButtonLabel>{label}</SidebarMenuButtonLabel>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarSeparator />
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip={role === "student" ? "Switch to Staff" : "Switch to Student"}
              onClick={() => router.push(role === "student" ? "/staff" : "/student")}
              className="text-sidebar-foreground/50 hover:text-sidebar-foreground"
            >
              <ArrowLeftRight size={16} className="shrink-0" />
              <SidebarMenuButtonLabel>
                {role === "student" ? "Staff View" : "Student View"}
              </SidebarMenuButtonLabel>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
