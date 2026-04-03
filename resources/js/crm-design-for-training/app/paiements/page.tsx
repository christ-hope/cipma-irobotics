"use client"

import { useState } from "react"
import {
  CreditCard,
  Search,
  Eye,
  DollarSign,
  AlertTriangle,
  CheckCircle,
  ArrowUpDown,
} from "lucide-react"
import { AdminLayout } from "@/components/admin-layout"
import { StatCard } from "@/components/stat-card"
import { StatusBadge, formatCurrency, formatDate } from "@/lib/status-helpers"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { paymentPlans, transactions } from "@/lib/mock-data"
import type { PaymentPlan } from "@/lib/mock-data"

export default function PaiementsPage() {
  const [search, setSearch] = useState("")
  const [selectedPlan, setSelectedPlan] = useState<PaymentPlan | null>(null)
  const [detailOpen, setDetailOpen] = useState(false)

  const filteredPlans = paymentPlans.filter((p) =>
    p.studentNom.toLowerCase().includes(search.toLowerCase())
  )

  const filteredTxns = transactions.filter((t) =>
    t.studentNom.toLowerCase().includes(search.toLowerCase())
  )

  const totalEncaisse = paymentPlans.reduce((acc, p) => {
    return (
      acc +
      p.echeances.filter((e) => e.paye).reduce((sum, e) => sum + e.montant, 0)
    )
  }, 0)

  const totalAttendu = paymentPlans.reduce(
    (acc, p) => acc + p.montantTotal,
    0
  )

  const stats = {
    totalPlans: paymentPlans.length,
    complets: paymentPlans.filter((p) => p.statut === "complet").length,
    enRetard: paymentPlans.filter((p) => p.statut === "en_retard").length,
    encaisse: totalEncaisse,
    attendu: totalAttendu,
  }

  return (
    <AdminLayout
      title="Paiements"
      breadcrumbs={[{ label: "Gestion" }, { label: "Paiements" }]}
    >
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Paiements</h1>
          <p className="text-sm text-muted-foreground">
            {"Gestion des plans de paiement et echeanciers"}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total encaisse"
            value={formatCurrency(stats.encaisse)}
            icon={DollarSign}
            trend={{ value: `${Math.round((stats.encaisse / stats.attendu) * 100)}%`, positive: true }}
          />
          <StatCard
            title="Plans complets"
            value={stats.complets}
            icon={CheckCircle}
            description={`sur ${stats.totalPlans} plans`}
          />
          <StatCard
            title="Paiements en retard"
            value={stats.enRetard}
            icon={AlertTriangle}
            className={stats.enRetard > 0 ? "border-destructive/30" : ""}
          />
          <StatCard
            title="Montant total attendu"
            value={formatCurrency(stats.attendu)}
            icon={CreditCard}
          />
        </div>

        <Tabs defaultValue="plans">
          <TabsList>
            <TabsTrigger value="plans">Plans de paiement</TabsTrigger>
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
          </TabsList>

          <TabsContent value="plans" className="mt-4">
            <Card>
              <CardHeader className="pb-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <CardTitle className="text-base font-semibold">
                    Plans de paiement
                  </CardTitle>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="Rechercher..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="pl-9 w-64"
                    />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Etudiant</TableHead>
                      <TableHead>Formation</TableHead>
                      <TableHead>Montant total</TableHead>
                      <TableHead>Paye</TableHead>
                      <TableHead>Progression</TableHead>
                      <TableHead>Mode</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredPlans.map((plan) => {
                      const paidAmount = plan.echeances
                        .filter((e) => e.paye)
                        .reduce((sum, e) => sum + e.montant, 0)
                      const pct = Math.round(
                        (paidAmount / plan.montantTotal) * 100
                      )
                      return (
                        <TableRow key={plan.id}>
                          <TableCell className="font-medium">
                            {plan.studentNom}
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {plan.certificationNom}
                          </TableCell>
                          <TableCell className="font-medium">
                            {formatCurrency(plan.montantTotal)}
                          </TableCell>
                          <TableCell>
                            {formatCurrency(paidAmount)}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Progress value={pct} className="h-2 w-16" />
                              <span className="text-xs text-muted-foreground">
                                {pct}%
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <StatusBadge status={plan.mode} />
                          </TableCell>
                          <TableCell>
                            <StatusBadge status={plan.statut} />
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => {
                                setSelectedPlan(plan)
                                setDetailOpen(true)
                              }}
                            >
                              <Eye className="h-4 w-4" />
                              <span className="sr-only">Voir</span>
                            </Button>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="transactions" className="mt-4">
            <Card>
              <CardHeader className="pb-4">
                <CardTitle className="text-base font-semibold">
                  Historique des transactions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Reference</TableHead>
                      <TableHead>Etudiant</TableHead>
                      <TableHead>Montant</TableHead>
                      <TableHead>Methode</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead>Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTxns.map((txn) => (
                      <TableRow key={txn.id}>
                        <TableCell className="font-mono text-xs">
                          {txn.reference}
                        </TableCell>
                        <TableCell className="font-medium">
                          {txn.studentNom}
                        </TableCell>
                        <TableCell className="font-medium">
                          {formatCurrency(txn.montant)}
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="capitalize">
                            {txn.methode}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <StatusBadge status={txn.statut} />
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {formatDate(txn.date)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Plan de paiement</DialogTitle>
            <DialogDescription>
              {selectedPlan?.studentNom} — {selectedPlan?.certificationNom}
            </DialogDescription>
          </DialogHeader>
          {selectedPlan && (
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Montant total</span>
                  <p className="text-lg font-bold">
                    {formatCurrency(selectedPlan.montantTotal)}
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground">Mode</span>
                  <div className="mt-1">
                    <StatusBadge status={selectedPlan.mode} />
                  </div>
                </div>
              </div>
              <Separator />
              <div>
                <h4 className="mb-3 text-sm font-semibold text-foreground">
                  Echeancier
                </h4>
                <div className="flex flex-col gap-2">
                  {selectedPlan.echeances.map((ech, i) => (
                    <div
                      key={ech.id}
                      className={`flex items-center justify-between rounded-lg border p-3 ${
                        ech.paye
                          ? "border-success/20 bg-success/5"
                          : "border-border"
                      }`}
                    >
                      <div>
                        <span className="text-sm font-medium text-foreground">
                          Echeance {i + 1}
                        </span>
                        <p className="text-xs text-muted-foreground">
                          {formatDate(ech.dateEcheance)}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-semibold text-foreground">
                          {formatCurrency(ech.montant)}
                        </span>
                        {ech.paye ? (
                          <Badge
                            variant="outline"
                            className="bg-success/10 text-success border-success/20"
                          >
                            Paye
                          </Badge>
                        ) : (
                          <Badge
                            variant="outline"
                            className="bg-muted text-muted-foreground border-border"
                          >
                            En attente
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </AdminLayout>
  )
}
