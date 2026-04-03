import { Badge } from "@/components/ui/badge"

const statusMap: Record<string, { label: string; className: string }> = {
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
    label: "Complement requis",
    className: "bg-warning/10 text-warning border-warning/20",
  },
  actif: {
    label: "Actif",
    className: "bg-success/10 text-success border-success/20",
  },
  inactif: {
    label: "Inactif",
    className: "bg-muted text-muted-foreground border-border",
  },
  diplome: {
    label: "Diplome",
    className: "bg-primary/10 text-primary border-primary/20",
  },
  suspendu: {
    label: "Suspendu",
    className: "bg-destructive/10 text-destructive border-destructive/20",
  },
  en_cours: {
    label: "En cours",
    className: "bg-primary/10 text-primary border-primary/20",
  },
  planifiee: {
    label: "Planifiee",
    className: "bg-muted text-muted-foreground border-border",
  },
  terminee: {
    label: "Terminee",
    className: "bg-success/10 text-success border-success/20",
  },
  annulee: {
    label: "Annulee",
    className: "bg-destructive/10 text-destructive border-destructive/20",
  },
  valide: {
    label: "Valide",
    className: "bg-success/10 text-success border-success/20",
  },
  non_valide: {
    label: "Non valide",
    className: "bg-destructive/10 text-destructive border-destructive/20",
  },
  en_attente: {
    label: "En attente",
    className: "bg-warning/10 text-warning border-warning/20",
  },
  complet: {
    label: "Complet",
    className: "bg-success/10 text-success border-success/20",
  },
  en_retard: {
    label: "En retard",
    className: "bg-destructive/10 text-destructive border-destructive/20",
  },
  annule: {
    label: "Annule",
    className: "bg-destructive/10 text-destructive border-destructive/20",
  },
  delivre: {
    label: "Delivre",
    className: "bg-success/10 text-success border-success/20",
  },
  revoque: {
    label: "Revoque",
    className: "bg-destructive/10 text-destructive border-destructive/20",
  },
  expire: {
    label: "Expire",
    className: "bg-warning/10 text-warning border-warning/20",
  },
  reussi: {
    label: "Reussi",
    className: "bg-success/10 text-success border-success/20",
  },
  echoue: {
    label: "Echoue",
    className: "bg-destructive/10 text-destructive border-destructive/20",
  },
  interne: {
    label: "Interne",
    className: "bg-primary/10 text-primary border-primary/20",
  },
  moodle: {
    label: "Moodle",
    className: "bg-accent/10 text-accent border-accent/20",
  },
  externe_presentiel: {
    label: "Externe",
    className: "bg-warning/10 text-warning border-warning/20",
  },
  crm: {
    label: "CRM",
    className: "bg-primary/10 text-primary border-primary/20",
  },
  manuel: {
    label: "Manuel",
    className: "bg-warning/10 text-warning border-warning/20",
  },
  online: {
    label: "En ligne",
    className: "bg-primary/10 text-primary border-primary/20",
  },
  presentiel: {
    label: "Presentiel",
    className: "bg-accent/10 text-accent border-accent/20",
  },
  hybride: {
    label: "Hybride",
    className: "bg-warning/10 text-warning border-warning/20",
  },
  total: {
    label: "Total",
    className: "bg-success/10 text-success border-success/20",
  },
  echelonne: {
    label: "Echelonne",
    className: "bg-primary/10 text-primary border-primary/20",
  },
}

export function StatusBadge({ status }: { status: string }) {
  const s = statusMap[status] || { label: status, className: "" }
  return (
    <Badge variant="outline" className={s.className}>
      {s.label}
    </Badge>
  )
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "decimal",
    minimumFractionDigits: 0,
  }).format(amount) + " MAD"
}

export function formatDate(dateStr: string | null) {
  if (!dateStr) return "—"
  return new Date(dateStr).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
}
