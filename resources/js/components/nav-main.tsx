import { Link } from '@inertiajs/react'
import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar'
import { useCurrentUrl } from '@/hooks/use-current-url'
import type { NavItem, SidebarItem } from '@/types'
import * as Icons from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

const getIcon = (icon?: string) => {
    if (!icon) return null
    const LucideIcon = (Icons as any)[icon]
    return LucideIcon ? <LucideIcon className="size-4" /> : null
}

export function NavMain({ items = [] }: { items: SidebarItem[] }) {
    return (
        <SidebarGroup className="px-2 py-0">
            <SidebarGroupLabel>Platform</SidebarGroupLabel>
            <SidebarMenu>
                {items.map((item) => (
                    <NavItemComponent key={item.key} item={item} />
                ))}
            </SidebarMenu>
        </SidebarGroup>
    )
}

function NavItemComponent({ item }: { item: SidebarItem }) {
    const { isCurrentUrl } = useCurrentUrl()
    const [open, setOpen] = useState(false)

    const hasChildren = item.children && item.children.length > 0

    // Si item avec sous-menu
    if (hasChildren) {
        return (
            <>
                <SidebarMenuItem>
                    <SidebarMenuButton
                        onClick={() => setOpen(!open)}
                        tooltip={{ children: item.label }}
                    >
                        {getIcon(item.icon)}
                        <span>{item.label}</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>

                {open && (
                    <div className="ml-6 space-y-1">
                        {item.children!.map((child) => (
                            <SidebarMenuItem key={child.key}>
                                <SidebarMenuButton
                                    asChild
                                    isActive={isCurrentUrl(child.url ?? '')}
                                    className={cn(
                                        "transition-colors",
                                        isCurrentUrl(child.url ?? '') && [
                                            "bg-sidebar-accent text-sidebar-accent-foreground font-medium",
                                            "data-[sidebar-theme=indigo]:bg-indigo-800/80 data-[sidebar-theme=indigo]:text-indigo-100",
                                            "data-[sidebar-theme=teal]:bg-teal-800/80 data-[sidebar-theme=teal]:text-teal-100",
                                            "data-[sidebar-theme=purple]:bg-purple-800/80 data-[sidebar-theme=purple]:text-purple-100",
                                            "data-[sidebar-theme=amber]:bg-amber-800/80 data-[sidebar-theme=amber]:text-amber-100",
                                            "data-[sidebar-theme=slate]:bg-slate-800/80 data-[sidebar-theme=slate]:text-slate-100",
                                        ]
                                    )}
                                >
                                    <Link href={child.url ?? ''} prefetch>
                                        {getIcon(child.icon)}
                                        <span>{child.label}</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        ))}
                    </div>
                )}
            </>
        )
    }

    return (
        <SidebarMenuItem>
            <SidebarMenuButton
                asChild
                isActive={isCurrentUrl(item.url ?? '')}
                tooltip={{ children: item.label }}
            >
                <Link href={item.url ?? ''} prefetch>
                    {getIcon(item.icon)}
                    <span>{item.label}</span>
                </Link>
            </SidebarMenuButton>
        </SidebarMenuItem>
    )
}