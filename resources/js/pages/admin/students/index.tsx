import { Head, router, usePage } from '@inertiajs/react';
import { useState } from 'react';

import AppLayout from '@/layouts/app-layout';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from '@/components/ui/dialog';

import { Eye, Search, LayoutGrid, Table as TableIcon } from 'lucide-react';

import { formatDate } from '@/helpers/status-helpers';
import admin from '@/routes/admin';

type StudentStatus = 'active' | 'suspended' | 'graduated' | 'withdrawn';

type Student = {
    id: string;
    student_number?: string;
    first_name: string;
    last_name: string;
    email: string;
    phone?: string;
    photo_path?: string;
    status: StudentStatus;
    created_at: string;
};

type PageProps = {
    students: {
        data: Student[];
        links: Record<string, string | null>;
        meta: {
            from: number | null;
            to: number | null;
            total: number;
            last_page: number;
        };
    } | null;

    filters: {
        search?: string;
        status?: StudentStatus;
    };
};

const statusColors: Record<string, string> = {
    active: 'bg-green-100 text-green-700',
    suspended: 'bg-yellow-100 text-yellow-700',
    graduated: 'bg-blue-100 text-blue-700',
    withdrawn: 'bg-red-100 text-red-700',
};

AdminStudents.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;

export default function AdminStudents() {
    const { students, filters } = usePage<PageProps>().props;

    const [search, setSearch] = useState(filters?.search || '');
    const [status, setStatus] = useState<StudentStatus | ''>(
        filters?.status || '',
    );

    const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');
    const [selectedStudent, setSelectedStudent] = useState<Student | null>(
        null,
    );

    const applyFilters = () => {
        router.get(
            admin.students.index().url,
            { search, status },
            {
                preserveState: true,
                replace: true,
                only: ['students', 'filters'],
            },
        );
    };

    const safeStudents = students?.data ?? [];

    const safeMeta = students?.meta ?? {
        from: 0,
        to: 0,
        total: 0,
        last_page: 1,
    };

    return (
        <>
            <Head title="Étudiants" />

            <div className="flex flex-col gap-6 p-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">
                        Étudiants
                    </h1>

                    <p className="text-sm text-muted-foreground">
                        Gestion des étudiants inscrits
                    </p>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div className="relative w-full max-w-sm">
                        <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                        <Input
                            placeholder="Rechercher étudiant..."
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
                            value={status}
                            onValueChange={(v: any) => setStatus(v)}
                        >
                            <SelectTrigger className="w-48">
                                <SelectValue placeholder="Statut" />
                            </SelectTrigger>

                            <SelectContent>
                                <SelectItem value="active">Actif</SelectItem>

                                <SelectItem value="suspended">
                                    Suspendu
                                </SelectItem>

                                <SelectItem value="graduated">
                                    Diplômé
                                </SelectItem>

                                <SelectItem value="withdrawn">
                                    Retiré
                                </SelectItem>
                            </SelectContent>
                        </Select>

                        <Button onClick={applyFilters}>Appliquer</Button>

                        <div className="flex gap-2">
                            <Button
                                variant={
                                    viewMode === 'table' ? 'default' : 'outline'
                                }
                                size="icon"
                                onClick={() => setViewMode('table')}
                            >
                                <TableIcon className="h-4 w-4" />
                            </Button>

                            <Button
                                variant={
                                    viewMode === 'grid' ? 'default' : 'outline'
                                }
                                size="icon"
                                onClick={() => setViewMode('grid')}
                            >
                                <LayoutGrid className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </div>

                {viewMode === 'table' && (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>#</TableHead>
                                <TableHead>Étudiant</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead>Numéro</TableHead>
                                <TableHead>Statut</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead></TableHead>
                            </TableRow>
                        </TableHeader>

                        <TableBody>
                            {safeStudents.length === 0 ? (
                                <TableRow>
                                    <TableCell
                                        colSpan={7}
                                        className="h-40 text-center text-muted-foreground"
                                    >
                                        Aucun étudiant trouvé
                                    </TableCell>
                                </TableRow>
                            ) : (
                                safeStudents.map((student, idx) => (
                                    <TableRow
                                        key={student.id}
                                        className="cursor-pointer hover:bg-muted/60"
                                        onClick={() =>
                                            setSelectedStudent(student)
                                        }
                                    >
                                        <TableCell>
                                            {(safeMeta.from || 1) + idx}
                                        </TableCell>

                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <Avatar className="h-9 w-9">
                                                    <AvatarImage
                                                        src={student.photo_path}
                                                    />

                                                    <AvatarFallback>
                                                        {student.first_name[0]}
                                                        {student.last_name[0]}
                                                    </AvatarFallback>
                                                </Avatar>

                                                <span className="font-medium">
                                                    {student.last_name}{' '}
                                                    {student.first_name}
                                                </span>
                                            </div>
                                        </TableCell>

                                        <TableCell className="text-muted-foreground">
                                            {student.email}
                                        </TableCell>

                                        <TableCell>
                                            {student.student_number ?? '—'}
                                        </TableCell>

                                        <TableCell>
                                            <Badge
                                                className={
                                                    statusColors[student.status]
                                                }
                                            >
                                                {student.status}
                                            </Badge>
                                        </TableCell>

                                        <TableCell className="text-sm text-muted-foreground">
                                            {formatDate(student.created_at)}
                                        </TableCell>

                                        <TableCell>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={(e) => {
                                                    e.stopPropagation();

                                                    router.visit(
                                                        admin.students.show(
                                                            student.id,
                                                        ),
                                                    );
                                                }}
                                            >
                                                <Eye className="h-4 w-4" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                )}

                {viewMode === 'grid' && (
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {safeStudents.map((student) => (
                            <Card
                                key={student.id}
                                className="cursor-pointer transition hover:shadow-md"
                                onClick={() => setSelectedStudent(student)}
                            >
                                <CardContent className="flex flex-col items-center gap-3 p-5">
                                    <Avatar className="h-16 w-16">
                                        <AvatarImage src={student.photo_path} />

                                        <AvatarFallback>
                                            {student.first_name[0]}
                                            {student.last_name[0]}
                                        </AvatarFallback>
                                    </Avatar>

                                    <div className="text-center">
                                        <p className="font-medium">
                                            {student.last_name}{' '}
                                            {student.first_name}
                                        </p>

                                        <p className="text-sm text-muted-foreground">
                                            {student.email}
                                        </p>
                                    </div>

                                    <Badge
                                        className={statusColors[student.status]}
                                    >
                                        {student.status}
                                    </Badge>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}

                {safeMeta.last_page > 1 && (
                    <div className="flex justify-between text-sm text-muted-foreground">
                        <div>
                            {safeMeta.from} – {safeMeta.to} sur {safeMeta.total}
                        </div>

                        <div className="flex gap-2">
                            {students?.links.prev && (
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() =>
                                        router.visit(students.links.prev!)
                                    }
                                >
                                    Précédent
                                </Button>
                            )}

                            {students?.links.next && (
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() =>
                                        router.visit(students.links.next!)
                                    }
                                >
                                    Suivant
                                </Button>
                            )}
                        </div>
                    </div>
                )}
            </div>

            <Dialog
                open={!!selectedStudent}
                onOpenChange={() => setSelectedStudent(null)}
            >
                <DialogContent className="max-w-md">
                    {selectedStudent && (
                        <>
                            <DialogHeader>
                                <DialogTitle>Étudiant</DialogTitle>
                            </DialogHeader>

                            <div className="flex flex-col items-center gap-4 py-4">
                                <Avatar className="h-20 w-20">
                                    <AvatarImage
                                        src={selectedStudent.photo_path}
                                    />

                                    <AvatarFallback>
                                        {selectedStudent.first_name[0]}
                                        {selectedStudent.last_name[0]}
                                    </AvatarFallback>
                                </Avatar>

                                <div className="text-center">
                                    <p className="text-lg font-semibold">
                                        {selectedStudent.last_name}{' '}
                                        {selectedStudent.first_name}
                                    </p>

                                    <p className="text-sm text-muted-foreground">
                                        {selectedStudent.email}
                                    </p>

                                    {selectedStudent.phone && (
                                        <p className="text-sm">
                                            {selectedStudent.phone}
                                        </p>
                                    )}

                                    {selectedStudent.student_number && (
                                        <p className="text-sm text-muted-foreground">
                                            {selectedStudent.student_number}
                                        </p>
                                    )}
                                </div>

                                <Badge
                                    className={
                                        statusColors[selectedStudent.status]
                                    }
                                >
                                    {selectedStudent.status}
                                </Badge>
                            </div>

                            <DialogFooter>
                                <Button
                                    variant="outline"
                                    onClick={() =>
                                        router.visit(
                                            admin.students.show(
                                                selectedStudent.id,
                                            ),
                                        )
                                    }
                                >
                                    Voir plus
                                </Button>
                            </DialogFooter>
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </>
    );
}
