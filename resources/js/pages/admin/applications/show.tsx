import { Head, Link, router, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import {
    StatusBadge,
    formatDate,
} from '@/crm-design-for-training/lib/status-helpers';
import admin from '@/routes/admin';
import { useState } from 'react';
import { CheckCircle2, XCircle, Info, FileText, ArrowLeft } from 'lucide-react';

type ApplicationDocument = {
    id: string;
    type: string;
    original_name: string;
    file_path: string;
    mime_type: string;
    file_size: number;
};

type Reviewer = {
    first_name?: string;
    last_name?: string;
    email?: string;
};

type Student = {
    id: string;
    first_name: string;
    last_name: string;
    email: string;
    student_number?: string;
};

type Application = {
    id: string;
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    birth_date: string | null;
    birth_place?: string | null;
    nationality?: string | null;
    address: string;
    city: string;
    postal_code: string;
    country: string;
    last_diploma?: string | null;
    institution?: string | null;
    graduation_year?: number | null;
    academic_background?: string | null;
    requested_formations?: string | null;
    status:
        | 'submitted'
        | 'under_review'
        | 'approved'
        | 'rejected'
        | 'info_requested';
    declaration_date: string | null;
    reviewed_at: string | null;
    rejection_reason?: string | null;
    documents: ApplicationDocument[];
    reviewer?: Reviewer | null;
    student?: Student | null;
};

type PageProps = {
    application: Application;
};

AdminApplicationShow.layout = (page: React.ReactNode) => (
    <AppLayout>{page}</AppLayout>
);

export default function AdminApplicationShow() {
    const { application, user } = usePage<PageProps>().props;

    const [rejectOpen, setRejectOpen] = useState(false);
    const [requestInfoOpen, setRequestInfoOpen] = useState(false);
    const [documentOpen, setDocumentOpen] = useState(false);
    const [selectedDocument, setSelectedDocument] =
        useState<ApplicationDocument | null>(null);
    const [rejectReason, setRejectReason] = useState('');
    const [requestNotes, setRequestNotes] = useState('');

    const canReview =
        application.status === 'submitted' ||
        application.status === 'under_review' ||
        application.status === 'info_requested';

    const handleApprove = () => {
        router.post(
            admin.applications.approve(application.id).url,  {id: application.id}
        );
    };

    const handleReject = () => {
        router.post(
            admin.applications.reject(application.id).url,
            { reason: rejectReason },
            {
                onSuccess: () => {
                    setRejectOpen(false);
                    setRejectReason('');
                },
                preserveScroll: true,
            },
        );
    };

    const handleRequestInfo = () => {
        router.post(
            admin.applications.requestInfo(application.id),
            { notes: requestNotes },
            {
                onSuccess: () => {
                    setRequestInfoOpen(false);
                    setRequestNotes('');
                },
                preserveScroll: true,
            },
        );
    };

    const openDocumentModal = (doc: ApplicationDocument) => {
        setSelectedDocument(doc);
        setDocumentOpen(true);
    };

    return (
        <>
            <Head
                title={`Candidature - ${application.last_name} ${application.first_name}`}
            />

            <div className="flex flex-col gap-6 p-6">
                <div className="flex items-center justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-3">
                            <Button asChild variant="ghost" size="icon">
                                <Link href={admin.applications.index().url}>
                                    <ArrowLeft className="h-5 w-5" />
                                </Link>
                            </Button>
                            <h1 className="text-2xl font-bold tracking-tight">
                                {application.last_name} {application.first_name}
                            </h1>
                            <StatusBadge status={application.status} />
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Candidature reçue le{' '}
                            {formatDate(
                                application.declaration_date ??
                                    application.birth_date,
                            )}
                        </p>
                    </div>

                    {canReview && (
                        <div className="flex flex-wrap items-center gap-2">
                            <Button
                                variant="outline"
                                className="border-amber-500 text-amber-600 hover:bg-amber-50"
                                onClick={() => setRequestInfoOpen(true)}
                            >
                                <Info className="mr-2 h-4 w-4" />
                                Demander des compléments
                            </Button>
                            <Button
                                variant="destructive"
                                onClick={() => setRejectOpen(true)}
                            >
                                <XCircle className="mr-2 h-4 w-4" />
                                Refuser
                            </Button>
                            <Button
                                className="bg-emerald-600 hover:bg-emerald-700"
                                onClick={handleApprove}
                            >
                                <CheckCircle2 className="mr-2 h-4 w-4" />
                                Valider la candidature
                            </Button>
                        </div>
                    )}
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                    {/* Identité + contact */}
                    <Card className="lg:col-span-2">
                        <CardHeader>
                            <CardTitle>Informations personnelles</CardTitle>
                        </CardHeader>
                        <CardContent className="grid gap-6 text-sm md:grid-cols-2">
                            <div>
                                <h3 className="mb-2 text-xs font-semibold text-muted-foreground uppercase">
                                    Identité
                                </h3>
                                <div className="space-y-1">
                                    <p>
                                        <span className="text-muted-foreground">
                                            Nom complet
                                        </span>
                                        <br />
                                        {application.first_name}{' '}
                                        {application.last_name}
                                    </p>
                                    <p>
                                        <span className="text-muted-foreground">
                                            Date de naissance
                                        </span>
                                        <br />
                                        {formatDate(application.birth_date)}
                                    </p>
                                    <p>
                                        <span className="text-muted-foreground">
                                            Lieu de naissance
                                        </span>
                                        <br />
                                        {application.birth_place || '—'}
                                    </p>
                                    <p>
                                        <span className="text-muted-foreground">
                                            Nationalité
                                        </span>
                                        <br />
                                        {application.nationality || '—'}
                                    </p>
                                </div>
                            </div>
                            <div>
                                <h3 className="mb-2 text-xs font-semibold text-muted-foreground uppercase">
                                    Contact & adresse
                                </h3>
                                <div className="space-y-1">
                                    <p>
                                        <span className="text-muted-foreground">
                                            Email
                                        </span>
                                        <br />
                                        {application.email}
                                    </p>
                                    <p>
                                        <span className="text-muted-foreground">
                                            Téléphone
                                        </span>
                                        <br />
                                        {application.phone}
                                    </p>
                                    <p>
                                        <span className="text-muted-foreground">
                                            Adresse
                                        </span>
                                        <br />
                                        {application.address}
                                    </p>
                                    <p>
                                        <span className="text-muted-foreground">
                                            Ville / Code postal / Pays
                                        </span>
                                        <br />
                                        {application.city}{' '}
                                        {application.postal_code} -{' '}
                                        {application.country}
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Synthèse décision */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Suivi de la décision</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3 text-sm">
                            <div>
                                <span className="text-muted-foreground">
                                    Statut actuel
                                </span>
                                <div className="mt-1">
                                    <StatusBadge status={application.status} />
                                </div>
                            </div>
                            <Separator className="my-2" />
                            <div>
                                <span className="text-muted-foreground">
                                    Date de décision
                                </span>
                                <p>
                                    {application.reviewed_at
                                        ? formatDate(application.reviewed_at)
                                        : 'Non décidée'}
                                </p>
                            </div>
                            <div>
                                <span className="text-muted-foreground">
                                    Décideur
                                </span>
                                <p>
                                    {application.reviewer
                                        ? `${application.reviewer.last_name ?? ''} ${application.reviewer.first_name ?? ''}`.trim() ||
                                          application.reviewer.email
                                        : '—'}
                                </p>
                            </div>
                            {application.rejection_reason && (
                                <div>
                                    <span className="text-muted-foreground">
                                        Motif de rejet
                                    </span>
                                    <p className="whitespace-pre-wrap">
                                        {application.rejection_reason}
                                    </p>
                                </div>
                            )}
                            {application.student && (
                                <>
                                    <Separator className="my-2" />
                                    <div>
                                        <span className="text-muted-foreground">
                                            Étudiant créé
                                        </span>
                                        <p>
                                            {application.student.last_name}{' '}
                                            {application.student.first_name}
                                            {application.student
                                                .student_number && (
                                                <>
                                                    {' '}
                                                    •{' '}
                                                    {
                                                        application.student
                                                            .student_number
                                                    }
                                                </>
                                            )}
                                        </p>
                                    </div>
                                </>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Parcours académique & formations demandées */}
                <div className="grid gap-6 lg:grid-cols-3">
                    <Card className="lg:col-span-2">
                        <CardHeader>
                            <CardTitle>Parcours académique</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3 text-sm">
                            <div className="grid gap-4 md:grid-cols-2">
                                <div>
                                    <span className="text-muted-foreground">
                                        Dernier diplôme
                                    </span>
                                    <p>{application.last_diploma || '—'}</p>
                                </div>
                                <div>
                                    <span className="text-muted-foreground">
                                        Institution
                                    </span>
                                    <p>{application.institution || '—'}</p>
                                </div>
                                <div>
                                    <span className="text-muted-foreground">
                                        Année d&apos;obtention
                                    </span>
                                    <p>{application.graduation_year ?? '—'}</p>
                                </div>
                            </div>
                            <Separator />
                            <div>
                                <span className="text-muted-foreground">
                                    Résumé du parcours
                                </span>
                                <p className="mt-1 whitespace-pre-wrap">
                                    {application.academic_background ||
                                        'Non renseigné'}
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Formations demandées</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm">
                            {application.requested_formations &&
                            application.requested_formations.length > 0 ? (
                                <div className="flex flex-wrap gap-2">
                                    {JSON.parse(
                                        application.requested_formations ||
                                            '[]',
                                    ).map((f: any, idx: number) => (
                                        <Badge
                                            key={idx}
                                            variant="outline"
                                            className="max-w-xs whitespace-normal"
                                        >
                                            {f}
                                        </Badge>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-muted-foreground">
                                    Aucune formation renseignée
                                </p>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Documents */}
                <Card>
                    <CardHeader>
                        <CardTitle>Documents fournis</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm">
                        {application.documents &&
                        application.documents.length > 0 ? (
                            <div className="flex flex-wrap gap-2">
                                {application.documents.map((doc) => (
                                    <Button
                                        key={doc.id}
                                        variant="outline"
                                        size="sm"
                                        className="flex items-center gap-2"
                                        type="button"
                                        onClick={() => openDocumentModal(doc)}
                                    >
                                        <FileText className="h-4 w-4" />
                                        {doc.original_name}
                                    </Button>
                                ))}
                            </div>
                        ) : (
                            <p className="text-muted-foreground">
                                Aucun document fourni
                            </p>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Modal rejet */}
            <Dialog open={rejectOpen} onOpenChange={setRejectOpen}>
                <DialogContent className="sm:max-w-lg">
                    <DialogHeader>
                        <DialogTitle>Refuser la candidature</DialogTitle>
                        <DialogDescription>
                            Indiquez le motif de rejet. Ce texte pourra être
                            communiqué au candidat.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-2">
                        <textarea
                            value={rejectReason}
                            onChange={(
                                e: React.ChangeEvent<HTMLTextAreaElement>,
                            ) => setRejectReason(e.target.value)}
                            rows={4}
                            placeholder="Motif de rejet..."
                            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                        />
                    </div>
                    <DialogFooter>
                        <Button
                            variant="outline"
                            onClick={() => setRejectOpen(false)}
                        >
                            Annuler
                        </Button>
                        <Button
                            variant="destructive"
                            onClick={handleReject}
                            disabled={!rejectReason.trim()}
                        >
                            Confirmer le rejet
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Modal demande d'infos */}
            <Dialog open={requestInfoOpen} onOpenChange={setRequestInfoOpen}>
                <DialogContent className="sm:max-w-lg">
                    <DialogHeader>
                        <DialogTitle>Demander des compléments</DialogTitle>
                        <DialogDescription>
                            Ajoutez des notes ou questions qui seront utilisées
                            pour contacter le candidat.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-2">
                        <textarea
                            value={requestNotes}
                            onChange={(
                                e: React.ChangeEvent<HTMLTextAreaElement>,
                            ) => setRequestNotes(e.target.value)}
                            rows={4}
                            placeholder="Précisez les informations manquantes..."
                            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                        />
                    </div>
                    <DialogFooter>
                        <Button
                            variant="outline"
                            onClick={() => setRequestInfoOpen(false)}
                        >
                            Annuler
                        </Button>
                        <Button
                            onClick={handleRequestInfo}
                            disabled={!requestNotes.trim()}
                        >
                            Envoyer la demande
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Modal document */}
            <Dialog open={documentOpen} onOpenChange={setDocumentOpen}>
                <DialogContent className="sm:max-w-lg">
                    <DialogHeader>
                        <DialogTitle>Détail du document</DialogTitle>
                        <DialogDescription>
                            Informations sur le fichier fourni par le candidat.
                        </DialogDescription>
                    </DialogHeader>
                    {selectedDocument && (
                        <div className="space-y-3 py-2 text-sm">
                            <div>
                                <span className="text-muted-foreground">
                                    Nom du fichier
                                </span>
                                <p>{selectedDocument.original_name}</p>
                            </div>
                            <div>
                                <span className="text-muted-foreground">
                                    Type
                                </span>
                                <p>
                                    {selectedDocument.mime_type} (
                                    {selectedDocument.type})
                                </p>
                            </div>
                            <div>
                                <span className="text-muted-foreground">
                                    Chemin stocké
                                </span>
                                <p className="break-all">
                                    {selectedDocument.file_path}
                                </p>
                            </div>
                        </div>
                    )}
                    <DialogFooter>
                        <Button
                            variant="outline"
                            onClick={() => setDocumentOpen(false)}
                        >
                            Fermer
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}
