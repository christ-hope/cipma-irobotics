
import { Head } from '@inertiajs/react'
import AppLayout from '@/layouts/app-layout';
import { FileText, Users, AlertCircle, Award } from 'lucide-react'

interface Stats {
    applications_pending: number
    students_active: number
    payments_overdue: number
    certificates_issued: number
}

interface Application {
    id: string
    first_name: string
    last_name: string
    email: string
    status: string
    created_at: string
}

interface Transaction {
    id: string
    montant: number
    created_at: string
    paymentPlan: {
        student: {
            full_name: string
        }
        enrollment: {
            class: {
                formation: {
                    name: string
                }
            }
        }
    }
}

interface Props {
    stats: Stats
    recent_applications: Application[]
    recent_transactions: Transaction[]
}

AdminDashboard.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>

export default function AdminDashboard({ stats, recent_applications, recent_transactions }: Props) {
    return (
        <>
            <Head title='Tableau de Board' />            
            <div className="max-w-7xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Tableau de bord</h1>
                    <p className="text-gray-600 mt-1">Vue d'ensemble de l'activité</p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <AdminStatCard
                        icon={<FileText className="w-6 h-6" />}
                        label="Candidatures en attente"
                        value={stats.applications_pending}
                        color="blue"
                    />
                    <AdminStatCard
                        icon={<Users className="w-6 h-6" />}
                        label="Étudiants actifs"
                        value={stats.students_active}
                        color="green"
                    />
                    <AdminStatCard
                        icon={<AlertCircle className="w-6 h-6" />}
                        label="Paiements en retard"
                        value={stats.payments_overdue}
                        color="red"
                    />
                    <AdminStatCard
                        icon={<Award className="w-6 h-6" />}
                        label="Certificats émis"
                        value={stats.certificates_issued}
                        color="purple"
                    />
                </div>

                {/* Content */}
                <div className="grid lg:grid-cols-2 gap-6">
                    {/* Recent Applications */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">
                            Candidatures récentes
                        </h2>
                        <div className="space-y-3">
                            {recent_applications.map(app => (
                                <div
                                    key={app.id}
                                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                                >
                                    <div>
                                        <p className="font-medium text-gray-900">
                                            {app.first_name} {app.last_name}
                                        </p>
                                        <p className="text-sm text-gray-600">{app.email}</p>
                                    </div>
                                    <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded">
                                        {new Date(app.created_at).toLocaleDateString('fr-FR')}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Recent Transactions */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">
                            Paiements récents
                        </h2>
                        <div className="space-y-3">
                            {recent_transactions.map(tx => (
                                <div
                                    key={tx.id}
                                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                                >
                                    <div>
                                        <p className="font-medium text-gray-900">
                                            {tx.paymentPlan.student.full_name}
                                        </p>
                                        <p className="text-sm text-gray-600">
                                            {tx.paymentPlan.enrollment.class.formation.name}
                                        </p>
                                    </div>
                                    <span className="font-semibold text-green-600">
                                        {tx.montant.toLocaleString()} FCFA
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

function AdminStatCard({
    icon,
    label,
    value,
    color,
}: {
    icon: React.ReactNode
    label: string
    value: number
    color: 'blue' | 'green' | 'red' | 'purple'
}) {
    const colors = {
        blue: 'from-blue-500 to-blue-600',
        green: 'from-green-500 to-green-600',
        red: 'from-red-500 to-red-600',
        purple: 'from-purple-500 to-pink-500',
    }

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm text-gray-600">{label}</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">{value}</p>
                </div>
                <div className={`w-12 h-12 bg-linear-to-br ${colors[color]} rounded-lg flex items-center justify-center text-white`}>
                    {icon}
                </div>
            </div>
        </div>
    )
}