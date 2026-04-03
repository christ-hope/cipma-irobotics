
import { Head, Link, usePage } from '@inertiajs/react'
import { ReactNode } from 'react'
import { BookOpen } from 'lucide-react'
import { dashboard } from '@/routes'

interface Props {
    children: ReactNode
    title?: string
}

export default function GuestLayout({ children, title }: Props) {
    const { app, auth } = usePage().props;

    return (
        <>
            {title && <Head title={title} />}

            <div className="min-h-screen bg-linear-to-br from-green-50 via-white to-blue-50">
                {/* Navbar */}
                <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between h-16">
                            <Link href="/" className="flex items-center gap-2">
                                <div className="w-10 h-10 bg-linear-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center">
                                    <BookOpen className="w-6 h-6 text-white" />
                                </div>
                                <span className="text-xl font-bold bg-linear-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                                    {app.name}
                                </span>
                            </Link>

                            {auth.user ? (
                                <Link href={dashboard()} className="inline-block rounded-sm border border-[#19140035] px-5 py-1.5 text-sm leading-normal text-[#1b1b18] hover:border-[#1915014a] dark:border-[#3E3E3A] dark:text-[#EDEDEC] dark:hover:border-[#62605b]">
                                    Dashboard
                                </Link>
                            ) : (
                                <div className="flex items-center gap-4">
                                    <Link href="/apply" className="text-gray-600 hover:text-gray-900 font-medium transition">
                                        Candidater
                                    </Link>
                                    <Link href="/login" className="px-4 py-2 bg-linear-to-r from-green-600 to-green-700 text-white rounded-lg font-medium hover:from-green-700 hover:to-green-800 transition">
                                        Connexion
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </nav>

                {/* Content */}
                {children}

                {/* Footer */}
                <footer className="bg-gray-900 text-gray-300 py-8 mt-12">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <p>© {new Date().getFullYear()} CRM Académique. Tous droits réservés.</p>
                    </div>
                </footer>
            </div>
        </>
    )
}