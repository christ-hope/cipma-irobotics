
import GuestLayout from '@/layouts/guest-layout'
import { useForm } from '@inertiajs/react'
import { FormEvent } from 'react'

interface FormData {
    first_name: string
    last_name: string
    email: string
    phone: string
    birth_date: string
    birth_place: string
    nationality: string
    address: string
    city: string
    postal_code: string
    country: string
    last_diploma: string
    institution: string
    graduation_year: string
    academic_background: string
    requested_formations: string[]
    legal_declaration: boolean
}

export default function CreateApplication() {
    const { data, setData, post, processing, errors } = useForm<FormData>({
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        birth_date: '',
        birth_place: '',
        nationality: 'Béninoise',
        address: '',
        city: '',
        postal_code: '',
        country: 'Bénin',
        last_diploma: '',
        institution: '',
        graduation_year: '',
        academic_background: '',
        requested_formations: [],
        legal_declaration: false,
    })

    const submit = (e: FormEvent) => {
        e.preventDefault()
        post('/apply')
    }

    return (
        <GuestLayout title="Candidature">
            <div className="max-w-4xl mx-auto px-4 py-12">
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                        Formulaire de candidature
                    </h1>
                    <p className="text-gray-600 mb-8">
                        Complétez ce formulaire pour soumettre votre candidature
                    </p>

                    <form onSubmit={submit} className="space-y-8">
                        {/* Informations personnelles */}
                        <section>
                            <h2 className="text-xl font-semibold text-gray-900 mb-4">
                                Informations personnelles
                            </h2>
                            <div className="grid md:grid-cols-2 gap-4">
                                <Input
                                    label="Prénom"
                                    value={data.first_name}
                                    onChange={e => setData('first_name', e.target.value)}
                                    error={errors.first_name}
                                    required
                                />
                                <Input
                                    label="Nom"
                                    value={data.last_name}
                                    onChange={e => setData('last_name', e.target.value)}
                                    error={errors.last_name}
                                    required
                                />
                                <Input
                                    label="Email"
                                    type="email"
                                    value={data.email}
                                    onChange={e => setData('email', e.target.value)}
                                    error={errors.email}
                                    required
                                />
                                <Input
                                    label="Téléphone"
                                    value={data.phone}
                                    onChange={e => setData('phone', e.target.value)}
                                    error={errors.phone}
                                    required
                                />
                                <Input
                                    label="Date de naissance"
                                    type="date"
                                    value={data.birth_date}
                                    onChange={e => setData('birth_date', e.target.value)}
                                    error={errors.birth_date}
                                    required
                                />
                                <Input
                                    label="Lieu de naissance"
                                    value={data.birth_place}
                                    onChange={e => setData('birth_place', e.target.value)}
                                    error={errors.birth_place}
                                />
                                <Input
                                    label="Nationalité"
                                    value={data.nationality}
                                    onChange={e => setData('nationality', e.target.value)}
                                    error={errors.nationality}
                                    required
                                />
                            </div>
                        </section>

                        {/* Adresse */}
                        <section>
                            <h2 className="text-xl font-semibold text-gray-900 mb-4">
                                Adresse
                            </h2>
                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="md:col-span-2">
                                    <Input
                                        label="Adresse"
                                        value={data.address}
                                        onChange={e => setData('address', e.target.value)}
                                        error={errors.address}
                                        required
                                    />
                                </div>
                                <Input
                                    label="Ville"
                                    value={data.city}
                                    onChange={e => setData('city', e.target.value)}
                                    error={errors.city}
                                    required
                                />
                                <Input
                                    label="Code postal"
                                    value={data.postal_code}
                                    onChange={e => setData('postal_code', e.target.value)}
                                    error={errors.postal_code}
                                    required
                                />
                                <Input
                                    label="Pays"
                                    value={data.country}
                                    onChange={e => setData('country', e.target.value)}
                                    error={errors.country}
                                    required
                                />
                            </div>
                        </section>

                        {/* Parcours académique */}
                        <section>
                            <h2 className="text-xl font-semibold text-gray-900 mb-4">
                                Parcours académique
                            </h2>
                            <div className="space-y-4">
                                <Input
                                    label="Dernier diplôme obtenu"
                                    value={data.last_diploma}
                                    onChange={e => setData('last_diploma', e.target.value)}
                                    error={errors.last_diploma}
                                />
                                <Input
                                    label="Institution"
                                    value={data.institution}
                                    onChange={e => setData('institution', e.target.value)}
                                    error={errors.institution}
                                />
                                <Input
                                    label="Année d'obtention"
                                    type="number"
                                    value={data.graduation_year}
                                    onChange={e => setData('graduation_year', e.target.value)}
                                    error={errors.graduation_year}
                                />
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Parcours académique
                                    </label>
                                    <textarea
                                        value={data.academic_background}
                                        onChange={e => setData('academic_background', e.target.value)}
                                        rows={4}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                        placeholder="Décrivez brièvement votre parcours..."
                                    />
                                </div>
                            </div>
                        </section>

                        {/* Déclaration légale */}
                        <div className="bg-gray-50 rounded-lg p-4">
                            <label className="flex items-start gap-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={data.legal_declaration}
                                    onChange={e => setData('legal_declaration', e.target.checked)}
                                    className="mt-1 w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                                    required
                                />
                                <span className="text-sm text-gray-700">
                                    Je certifie que les informations fournies sont exactes et complètes.
                                    Je comprends que toute fausse déclaration peut entraîner le rejet de ma candidature.
                                </span>
                            </label>
                            {errors.legal_declaration && (
                                <p className="text-red-500 text-sm mt-1">{errors.legal_declaration}</p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full py-3 bg-linear-to-r from-green-600 to-green-700 text-white rounded-lg font-semibold hover:from-green-700 hover:to-green-800 disabled:opacity-50 transition shadow-lg"
                        >
                            {processing ? 'Envoi en cours...' : 'Soumettre ma candidature'}
                        </button>
                    </form>
                </div>
            </div>
        </GuestLayout>
    )
}

function Input({
    label,
    type = 'text',
    value,
    onChange,
    error,
    required = false,
}: {
    label: string
    type?: string
    value: string
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
    error?: string
    required?: boolean
}) {
    return (
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            <input
                type={type}
                value={value}
                onChange={onChange}
                required={required}
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${error ? 'border-red-500' : 'border-gray-300'
                    }`}
            />
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>
    )
}
