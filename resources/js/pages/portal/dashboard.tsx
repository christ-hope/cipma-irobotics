
import { Head } from '@inertiajs/react'
import AppLayout from '@/Layouts/AppLayout'
import { BookOpen, CreditCard, Award, TrendingUp, Calendar, CheckCircle } from 'lucide-react'
import type { EnrollmentStatus, PaymentPlanStatus } from '@/types/enums'

interface Student {
    id: string
    full_name: string
    student_number: string
    status: string
}

interface Enrollment {
    id: string
    status: EnrollmentStatus
    enrolled_at: string
    class: {
        name: string
        formation: {
            name: string
            mode: string
        }
    }
}

interface PaymentPlan {
    id: string
    montant_total: number
    montant_paye: number
    montant_restant: number
    statut: PaymentPlanStatus
}

interface Certificate {
    id: string
    numero_unique: string
    titre: string
    mention: string
}

interface Props {
    student: Student
    active_enrollments: Enrollment[]
    completed_formations: Enrollment[]
    pending_payments: PaymentPlan[]
    certificates: Certificate[]
}

export default function PortalDashboard({
    student,
    active_enrollments,
    completed_formations,
    pending_payments,
    certificates,
}: Props) {
    return (
        <AppLayout title="Tableau de bord">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">
                        Bienvenue, {student.full_name} 👋
                    </h1>
                    <p className="text-gray-600 mt-1">
                        Voici un aperçu de votre parcours
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <StatCard
                        icon={<BookOpen className="w-6 h-6" />}
                        label="Formations actives"
                        value={active_enrollments.length}
                        color="blue"
                    />
                    <StatCard
                        icon={<CheckCircle className="w-6 h-6" />}
                        label="Formations complétées"
                        value={completed_formations.length}
                        color="green"
                    />
                    <StatCard
                        icon={<CreditCard className="w-6 h-6" />}
                        label="Paiements en attente"
                        value={pending_payments.length}
                        color="yellow"
                    />
                    <StatCard
                        icon={<Award className="w-6 h-6" />}
                        label="Certificats obtenus"
                        value={certificates.length}
                        color="purple"
                    />
                </div>

                {/* Content Grid */}
                <div className="grid lg:grid-cols-2 gap-6">
                    {/* Formations actives */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-semibold text-gray-900">Formations en cours</h2>
                            <BookOpen className="w-5 h-5 text-gray-400" />
                        </div>

                        {active_enrollments.length === 0 ? (
                            <p className="text-gray-500 text-sm">Aucune formation en cours</p>
                        ) : (
                            <div className="space-y-3">
                                {active_enrollments.map(enrollment => (
                                    <div
                                        key={enrollment.id}
                                        className="p-4 bg-blue-50 rounded-lg border border-blue-100"
                                    >
                                        <h3 className="font-medium text-gray-900">
                                            {enrollment.class.formation.name}
                                        </h3>
                                        <p className="text-sm text-gray-600 mt-1">
                                            {enrollment.class.name}
                                        </p>
                                        <div className="flex items-center gap-2 mt-2">
                                            <span className="inline-flex items-center px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                                                {enrollment.status === 'active' ? 'Actif' : 'En attente'}
                                            </span>
                                            <span className="text-xs text-gray-500">
                                                {enrollment.class.formation.mode}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Paiements */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-semibold text-gray-900">Paiements</h2>
                            <CreditCard className="w-5 h-5 text-gray-400" />
                        </div>

                        {pending_payments.length === 0 ? (
                            <div className="text-center py-8">
                                <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-2" />
                                <p className="text-gray-500 text-sm">Tous vos paiements sont à jour !</p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {pending_payments.map(plan => (
                                    <div
                                        key={plan.id}
                                        className="p-4 bg-yellow-50 rounded-lg border border-yellow-100"
                                    >
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="font-medium text-gray-900">
                                                {plan.montant_restant.toLocaleString()} FCFA
                                            </span>
                                            <span className={`text-xs px-2 py-1 rounded ${
                                                plan.statut === 'overdue'
                                                    ? 'bg-red-100 text-red-700'
                                                    : 'bg-yellow-100 text-yellow-700'
                                            }`}>
                                                {plan.statut === 'overdue' ? 'En retard' : 'En attente'}
                                            </span>
                                        </div>
                                        <div className="w-full bg-gray-200 rounded-full h-2">
                                            <div
                                                className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full"
                                                style={{
                                                    width: `${(plan.montant_paye / plan.montant_total) * 100}%`,
                                                }}
                                            />
                                        </div>
                                        <p className="text-xs text-gray-600 mt-2">
                                            Payé : {plan.montant_paye.toLocaleString()} / {plan.montant_total.toLocaleString()} FCFA
                                        </p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Certificats */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 lg:col-span-2">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-semibold text-gray-900">Mes certificats</h2>
                            <Award className="w-5 h-5 text-gray-400" />
                        </div>

                        {certificates.length === 0 ? (
                            <p className="text-gray-500 text-sm">Aucun certificat émis pour le moment</p>
                        ) : (
                            <div className="grid md:grid-cols-2 gap-4">
                                {certificates.map(cert => (
                                    <div
                                        key={cert.id}
                                        className="p-4 bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg border border-purple-100"
                                    >
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <h3 className="font-medium text-gray-900">
                                                    {cert.titre}
                                                </h3>
                                                <p className="text-sm text-gray-600 mt-1">
                                                    N° {cert.numero_unique}
                                                </p>
                                                <span className="inline-block mt-2 px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded">
                                                    Mention : {cert.mention}
                                                </span>
                                            </div>
                                            <Award className="w-8 h-8 text-purple-600" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    )
}

function StatCard({
    icon,
    label,
    value,
    color,
}: {
    icon: React.ReactNode
    label: string
    value: number
    color: 'blue' | 'green' | 'yellow' | 'purple'
}) {
    const colors = {
        blue: 'from-blue-500 to-blue-600',
        green: 'from-green-500 to-green-600',
        yellow: 'from-yellow-500 to-orange-500',
        purple: 'from-purple-500 to-pink-500',
    }

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm text-gray-600">{label}</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">{value}</p>
                </div>
                <div className={`w-12 h-12 bg-gradient-to-br ${colors[color]} rounded-lg flex items-center justify-center text-white`}>
                    {icon}
                </div>
            </div>
        </div>
    )
}
