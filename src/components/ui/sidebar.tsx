"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

const SIDEBAR_WIDTH = "240px";
const SIDEBAR_WIDTH_ICON = "60px";
const SIDEBAR_COOKIE_NAME = "sidebar_state";

type SidebarContextValue = {
  state: "expanded" | "collapsed";
  open: boolean;
  setOpen: (open: boolean) => void;
  toggleSidebar: () => void;
};

const SidebarContext = React.createContext<SidebarContextValue | null>(null);

export function useSidebar() {
  const ctx = React.useContext(SidebarContext);
  if (!ctx) throw new Error("useSidebar must be used within SidebarProvider");
  return ctx;
}

interface SidebarProviderProps {
  defaultOpen?: boolean;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function SidebarProvider({
  defaultOpen = true,
  children,
  className,
  style,
}: SidebarProviderProps) {
  const [open, setOpen] = React.useState(defaultOpen);

  const toggleSidebar = React.useCallback(() => setOpen((v) => !v), []);

  const state: "expanded" | "collapsed" = open ? "expanded" : "collapsed";

  const ctx = React.useMemo(
    () => ({ state, open, setOpen, toggleSidebar }),
    [state, open, toggleSidebar]
  );

  return (
    <SidebarContext.Provider value={ctx}>
      <div
        data-sidebar-state={state}
        className={cn("flex h-screen w-full overflow-hidden", className)}
        style={
          {
            "--sidebar-width": SIDEBAR_WIDTH,
            "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
            ...style,
          } as React.CSSProperties
        }
      >
        {children}
      </div>
    </SidebarContext.Provider>
  );
}

interface SidebarProps {
  children: React.ReactNode;
  className?: string;
}

export function Sidebar({ children, className }: SidebarProps) {
  const { state } = useSidebar();
  return (
    <aside
      data-state={state}
      className={cn(
        "group/sidebar relative flex flex-col shrink-0 overflow-hidden transition-[width] duration-300 ease-in-out",
        "bg-sidebar text-sidebar-foreground",
        state === "expanded"
          ? "w-[var(--sidebar-width)]"
          : "w-[var(--sidebar-width-icon)]",
        className
      )}
    >
      {children}
    </aside>
  );
}

export function SidebarHeader({ children, className }: SidebarProps) {
  return (
    <div className={cn("flex flex-col gap-2 p-3", className)}>{children}</div>
  );
}

export function SidebarContent({ children, className }: SidebarProps) {
  return (
    <div className={cn("flex flex-col flex-1 overflow-y-auto overflow-x-hidden gap-1 px-2", className)}>
      {children}
    </div>
  );
}

export function SidebarFooter({ children, className }: SidebarProps) {
  return (
    <div className={cn("flex flex-col gap-1 p-2 mt-auto", className)}>
      {children}
    </div>
  );
}

export function SidebarGroup({ children, className }: SidebarProps) {
  return (
    <div className={cn("flex flex-col gap-0.5", className)}>{children}</div>
  );
}

export function SidebarGroupLabel({ children, className }: SidebarProps) {
  const { state } = useSidebar();
  return (
    <div
      className={cn(
        "px-2 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-sidebar-foreground/40 transition-all duration-200",
        state === "collapsed" && "opacity-0 h-0 py-0 overflow-hidden",
        className
      )}
    >
      {children}
    </div>
  );
}

export function SidebarMenu({ children, className }: SidebarProps) {
  return <ul className={cn("flex flex-col gap-0.5", className)}>{children}</ul>;
}

export function SidebarMenuItem({ children, className }: SidebarProps) {
  return <li className={cn("list-none", className)}>{children}</li>;
}

interface SidebarMenuButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  isActive?: boolean;
  tooltip?: string;
}

export function SidebarMenuButton({
  asChild,
  isActive,
  tooltip,
  children,
  className,
  ...props
}: SidebarMenuButtonProps) {
  const { state } = useSidebar();
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-active={isActive}
      title={state === "collapsed" ? tooltip : undefined}
      className={cn(
        "group/btn relative flex items-center gap-3 w-full rounded-lg px-2.5 py-2 text-sm font-medium transition-colors duration-150 outline-none",
        "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent",
        "data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-foreground",
        state === "collapsed" && "justify-center px-0",
        className
      )}
      {...props}
    >
      {children}
    </Comp>
  );
}

export function SidebarMenuButtonLabel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { state } = useSidebar();
  return (
    <span
      className={cn(
        "truncate transition-all duration-200",
        state === "collapsed" && "w-0 opacity-0 overflow-hidden",
        className
      )}
    >
      {children}
    </span>
  );
}

interface SidebarTriggerProps {
  className?: string;
}

export function SidebarTrigger({ className }: SidebarTriggerProps) {
  const { toggleSidebar, state } = useSidebar();
  return (
    <button
      onClick={toggleSidebar}
      title={state === "expanded" ? "Collapse sidebar" : "Expand sidebar"}
      className={cn(
        "flex items-center justify-center w-8 h-8 rounded-lg text-sidebar-foreground/50 hover:text-sidebar-foreground hover:bg-sidebar-accent transition-colors",
        className
      )}
    >
      {state === "expanded" ? (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="18" height="18" x="3" y="3" rx="2" />
          <path d="M9 3v18" />
          <path d="m16 15-3-3 3-3" />
        </svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="18" height="18" x="3" y="3" rx="2" />
          <path d="M9 3v18" />
          <path d="m14 9 3 3-3 3" />
        </svg>
      )}
    </button>
  );
}

export function SidebarInset({ children, className }: SidebarProps) {
  return (
    <main className={cn("flex flex-1 flex-col overflow-hidden min-w-0", className)}>
      {children}
    </main>
  );
}

export function SidebarSeparator({ className }: { className?: string }) {
  return <hr className={cn("border-sidebar-border mx-2 my-1", className)} />;
}
