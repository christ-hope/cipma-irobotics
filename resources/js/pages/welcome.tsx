
import { Link } from '@inertiajs/react'
import GuestLayout from '@/layouts/guest-layout'
import { ArrowRight, BookOpen, Users, Award, CheckCircle } from 'lucide-react'

export default function Welcome({ canRegister = true }: { canRegister?: boolean }) {

    return (
        <GuestLayout title="Accueil">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
                {/* Hero */}
                <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
                    <div>
                        <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                            Votre parcours de
                            <span className="bg-linear-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                                {' '}formation professionnelle
                            </span>
                        </h1>
                        <p className="text-xl text-gray-600 mb-8">
                            Gérez vos inscriptions, suivez vos évaluations et obtenez vos certificats
                            en toute simplicité.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            {canRegister && (
                                <Link
                                    href="/apply"
                                    className="inline-flex items-center gap-2 px-6 py-3 bg-linear-to-r from-green-600 to-green-700 text-white rounded-lg font-semibold hover:from-green-700 hover:to-green-800 transition shadow-lg shadow-green-500/30"
                                >
                                    Soumettre ma candidature
                                    <ArrowRight className="w-5 h-5" />
                                </Link>
                            )}
                            <Link
                                href="/login"
                                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-gray-400 hover:bg-gray-50 transition"
                            >
                                Espace étudiant
                            </Link>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="aspect-square rounded-2xl bg-linear-to-br from-green-500 to-blue-600 p-8 text-white shadow-2xl">
                            <div className="h-full flex flex-col justify-between">
                                <div className="space-y-6">
                                    <Feature icon={<BookOpen />} title="Formations certifiantes" />
                                    <Feature icon={<Users />} title="Suivi personnalisé" />
                                    <Feature icon={<Award />} title="Certificats officiels" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Features */}
                <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">
                            Pourquoi choisir notre plateforme ?
                        </h2>
                        <p className="text-xl text-gray-600">
                            Une expérience complète pour votre parcours de formation
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <FeatureCard
                            icon={<BookOpen className="w-8 h-8" />}
                            title="Formations variées"
                            description="Formations en ligne, présentiel ou hybride selon vos besoins"
                        />
                        <FeatureCard
                            icon={<CheckCircle className="w-8 h-8" />}
                            title="Suivi en temps réel"
                            description="Consultez vos notes, présences et progression à tout moment"
                        />
                        <FeatureCard
                            icon={<Award className="w-8 h-8" />}
                            title="Certification officielle"
                            description="Certificats avec QR code vérifiable publiquement"
                        />
                    </div>
                </div>
            </div>
        </GuestLayout>
    )
}

function Feature({ icon, title }: { icon: React.ReactNode; title: string }) {
    return (
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center">
                {icon}
            </div>
            <span className="font-semibold">{title}</span>
        </div>
    )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
    return (
        <div className="p-6 bg-gray-50 rounded-xl hover:shadow-lg transition">
            <div className="w-14 h-14 bg-linear-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center text-white mb-4">
                {icon}
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
            <p className="text-gray-600">{description}</p>
        </div>
    )
}

