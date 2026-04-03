import { Link, usePage } from '@inertiajs/react';

import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import AppLogo from './app-logo';
import { dashboard } from '@/routes';

import { useAuth } from '@/hooks/useAuth';
import { useSidebar } from '@/hooks/useSidebar';

export function AppSidebar({ sidebarTheme }: { sidebarTheme?: string }) {
    const { user } = useAuth();
    const sidebar = useSidebar();
    const { props }= usePage() as any;

    return (
        <Sidebar collapsible="icon" variant="sidebar" data-sidebar-theme={sidebarTheme || 'slate'} {...props}>
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={sidebar} />
            </SidebarContent>

            <SidebarFooter>
                <NavUser user={user!}/>
            </SidebarFooter>
        </Sidebar>
    );
}
