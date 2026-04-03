import { usePage } from '@inertiajs/react'
import type { SidebarItem } from '@/types/config'

export function useSidebar() {
    const { sidebar } = usePage().props
    return sidebar as SidebarItem[]
}