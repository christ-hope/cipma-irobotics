import { usePage } from '@inertiajs/react';
import { AppContent } from '@/components/app-content';
import { AppShell } from '@/components/app-shell';
import { AppSidebar } from '@/components/app-sidebar';
import { AppSidebarHeader } from '@/components/app-sidebar-header';
import type { AppLayoutProps, BreadcrumbItem } from '@/types';

export default function AppSidebarLayout({ children }: { children: React.ReactNode }) {
    const { breadcrumbs, sidebarTheme } = usePage().props as any
    return (
        <AppShell variant="sidebar">
            <AppSidebar sidebarTheme={sidebarTheme} />
            <AppContent variant="sidebar" className="overflow-x-hidden">
                <AppSidebarHeader breadcrumbs={breadcrumbs} />
                {children}
            </AppContent>
        </AppShell>
    );
}
