export interface SidebarItem {
    key: string
    label: string
    icon: string
    url?: string
    children?: SidebarItem[]
}

export interface Flash {
    success?: string
    error?: string
    info?: string
}

export interface AppConfig {
    name: string
    locale: string
    currency: string
}

export type RouteParams = Record<string, string | number>