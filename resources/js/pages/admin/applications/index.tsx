import { Head, Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '@/layouts/app-layout';
import { StatCard } from '@/components/stat-card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { StatusBadge } from '@/crm-design-for-training/lib/status-helpers';
import { formatDate } from '@/helpers/status-helpers';
import {
    Eye,
    Search,
    Calendar,
    CheckCircle,
    FileText,
    XCircle,
} from 'lucide-react';
import admin from '@/routes/admin';

type ApplicationDocument = {
    original_name: string;
    type: string;
    file_path: string;
};

type Application = {
    id: string;
    first_name: string;
    last_name: string;
    email: string;
    avatar?: string;
    requested_formations: string;
    last_diploma?: string;
    documents: ApplicationDocument[];
    status:
        | 'submitted'
        | 'under_review'
        | 'approved'
        | 'rejected'
        | 'info_requested';
    created_at: string;
    birth_date: string;
    nationality?: string;
    academic_background?: string;
};

type PageProps = {
    applications: {
        data: Application[];
        links: Record<string, string | null>;
        meta: {
            current_page: number;
            last_page: number;
            from: number | null;
            to: number | null;
            total: number;
        };
    } | null;
    stats: {
        total: number;
        submitted: number;
        approved: number;
        rejected: number;
        info_requested?: number;
    };
    filters: {
        status?: string;
        search?: string;
        order_by_date?: 'asc' | 'desc';
    };
};

AdminApplications.layout = (page: React.ReactNode) => (
    <AppLayout>{page}</AppLayout>
);
export default function AdminApplications() {
    const { applications, stats, filters } = usePage<PageProps>().props;

    const [search, setSearch] = useState(filters?.search || '');
    const [orderByDate, setOrderByDate] = useState<'asc' | 'desc'>(
        filters?.order_by_date || 'desc',
    );
    const [selectedApp, setSelectedApp] = useState<Application | null>(null);
    const [detailOpen, setDetailOpen] = useState(false);

    const applyFilters = () => {
        router.get(
            admin.applications.index().url,
            { search, order_by_date: orderByDate },
            {
                preserveState: true,
                replace: true,
                only: ['applications', 'stats', 'filters'],
            },
        );
    };
    console.log(applications);

    // Protection contre applications undefined ou mal formé
    const safeApplications = applications?.data ?? [];
    const safeMeta = applications?.meta ?? {
        from: 0,
        to: 0,
        total: 0,
        last_page: 1,
    };

    const getFilteredApplications = (tab: string) => {
        return safeApplications.filter((app) => {
            if (tab === 'pending') return app.status === 'submitted';
            if (tab === 'processed')
                return ['approved', 'info_requested', 'under_review'].includes(
                    app.status,
                );
            if (tab === 'rejected') return app.status === 'rejected';
            return true;
        });
    };

    return (
        <>
            <Head title="Liste des candidatures" />

            <div className="flex flex-col gap-6 p-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">
                        Candidatures
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Gestion et suivi des demandes d’admission
                    </p>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <StatCard
                        title="Total"
                        value={stats.total}
                        icon={FileText}
                    />
                    <StatCard
                        title="En attente"
                        value={stats.submitted}
                        icon={FileText}
                        description="À traiter"
                    />
                    <StatCard
                        title="Acceptées"
                        value={stats.approved}
                        icon={CheckCircle}
                        trend={{
                            value:
                                stats.total > 0
                                    ? `${Math.round((stats.approved / stats.total) * 100)}%`
                                    : '0%',
                            positive: true,
                        }}
                    />
                    <StatCard
                        title="Refusées"
                        value={stats.rejected}
                        icon={XCircle}
                    />
                </div>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div className="relative w-full max-w-sm">
                        <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            placeholder="Rechercher par nom, prénom ou email..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            onKeyDown={(e) =>
                                e.key === 'Enter' && applyFilters()
                            }
                            className="pl-9"
                        />
                    </div>

                    <div className="flex items-center gap-3">
                        <Select
                            value={orderByDate}
                            onValueChange={(v: 'asc' | 'desc') =>
                                setOrderByDate(v)
                            }
                        >
                            <SelectTrigger className="w-52">
                                <Calendar className="mr-2 h-4 w-4" />
                                <SelectValue placeholder="Trier par date" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="desc">
                                    Plus récentes d’abord
                                </SelectItem>
                                <SelectItem value="asc">
                                    Plus anciennes d’abord
                                </SelectItem>
                            </SelectContent>
                        </Select>
                        <Button onClick={applyFilters}>Appliquer</Button>
                    </div>
                </div>

                <Tabs defaultValue="all" className="space-y-4">
                    <TabsList className="grid w-full grid-cols-4">
                        <TabsTrigger value="all">Toutes</TabsTrigger>
                        <TabsTrigger value="pending">En attente</TabsTrigger>
                        <TabsTrigger value="processed">Traitées</TabsTrigger>
                        <TabsTrigger value="rejected">Rejetées</TabsTrigger>
                    </TabsList>

                    {['all', 'pending', 'processed', 'rejected'].map((tab) => (
                        <TabsContent key={tab} value={tab}>
                            <div>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-16">
                                                #
                                            </TableHead>
                                            <TableHead>
                                                Candidat
                                            </TableHead>
                                            <TableHead>
                                                Email
                                            </TableHead>
                                            <TableHead>
                                                Formations
                                            </TableHead>
                                            <TableHead>
                                                Statut
                                            </TableHead>
                                            <TableHead>
                                                Date
                                            </TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {getFilteredApplications(tab).length ===
                                        0 ? (
                                            <TableRow key="empty">
                                                <TableCell
                                                    colSpan={7}
                                                    className="h-40 text-center text-muted-foreground"
                                                >
                                                    Aucune candidature trouvée
                                                </TableCell>
                                            </TableRow>
                                        ) : (
                                            getFilteredApplications(tab).map(
                                                (app, idx) => (
                                                    <TableRow
                                                        key={app.id}
                                                        className="cursor-pointer transition-colors hover:bg-muted/60"
                                                        onClick={() => {
                                                            setSelectedApp(app);
                                                            setDetailOpen(true);
                                                        }}
                                                    >
                                                        <TableCell className="text-muted-foreground">
                                                            {(safeMeta.from ||
                                                                1) + idx}
                                                        </TableCell>
                                                        <TableCell>
                                                            <div className="flex items-center gap-3">
                                                                <Avatar className="h-9 w-9">
                                                                    <AvatarImage
                                                                        src={
                                                                            app.avatar
                                                                        }
                                                                    />
                                                                    <AvatarFallback>
                                                                        {
                                                                            app
                                                                                .first_name[0]
                                                                        }
                                                                        {
                                                                            app
                                                                                .last_name[0]
                                                                        }
                                                                    </AvatarFallback>
                                                                </Avatar>
                                                                <span className="font-medium">
                                                                    {
                                                                        app.last_name
                                                                    }{' '}
                                                                    {
                                                                        app.first_name
                                                                    }
                                                                </span>
                                                            </div>
                                                        </TableCell>
                                                        <TableCell className="text-muted-foreground">
                                                            {app.email}
                                                        </TableCell>
                                                        <TableCell>
                                                            <div className="flex flex-wrap justify-center gap-1">
                                                              {JSON.parse(app.requested_formations || '[]').map((f: any, idx: number) => (
                                                                    <Badge key={idx} variant="outline" className="max-w-xs whitespace-normal">
                                                                        {f}
                                                                    </Badge>
                                                              ))}
                                                            </div>
                                                        </TableCell>
                                                        <TableCell>
                                                            <StatusBadge
                                                                status={
                                                                    app.status
                                                                }
                                                            />
                                                        </TableCell>
                                                        <TableCell className="text-sm text-muted-foreground">
                                                            {formatDate(
                                                                app.created_at,
                                                            )}
                                                        </TableCell>
                                                    </TableRow>
                                                ),
                                            )
                                        )}
                                    </TableBody>
                                </Table>
                            </div>

                            {safeMeta.last_page > 1 && (
                                <div className="mt-6 flex items-center justify-between text-sm">
                                    <div className="text-muted-foreground">
                                        {safeMeta.from}–{safeMeta.to} sur{' '}
                                        {safeMeta.total}
                                    </div>
                                    <div className="flex gap-2">
                                        {applications?.links.prev && (
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() =>
                                                    router.visit(
                                                        applications.links
                                                            .prev!,
                                                    )
                                                }
                                            >
                                                Précédent
                                            </Button>
                                        )}
                                        {applications?.links.next && (
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() =>
                                                    router.visit(
                                                        applications.links
                                                            .next!,
                                                    )
                                                }
                                            >
                                                Suivant
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            )}
                        </TabsContent>
                    ))}
                </Tabs>
            </div>

            {/* Modal */}
            <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
                <DialogContent className="sm:max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>Détails de la candidature</DialogTitle>
                        <DialogDescription>
                            {selectedApp
                                ? `${selectedApp.first_name} ${selectedApp.last_name}`
                                : ''}
                        </DialogDescription>
                    </DialogHeader>

                    {selectedApp && (
                        <div className="space-y-6 py-4">
                            <section>
                                <h3 className="mb-3 font-semibold">Identité</h3>
                                <div className="grid grid-cols-2 gap-6 text-sm">
                                    <div>
                                        <span className="text-muted-foreground">
                                            Nom complet
                                        </span>
                                        <p>
                                            {selectedApp.first_name}{' '}
                                            {selectedApp.last_name}
                                        </p>
                                    </div>
                                    <div>
                                        <span className="text-muted-foreground">
                                            Email
                                        </span>
                                        <p>{selectedApp.email}</p>
                                    </div>
                                    <div>
                                        <span className="text-muted-foreground">
                                            Date de naissance
                                        </span>
                                        <p>
                                            {formatDate(
                                                selectedApp.birth_date,
                                            ) || '—'}
                                        </p>
                                    </div>
                                    <div>
                                        <span className="text-muted-foreground">
                                            Nationalité
                                        </span>
                                        <p>{selectedApp.nationality || '—'}</p>
                                    </div>
                                </div>
                            </section>

                            <section>
                                <h3 className="mb-3 font-semibold">
                                    Parcours académique
                                </h3>
                                <p className="text-sm">
                                    {selectedApp.academic_background ||
                                        'Non renseigné'}
                                </p>
                            </section>

                            <section>
                                <h3 className="mb-3 font-semibold">
                                    Documents
                                </h3>
                                {selectedApp.documents &&
                                selectedApp.documents.length > 0 ? (
                                    <div className="flex flex-wrap gap-2">
                                        {selectedApp.documents.map((d, i) => (
                                            <Badge key={i} variant="secondary">
                                                {d.original_name}
                                            </Badge>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-sm text-muted-foreground">
                                        Aucun document
                                    </p>
                                )}
                            </section>
                        </div>
                    )}

                    <DialogFooter>
                        <Button
                            variant="outline"
                            onClick={() => setDetailOpen(false)}
                        >
                            Fermer
                        </Button>
                        {selectedApp && (
                            <Button
                                onClick={() =>
                                    router.visit(
                                        admin.applications.show(selectedApp.id),
                                    )
                                }
                            >
                                Voir la fiche complète
                            </Button>
                        )}
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}
