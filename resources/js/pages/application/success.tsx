
import GuestLayout from '@/layouts/guest-layout'
import { Link } from '@inertiajs/react'
import { CheckCircle, Mail } from 'lucide-react'

export default function ApplicationSuccess() {
    return (
        <GuestLayout title="Candidature envoyée">
            <div className="max-w-2xl mx-auto px-4 py-16">
                <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6">
                        <CheckCircle className="w-10 h-10 text-green-600" />
                    </div>

                    <h1 className="text-3xl font-bold text-gray-900 mb-4">
                        Candidature envoyée avec succès !
                    </h1>

                    <p className="text-gray-600 mb-8">
                        Votre candidature a bien été reçue. Notre équipe va l'examiner dans les plus brefs délais.
                    </p>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
                        <div className="flex items-start gap-3">
                            <Mail className="w-5 h-5 text-blue-600 mt-0.5" />
                            <div className="text-left">
                                <p className="text-sm font-medium text-blue-900 mb-1">
                                    Prochaines étapes
                                </p>
                                <p className="text-sm text-blue-800">
                                    Vous recevrez un email de confirmation avec les détails de votre candidature.
                                    Nous vous contacterons sous 48 à 72 heures pour vous informer de la suite.
                                </p>
                            </div>
                        </div>
                    </div>

                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg font-semibold hover:from-green-700 hover:to-green-800 transition"
                    >
                        Retour à l'accueil
                    </Link>
                </div>
            </div>
        </GuestLayout>
    )
}

