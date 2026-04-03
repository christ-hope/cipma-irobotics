import type { Auth } from '@/types/auth';
import type { AppConfig, Flash, SidebarItem } from '@/types/config';

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            name: string;
            auth: Auth;
            sidebar: SidebarItem[]
            flash: Flash
            app: AppConfig
            currentRoute: string
            sidebarOpen: boolean;
            [key: string]: unknown;
        };
    }
}
