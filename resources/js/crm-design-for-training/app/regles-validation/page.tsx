"use client"

import { useState } from "react"
import { Settings2, Plus, Pencil, Check, X } from "lucide-react"
import { AdminLayout } from "@/components/admin-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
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
  DialogFooter,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { validationRules } from "@/lib/mock-data"
import type { ValidationRule } from "@/lib/mock-data"

function BoolBadge({ value, labelTrue, labelFalse }: { value: boolean; labelTrue: string; labelFalse: string }) {
  return (
    <Badge
      variant="outline"
      className={
        value
          ? "bg-success/10 text-success border-success/20"
          : "bg-muted text-muted-foreground border-border"
      }
    >
      {value ? labelTrue : labelFalse}
    </Badge>
  )
}

export default function ReglesValidationPage() {
  const [selectedRule, setSelectedRule] = useState<ValidationRule | null>(null)
  const [detailOpen, setDetailOpen] = useState(false)

  return (
    <AdminLayout
      title="Regles de validation"
      breadcrumbs={[
        { label: "Gestion" },
        { label: "Regles de validation" },
      ]}
    >
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              Regles de validation
            </h1>
            <p className="text-sm text-muted-foreground">
              Configuration des criteres de validation par formation
            </p>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Nouvelle regle
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col gap-1">
                <span className="text-sm text-muted-foreground">Formations couvertes</span>
                <span className="text-2xl font-bold text-card-foreground">{validationRules.length}</span>
                <span className="text-xs text-muted-foreground">
                  sur 6 formations actives
                </span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col gap-1">
                <span className="text-sm text-muted-foreground">Note minimale moyenne</span>
                <span className="text-2xl font-bold text-card-foreground">
                  {(
                    validationRules.reduce((acc, r) => acc + r.noteMinimale, 0) /
                    validationRules.length
                  ).toFixed(1)}
                  /20
                </span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col gap-1">
                <span className="text-sm text-muted-foreground">Validation manuelle requise</span>
                <span className="text-2xl font-bold text-card-foreground">
                  {validationRules.filter((r) => r.validationManuelleResponsable).length}
                </span>
                <span className="text-xs text-muted-foreground">
                  formations
                </span>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-semibold">
              Regles par formation
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Formation</TableHead>
                  <TableHead>Note min.</TableHead>
                  <TableHead>Presence min.</TableHead>
                  <TableHead>Paiement complet</TableHead>
                  <TableHead>Examens obligatoires</TableHead>
                  <TableHead>Validation manuelle</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {validationRules.map((rule) => (
                  <TableRow key={rule.id}>
                    <TableCell className="font-medium">
                      {rule.formationNom}
                    </TableCell>
                    <TableCell>
                      <span className="font-semibold">{rule.noteMinimale}/20</span>
                    </TableCell>
                    <TableCell>
                      <span className="font-semibold">{rule.presenceMinimale}%</span>
                    </TableCell>
                    <TableCell>
                      <BoolBadge value={rule.paiementCompletRequis} labelTrue="Requis" labelFalse="Non requis" />
                    </TableCell>
                    <TableCell>
                      <BoolBadge value={rule.examensObligatoires} labelTrue="Oui" labelFalse="Non" />
                    </TableCell>
                    <TableCell>
                      <BoolBadge value={rule.validationManuelleResponsable} labelTrue="Oui" labelFalse="Non" />
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => {
                          setSelectedRule(rule)
                          setDetailOpen(true)
                        }}
                      >
                        <Pencil className="h-4 w-4" />
                        <span className="sr-only">Modifier</span>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Modifier la regle</DialogTitle>
            <DialogDescription>{selectedRule?.formationNom}</DialogDescription>
          </DialogHeader>
          {selectedRule && (
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="noteMin">Note minimale (/20)</Label>
                <Input
                  id="noteMin"
                  type="number"
                  defaultValue={selectedRule.noteMinimale}
                  min={0}
                  max={20}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="presMin">Presence minimale (%)</Label>
                <Input
                  id="presMin"
                  type="number"
                  defaultValue={selectedRule.presenceMinimale}
                  min={0}
                  max={100}
                />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <Label htmlFor="paiement">Paiement complet requis</Label>
                <Switch
                  id="paiement"
                  defaultChecked={selectedRule.paiementCompletRequis}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="examens">Examens obligatoires</Label>
                <Switch
                  id="examens"
                  defaultChecked={selectedRule.examensObligatoires}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="validation">Validation manuelle responsable</Label>
                <Switch
                  id="validation"
                  defaultChecked={selectedRule.validationManuelleResponsable}
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setDetailOpen(false)}>
              Annuler
            </Button>
            <Button onClick={() => setDetailOpen(false)}>Enregistrer</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  )
}
