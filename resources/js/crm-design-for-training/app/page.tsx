"use client"

import {
  FileText,
  Users,
  GraduationCap,
  CreditCard,
  Award,
  TrendingUp,
  Clock,
  AlertTriangle,
} from "lucide-react"
import { AdminLayout } from "@/components/admin-layout"
import { StatCard } from "@/components/stat-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import {
  applications,
  students,
  sessions,
  paymentPlans,
  certificates,
} from "@/lib/mock-data"

function statusBadge(statut: string) {
  const map: Record<string, { label: string; className: string }> = {
    soumis: {
      label: "Soumis",
      className: "bg-primary/10 text-primary border-primary/20",
    },
    accepte: {
      label: "Accepte",
      className: "bg-success/10 text-success border-success/20",
    },
    refuse: {
      label: "Refuse",
      className: "bg-destructive/10 text-destructive border-destructive/20",
    },
    complement: {
      label: "Complement",
      className: "bg-warning/10 text-warning border-warning/20",
    },
    en_cours: {
      label: "En cours",
      className: "bg-primary/10 text-primary border-primary/20",
    },
    complet: {
      label: "Complet",
      className: "bg-success/10 text-success border-success/20",
    },
    en_retard: {
      label: "En retard",
      className: "bg-destructive/10 text-destructive border-destructive/20",
    },
    planifiee: {
      label: "Planifiee",
      className: "bg-muted text-muted-foreground border-border",
    },
    terminee: {
      label: "Terminee",
      className: "bg-success/10 text-success border-success/20",
    },
  }
  const s = map[statut] || { label: statut, className: "" }
  return (
    <Badge variant="outline" className={s.className}>
      {s.label}
    </Badge>
  )
}

export default function DashboardPage() {
  const pendingApps = applications.filter((a) => a.statut === "soumis").length
  const activeStudents = students.filter((s) => s.statut === "actif").length
  const activeSessions = sessions.filter((s) => s.statut === "en_cours").length
  const totalRevenue = paymentPlans.reduce((acc, p) => {
    const paid = p.echeances
      .filter((e) => e.paye)
      .reduce((sum, e) => sum + e.montant, 0)
    return acc + paid
  }, 0)
  const pendingCerts = certificates.filter(
    (c) => c.statut === "en_attente"
  ).length
  const latePayments = paymentPlans.filter(
    (p) => p.statut === "en_retard"
  ).length

  return (
    <AdminLayout title="Tableau de bord">
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Tableau de bord
          </h1>
          <p className="text-sm text-muted-foreground">
            {"Vue d'ensemble du systeme de gestion academique ENSA"}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          <StatCard
            title="Candidatures en attente"
            value={pendingApps}
            icon={FileText}
            trend={{ value: "2 nouvelles", positive: true }}
          />
          <StatCard
            title="Etudiants actifs"
            value={activeStudents}
            icon={Users}
            description={`${students.length} total`}
          />
          <StatCard
            title="Sessions actives"
            value={activeSessions}
            icon={GraduationCap}
            description={`${sessions.length} total`}
          />
          <StatCard
            title="Revenus encaisses"
            value={`${(totalRevenue / 1000).toFixed(0)}K MAD`}
            icon={CreditCard}
            trend={{ value: "12%", positive: true }}
          />
          <StatCard
            title="Certificats en attente"
            value={pendingCerts}
            icon={Award}
          />
          <StatCard
            title="Paiements en retard"
            value={latePayments}
            icon={AlertTriangle}
            className={latePayments > 0 ? "border-destructive/30" : ""}
          />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-base font-semibold">
                Candidatures recentes
              </CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Candidat</TableHead>
                    <TableHead>Formation</TableHead>
                    <TableHead>Statut</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {applications.slice(0, 5).map((app) => (
                    <TableRow key={app.id}>
                      <TableCell className="font-medium">
                        {app.prenom} {app.nom}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {app.formationDemandee}
                      </TableCell>
                      <TableCell>{statusBadge(app.statut)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-base font-semibold">
                Sessions en cours
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-4">
                {sessions
                  .filter((s) => s.statut === "en_cours")
                  .map((session) => {
                    const pct = Math.round(
                      (session.inscrits / session.capacite) * 100
                    )
                    return (
                      <div key={session.id} className="flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-card-foreground">
                              {session.formationNom}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {session.formateurNom}
                            </p>
                          </div>
                          <span className="text-sm font-medium text-card-foreground">
                            {session.inscrits}/{session.capacite}
                          </span>
                        </div>
                        <Progress value={pct} className="h-2" />
                      </div>
                    )
                  })}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold">
                Etat des paiements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Etudiant</TableHead>
                    <TableHead>Formation</TableHead>
                    <TableHead>Montant</TableHead>
                    <TableHead>Statut</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paymentPlans.slice(0, 4).map((plan) => {
                    const paidAmount = plan.echeances
                      .filter((e) => e.paye)
                      .reduce((sum, e) => sum + e.montant, 0)
                    return (
                      <TableRow key={plan.id}>
                        <TableCell className="font-medium">
                          {plan.studentNom}
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {plan.certificationNom}
                        </TableCell>
                        <TableCell>
                          {paidAmount.toLocaleString("fr-FR")} /{" "}
                          {plan.montantTotal.toLocaleString("fr-FR")} MAD
                        </TableCell>
                        <TableCell>{statusBadge(plan.statut)}</TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold">
                Repartition des formations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-3">
                {[
                  {
                    label: "Interne (CRM)",
                    count: 3,
                    total: 6,
                    color: "bg-primary",
                  },
                  {
                    label: "Moodle",
                    count: 2,
                    total: 6,
                    color: "bg-accent",
                  },
                  {
                    label: "Externe presentiel",
                    count: 1,
                    total: 6,
                    color: "bg-warning",
                  },
                ].map((item) => (
                  <div key={item.label} className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-card-foreground">{item.label}</span>
                      <span className="font-medium text-card-foreground">
                        {item.count} formations
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-muted">
                      <div
                        className={`h-full rounded-full ${item.color}`}
                        style={{
                          width: `${(item.count / item.total) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
