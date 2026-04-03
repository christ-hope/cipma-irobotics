import { Head, Link, router, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

import { Separator } from '@/components/ui/separator';

import { ArrowLeft } from 'lucide-react';

import admin from '@/routes/admin';
import { formatDate } from '@/helpers/status-helpers';

type StudentStatus = 'active' | 'suspended' | 'graduated' | 'withdrawn';

type Student = {
    id: string;
    student_number?: string;

    first_name: string;
    last_name: string;

    email: string;
    phone?: string;

    birth_date?: string;
    birth_place?: string;
    nationality?: string;

    address?: string;
    city?: string;
    postal_code?: string;
    country?: string;

    last_diploma?: string;
    institution?: string;
    graduation_year?: number;

    status: StudentStatus;
    created_at: string;
};

type PageProps = {
    student: Student;
};

const statusColors: Record<string, string> = {
    active: 'bg-green-100 text-green-700',
    suspended: 'bg-yellow-100 text-yellow-700',
    graduated: 'bg-blue-100 text-blue-700',
    withdrawn: 'bg-red-100 text-red-700',
};

AdminStudentShow.layout = (page: React.ReactNode) => (
    <AppLayout>{page}</AppLayout>
);

export default function AdminStudentShow() {
    const { student } = usePage<PageProps>().props;

    const updateStatus = (status: StudentStatus) => {
        router.patch(
            admin.students.update(student.id).url,
            { status },
            { preserveScroll: true },
        );
    };

    return (
        <>
            <Head title={`Étudiant - ${student.last_name}`} />

            <div className="flex flex-col gap-6 p-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Button asChild variant="ghost" size="icon">
                            <Link href={admin.students.index().url}>
                                <ArrowLeft className="h-5 w-5" />
                            </Link>
                        </Button>

                        <h1 className="text-2xl font-bold">
                            {student.last_name} {student.first_name}
                        </h1>

                        <Badge className={statusColors[student.status]}>
                            {student.status}
                        </Badge>
                    </div>
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                    <Card className="lg:col-span-2">
                        <CardHeader>
                            <CardTitle>Informations personnelles</CardTitle>
                        </CardHeader>

                        <CardContent className="grid gap-6 text-sm md:grid-cols-2">
                            <div>
                                <span>Email</span>
                                <p>{student.email}</p>
                            </div>

                            <div>
                                <span>Téléphone</span>
                                <p>{student.phone ?? '—'}</p>
                            </div>

                            <div>
                                <span>Date naissance</span>
                                <p>{formatDate(student.birth_date!) ?? 'N/A'}</p>
                            </div>

                            <div>
                                <span>Lieu naissance</span>
                                <p>{student.birth_place ?? '—'}</p>
                            </div>

                            <div>
                                <span>Nationalité</span>
                                <p>{student.nationality ?? '—'}</p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Statut académique</CardTitle>
                        </CardHeader>

                        <CardContent className="space-y-3">
                            <Badge className={statusColors[student.status]}>
                                {student.status}
                            </Badge>

                            <Separator />

                            <Button
                                variant="outline"
                                onClick={() => updateStatus('active')}
                            >
                                Activer
                            </Button>

                            <Button
                                variant="outline"
                                onClick={() => updateStatus('suspended')}
                            >
                                Suspendre
                            </Button>

                            <Button
                                variant="outline"
                                onClick={() => updateStatus('graduated')}
                            >
                                Diplômé
                            </Button>

                            <Button
                                variant="outline"
                                onClick={() => updateStatus('withdrawn')}
                            >
                                Retirer
                            </Button>
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Parcours académique</CardTitle>
                    </CardHeader>

                    <CardContent className="grid gap-6 text-sm md:grid-cols-3">
                        <div>
                            <span>Dernier diplôme</span>
                            <p>{student.last_diploma ?? '—'}</p>
                        </div>

                        <div>
                            <span>Institution</span>
                            <p>{student.institution ?? '—'}</p>
                        </div>

                        <div>
                            <span>Année obtention</span>
                            <p>{student.graduation_year ?? '—'}</p>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Adresse</CardTitle>
                    </CardHeader>

                    <CardContent className="text-sm">
                        <p>
                            {student.address ?? ''}
                            <br />
                            {student.city} {student.postal_code}
                            <br />
                            {student.country}
                        </p>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
