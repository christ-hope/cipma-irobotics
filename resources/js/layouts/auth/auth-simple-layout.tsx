import { Link } from '@inertiajs/react';
import AppLogoIcon from '@/components/app-logo-icon';
import type { AuthLayoutProps } from '@/types';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-background p-6 md:p-10">
            <div className="max-w-4xl w-full">
                <div className="grid md:grid-cols-2 gap-2 bg-linear-to-r from-green-600 to-blue-600 rounded-4xl shadow-2xl">
                    {/* Left side for menu and random image and content */}
                    <div className='text-gray-50 px-8 py-16 '>
                        {/* Text en haut + logo  */}
                        <div className="flex space-x-4 text-white">
                            <Link
                                href='/'
                                className="flex flex-col items-center gap-2 font-medium"
                            >
                                <div className="mb-1 flex h-9 w-9 items-center justify-center rounded-md">
                                    <AppLogoIcon className="size-9 fill-current text-white" />
                                </div>
                                <span className="sr-only">{title}</span>
                            </Link>
                            <div className='flex flex-col space-y-px'>

                            <h1 className="text-4xl font-mono font-black">
                                Cipma iRobotics
                            </h1>
                                <span className="text-xl font-mono font-light text-gray-50">Gestion Academique</span>
                            </div>
                        </div>
                    </div>
                    <div className='flex flex-col gap-8 bg-sidebar-accent px-8 py-16 rounded-l-4xl'>
                        <div className="space-y-2 text-center">
                            <h1 className="text-xl font-semibold">{title}</h1>
                            <p className="text-center text-sm text-muted-foreground">
                                {description}
                            </p>
                        </div>
                    {children}
                    </div>
                </div>
            </div>
        </div>
    );
}
