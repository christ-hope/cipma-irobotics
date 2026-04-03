
import GuestLayout from '@/layouts/GuestLayout'
import { Award, CheckCircle, XCircle } from 'lucide-react'

interface CertificateData {
    valid: boolean
    numero?: string
    student?: { name: string; number: string }
    formation?: string
    note_finale?: number
    mention?: string
    emis_le?: string
    statut?: string
    revoque_le?: string
    raison?: string
    error?: string
}

interface Props {
    data: CertificateData
}

export default function VerifyCertificate({ data }: Props) {
    return (
        <GuestLayout title="Vérification de certificat">
            <div className="max-w-2xl mx-auto px-4 py-16">
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    {data.valid ? (
                        <>
                            <div className="text-center mb-8">
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                                    <CheckCircle className="w-10 h-10 text-green-600" />
                                </div>
                                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                                    Certificat valide
                                </h1>
                                <p className="text-gray-600">
                                    Ce certificat est authentique et a été émis par notre établissement
                                </p>
                            </div>

                            <div className="space-y-4">
                                <InfoRow label="Numéro" value={data.numero!} />
                                <InfoRow label="Étudiant" value={data.student!.name} />
                                <InfoRow label="Matricule" value={data.student!.number} />
                                <InfoRow label="Formation" value={data.formation!} />
                                <InfoRow label="Note finale" value={`${data.note_finale}/20`} />
                                <InfoRow
                                    label="Mention"
                                    value={data.mention!}
                                    badge
                                />
                                <InfoRow label="Date d'émission" value={data.emis_le!} />
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="text-center mb-8">
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
                                    <XCircle className="w-10 h-10 text-red-600" />
                                </div>
                                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                                    Certificat invalide
                                </h1>
                                <p className="text-gray-600">
                                    {data.error || 'Ce certificat n\'a pas pu être vérifié'}
                                </p>
                            </div>

                            {data.raison && (
                                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                                    <p className="text-sm font-medium text-red-900 mb-1">
                                        Raison de la révocation
                                    </p>
                                    <p className="text-sm text-red-800">
                                        {data.raison}
                                    </p>
                                    {data.revoque_le && (
                                        <p className="text-xs text-red-700 mt-2">
                                            Révoqué le {data.revoque_le}
                                        </p>
                                    )}
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </GuestLayout>
    )
}

function InfoRow({ label, value, badge = false }: { label: string; value: string; badge?: boolean }) {
    return (
        <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <span className="text-sm font-medium text-gray-600">{label}</span>
            {badge ? (
                <span className="px-3 py-1 bg-purple-100 text-purple-700 text-sm font-medium rounded-full">
                    {value}
                </span>
            ) : (
                <span className="text-sm font-semibold text-gray-900">{value}</span>
            )}
        </div>
    )
}