"use client";

import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/user-context';
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarFooter, SidebarTrigger, SidebarInset, SidebarRail } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import { UserNav } from '@/components/layout/user-nav';
import { Logo } from '@/components/core/logo';
import { Button } from '@/components/ui/button';
import { Moon, Sun } from 'lucide-react'; // Assuming you might add theme toggle
import { Skeleton } from '@/components/ui/skeleton';


export default function AppLayout({ children }: { children: ReactNode }) {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace('/login');
    }
  }, [user, isLoading, router]);

  if (isLoading || !user) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-background">
        {/* Basic skeleton loader for app shell */}
        <div className="flex flex-col items-center space-y-4">
            <Skeleton className="h-12 w-12 rounded-full" />
            <Skeleton className="h-4 w-[250px]" />
            <Skeleton className="h-4 w-[200px]" />
        </div>
      </div>
    );
  }
  
  // Collapsible can be 'icon', 'offcanvas', or 'none'. 'icon' is good for desktop.
  // 'offcanvas' is typically default for mobile by the Sidebar component.
  return (
    <SidebarProvider defaultOpen={true} open={true} > 
      <Sidebar collapsible="icon" variant="sidebar" side="left">
        <SidebarHeader className="p-4 border-b border-sidebar-border">
          <Logo />
        </SidebarHeader>
        <SidebarContent>
          <SidebarNav />
        </SidebarContent>
        <SidebarFooter className="p-2 border-t border-sidebar-border">
          {/* Footer content if any, e.g. theme toggle */}
        </SidebarFooter>
      </Sidebar>
      <SidebarRail /> {/* Adds the draggable rail to resize sidebar */}
      <SidebarInset>
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between gap-4 border-b bg-background px-4 shadow-sm sm:px-6">
          <div className="flex items-center gap-2">
            <SidebarTrigger className="md:hidden" /> {/* Mobile menu trigger */}
            <div className="hidden md:block">
              <h1 className="text-xl font-semibold font-headline">Dashboard</h1> {/* Example Title */}
            </div>
          </div>
          <UserNav />
        </header>
        <main className="flex-1 p-4 sm:p-6 md:p-8 bg-background">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
