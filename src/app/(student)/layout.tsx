import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { RightChatSidebar } from "@/components/layout/RightChatSidebar";

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar role="student" />
      <SidebarInset>
        <div className="flex-1 overflow-y-auto bg-surface px-6 py-6">
          {children}
        </div>
      </SidebarInset>
      <RightChatSidebar />
    </SidebarProvider>
  );
}
