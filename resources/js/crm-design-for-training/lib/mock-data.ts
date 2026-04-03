// Mock data for the ENSA CRM

export type Application = {
  id: string
  nom: string
  prenom: string
  email: string
  telephone: string
  dateNaissance: string
  formationDemandee: string
  niveauEtude: string
  statut: "soumis" | "accepte" | "refuse" | "complement"
  dateSoumission: string
  documents: string[]
}

export type Student = {
  id: string
  nom: string
  prenom: string
  email: string
  telephone: string
  dateNaissance: string
  dateInscription: string
  statut: "actif" | "inactif" | "diplome" | "suspendu"
  formations: string[]
  photo?: string
}

export type Formation = {
  id: string
  nom: string
  typeSource: "interne" | "moodle" | "externe_presentiel"
  mode: "online" | "presentiel" | "hybride"
  gestionEvaluation: "crm" | "moodle" | "manuel"
  tarif: number
  actif: boolean
  duree: string
  description: string
}

export type Session = {
  id: string
  formationId: string
  formationNom: string
  dateDebut: string
  dateFin: string
  statut: "planifiee" | "en_cours" | "terminee" | "annulee"
  formateurNom: string
  inscrits: number
  capacite: number
}

export type Evaluation = {
  id: string
  studentId: string
  studentNom: string
  sessionId: string
  sessionNom: string
  noteFinale: number | null
  statutValidation: "valide" | "non_valide" | "en_attente"
  sourceEvaluation: "crm" | "moodle" | "manuel"
  saisiPar: string
  validePar: string | null
  dateEvaluation: string
  presence: number
}

export type ValidationRule = {
  id: string
  formationId: string
  formationNom: string
  noteMinimale: number
  presenceMinimale: number
  paiementCompletRequis: boolean
  examensObligatoires: boolean
  validationManuelleResponsable: boolean
}

export type PaymentPlan = {
  id: string
  studentId: string
  studentNom: string
  certificationNom: string
  montantTotal: number
  mode: "total" | "echelonne"
  statut: "en_cours" | "complet" | "en_retard" | "annule"
  echeances: Installment[]
}

export type Installment = {
  id: string
  montant: number
  dateEcheance: string
  paye: boolean
  datePaiement: string | null
}

export type Transaction = {
  id: string
  planId: string
  studentNom: string
  montant: number
  reference: string
  methode: "carte" | "virement" | "especes" | "cheque"
  statut: "reussi" | "echoue" | "en_attente"
  date: string
}

export type Certificate = {
  id: string
  numeroUnique: string
  studentId: string
  studentNom: string
  certificationNom: string
  statut: "en_attente" | "delivre" | "revoque"
  dateDelivrance: string | null
  hash: string
}

export type BadgeItem = {
  id: string
  studentId: string
  studentNom: string
  sessionNom: string
  statut: "actif" | "expire" | "revoque"
  dateDelivrance: string
  expiration: string | null
}

// --- Mock Data ---

export const applications: Application[] = [
  {
    id: "app-001",
    nom: "Benali",
    prenom: "Youssef",
    email: "y.benali@email.com",
    telephone: "+212 661 234 567",
    dateNaissance: "1999-03-15",
    formationDemandee: "Genie Informatique",
    niveauEtude: "Bac+2",
    statut: "soumis",
    dateSoumission: "2026-01-20",
    documents: ["CV", "Releve de notes", "Diplome"],
  },
  {
    id: "app-002",
    nom: "El Amrani",
    prenom: "Fatima",
    email: "f.elamrani@email.com",
    telephone: "+212 662 345 678",
    dateNaissance: "2000-07-22",
    formationDemandee: "Data Science",
    niveauEtude: "Bac+3",
    statut: "accepte",
    dateSoumission: "2026-01-15",
    documents: ["CV", "Releve de notes", "Lettre de motivation"],
  },
  {
    id: "app-003",
    nom: "Ouahbi",
    prenom: "Karim",
    email: "k.ouahbi@email.com",
    telephone: "+212 663 456 789",
    dateNaissance: "1998-11-30",
    formationDemandee: "Cybersecurite",
    niveauEtude: "Bac+4",
    statut: "refuse",
    dateSoumission: "2026-01-10",
    documents: ["CV", "Diplome"],
  },
  {
    id: "app-004",
    nom: "Tahiri",
    prenom: "Amina",
    email: "a.tahiri@email.com",
    telephone: "+212 664 567 890",
    dateNaissance: "2001-05-18",
    formationDemandee: "Intelligence Artificielle",
    niveauEtude: "Bac+2",
    statut: "complement",
    dateSoumission: "2026-01-25",
    documents: ["CV"],
  },
  {
    id: "app-005",
    nom: "Bouazzaoui",
    prenom: "Omar",
    email: "o.bouazzaoui@email.com",
    telephone: "+212 665 678 901",
    dateNaissance: "1999-09-08",
    formationDemandee: "Genie Informatique",
    niveauEtude: "Bac+3",
    statut: "soumis",
    dateSoumission: "2026-02-01",
    documents: ["CV", "Releve de notes", "Diplome", "Lettre de motivation"],
  },
  {
    id: "app-006",
    nom: "Idrissi",
    prenom: "Sara",
    email: "s.idrissi@email.com",
    telephone: "+212 666 789 012",
    dateNaissance: "2000-12-03",
    formationDemandee: "Cloud Computing",
    niveauEtude: "Bac+5",
    statut: "accepte",
    dateSoumission: "2026-01-05",
    documents: ["CV", "Releve de notes", "Diplome"],
  },
]

export const students: Student[] = [
  {
    id: "stu-001",
    nom: "El Amrani",
    prenom: "Fatima",
    email: "f.elamrani@email.com",
    telephone: "+212 662 345 678",
    dateNaissance: "2000-07-22",
    dateInscription: "2025-09-01",
    statut: "actif",
    formations: ["Data Science", "Machine Learning Avance"],
  },
  {
    id: "stu-002",
    nom: "Idrissi",
    prenom: "Sara",
    email: "s.idrissi@email.com",
    telephone: "+212 666 789 012",
    dateNaissance: "2000-12-03",
    dateInscription: "2025-09-01",
    statut: "actif",
    formations: ["Cloud Computing"],
  },
  {
    id: "stu-003",
    nom: "Kabbaj",
    prenom: "Mehdi",
    email: "m.kabbaj@email.com",
    telephone: "+212 667 890 123",
    dateNaissance: "1998-04-14",
    dateInscription: "2024-09-01",
    statut: "diplome",
    formations: ["Genie Informatique"],
  },
  {
    id: "stu-004",
    nom: "Chraibi",
    prenom: "Nadia",
    email: "n.chraibi@email.com",
    telephone: "+212 668 901 234",
    dateNaissance: "1999-08-27",
    dateInscription: "2025-01-15",
    statut: "actif",
    formations: ["Cybersecurite", "Reseaux Avances"],
  },
  {
    id: "stu-005",
    nom: "Fassi",
    prenom: "Rachid",
    email: "r.fassi@email.com",
    telephone: "+212 669 012 345",
    dateNaissance: "2001-01-09",
    dateInscription: "2025-09-01",
    statut: "suspendu",
    formations: ["Intelligence Artificielle"],
  },
]

export const formations: Formation[] = [
  {
    id: "for-001",
    nom: "Genie Informatique",
    typeSource: "interne",
    mode: "presentiel",
    gestionEvaluation: "crm",
    tarif: 45000,
    actif: true,
    duree: "2 ans",
    description: "Formation complete en genie informatique couvrant les fondamentaux et les technologies avancees.",
  },
  {
    id: "for-002",
    nom: "Data Science",
    typeSource: "interne",
    mode: "hybride",
    gestionEvaluation: "crm",
    tarif: 52000,
    actif: true,
    duree: "18 mois",
    description: "Programme avance en science des donnees, statistiques et apprentissage automatique.",
  },
  {
    id: "for-003",
    nom: "Cybersecurite",
    typeSource: "moodle",
    mode: "online",
    gestionEvaluation: "moodle",
    tarif: 38000,
    actif: true,
    duree: "12 mois",
    description: "Formation en securite des systemes informatiques et reseaux.",
  },
  {
    id: "for-004",
    nom: "Cloud Computing",
    typeSource: "externe_presentiel",
    mode: "presentiel",
    gestionEvaluation: "manuel",
    tarif: 42000,
    actif: true,
    duree: "12 mois",
    description: "Programme en partenariat avec AWS et Azure pour la maitrise du cloud.",
  },
  {
    id: "for-005",
    nom: "Intelligence Artificielle",
    typeSource: "interne",
    mode: "hybride",
    gestionEvaluation: "crm",
    tarif: 55000,
    actif: true,
    duree: "2 ans",
    description: "Formation avancee en IA, deep learning et traitement du langage naturel.",
  },
  {
    id: "for-006",
    nom: "Machine Learning Avance",
    typeSource: "moodle",
    mode: "online",
    gestionEvaluation: "moodle",
    tarif: 35000,
    actif: false,
    duree: "6 mois",
    description: "Cours avance en apprentissage automatique et optimisation de modeles.",
  },
]

export const sessions: Session[] = [
  {
    id: "ses-001",
    formationId: "for-001",
    formationNom: "Genie Informatique",
    dateDebut: "2025-09-01",
    dateFin: "2027-06-30",
    statut: "en_cours",
    formateurNom: "Dr. Ahmed Mansouri",
    inscrits: 28,
    capacite: 35,
  },
  {
    id: "ses-002",
    formationId: "for-002",
    formationNom: "Data Science",
    dateDebut: "2025-09-15",
    dateFin: "2027-03-15",
    statut: "en_cours",
    formateurNom: "Dr. Leila Bennani",
    inscrits: 22,
    capacite: 30,
  },
  {
    id: "ses-003",
    formationId: "for-003",
    formationNom: "Cybersecurite",
    dateDebut: "2026-01-10",
    dateFin: "2027-01-10",
    statut: "en_cours",
    formateurNom: "Pr. Karim Tazi",
    inscrits: 18,
    capacite: 25,
  },
  {
    id: "ses-004",
    formationId: "for-004",
    formationNom: "Cloud Computing",
    dateDebut: "2026-02-01",
    dateFin: "2027-02-01",
    statut: "planifiee",
    formateurNom: "Ing. Sofia Alaoui",
    inscrits: 12,
    capacite: 20,
  },
  {
    id: "ses-005",
    formationId: "for-005",
    formationNom: "Intelligence Artificielle",
    dateDebut: "2025-09-01",
    dateFin: "2027-06-30",
    statut: "en_cours",
    formateurNom: "Dr. Mohamed Filali",
    inscrits: 25,
    capacite: 30,
  },
  {
    id: "ses-006",
    formationId: "for-001",
    formationNom: "Genie Informatique",
    dateDebut: "2024-09-01",
    dateFin: "2026-06-30",
    statut: "terminee",
    formateurNom: "Dr. Ahmed Mansouri",
    inscrits: 32,
    capacite: 35,
  },
]

export const evaluations: Evaluation[] = [
  {
    id: "eval-001",
    studentId: "stu-001",
    studentNom: "El Amrani Fatima",
    sessionId: "ses-002",
    sessionNom: "Data Science - Session 2025",
    noteFinale: 16.5,
    statutValidation: "valide",
    sourceEvaluation: "crm",
    saisiPar: "Dr. Leila Bennani",
    validePar: "Resp. Academique",
    dateEvaluation: "2026-01-20",
    presence: 95,
  },
  {
    id: "eval-002",
    studentId: "stu-002",
    studentNom: "Idrissi Sara",
    sessionId: "ses-004",
    sessionNom: "Cloud Computing - Session 2026",
    noteFinale: 14.0,
    statutValidation: "valide",
    sourceEvaluation: "manuel",
    saisiPar: "Ing. Sofia Alaoui",
    validePar: "Resp. Academique",
    dateEvaluation: "2026-01-15",
    presence: 88,
  },
  {
    id: "eval-003",
    studentId: "stu-004",
    studentNom: "Chraibi Nadia",
    sessionId: "ses-003",
    sessionNom: "Cybersecurite - Session 2026",
    noteFinale: 11.0,
    statutValidation: "non_valide",
    sourceEvaluation: "moodle",
    saisiPar: "Pr. Karim Tazi",
    validePar: null,
    dateEvaluation: "2026-01-18",
    presence: 72,
  },
  {
    id: "eval-004",
    studentId: "stu-005",
    studentNom: "Fassi Rachid",
    sessionId: "ses-005",
    sessionNom: "Intelligence Artificielle - Session 2025",
    noteFinale: null,
    statutValidation: "en_attente",
    sourceEvaluation: "crm",
    saisiPar: "Dr. Mohamed Filali",
    validePar: null,
    dateEvaluation: "2026-02-01",
    presence: 60,
  },
  {
    id: "eval-005",
    studentId: "stu-003",
    studentNom: "Kabbaj Mehdi",
    sessionId: "ses-006",
    sessionNom: "Genie Informatique - Session 2024",
    noteFinale: 15.5,
    statutValidation: "valide",
    sourceEvaluation: "crm",
    saisiPar: "Dr. Ahmed Mansouri",
    validePar: "Resp. Academique",
    dateEvaluation: "2025-12-15",
    presence: 92,
  },
]

export const validationRules: ValidationRule[] = [
  {
    id: "rule-001",
    formationId: "for-001",
    formationNom: "Genie Informatique",
    noteMinimale: 12,
    presenceMinimale: 80,
    paiementCompletRequis: true,
    examensObligatoires: true,
    validationManuelleResponsable: true,
  },
  {
    id: "rule-002",
    formationId: "for-002",
    formationNom: "Data Science",
    noteMinimale: 12,
    presenceMinimale: 75,
    paiementCompletRequis: true,
    examensObligatoires: true,
    validationManuelleResponsable: true,
  },
  {
    id: "rule-003",
    formationId: "for-003",
    formationNom: "Cybersecurite",
    noteMinimale: 14,
    presenceMinimale: 80,
    paiementCompletRequis: true,
    examensObligatoires: false,
    validationManuelleResponsable: false,
  },
  {
    id: "rule-004",
    formationId: "for-004",
    formationNom: "Cloud Computing",
    noteMinimale: 12,
    presenceMinimale: 85,
    paiementCompletRequis: true,
    examensObligatoires: true,
    validationManuelleResponsable: true,
  },
  {
    id: "rule-005",
    formationId: "for-005",
    formationNom: "Intelligence Artificielle",
    noteMinimale: 13,
    presenceMinimale: 80,
    paiementCompletRequis: true,
    examensObligatoires: true,
    validationManuelleResponsable: true,
  },
]

export const paymentPlans: PaymentPlan[] = [
  {
    id: "pay-001",
    studentId: "stu-001",
    studentNom: "El Amrani Fatima",
    certificationNom: "Data Science",
    montantTotal: 52000,
    mode: "echelonne",
    statut: "en_cours",
    echeances: [
      { id: "inst-001", montant: 13000, dateEcheance: "2025-09-01", paye: true, datePaiement: "2025-08-28" },
      { id: "inst-002", montant: 13000, dateEcheance: "2025-12-01", paye: true, datePaiement: "2025-11-30" },
      { id: "inst-003", montant: 13000, dateEcheance: "2026-03-01", paye: false, datePaiement: null },
      { id: "inst-004", montant: 13000, dateEcheance: "2026-06-01", paye: false, datePaiement: null },
    ],
  },
  {
    id: "pay-002",
    studentId: "stu-002",
    studentNom: "Idrissi Sara",
    certificationNom: "Cloud Computing",
    montantTotal: 42000,
    mode: "total",
    statut: "complet",
    echeances: [
      { id: "inst-005", montant: 42000, dateEcheance: "2025-09-01", paye: true, datePaiement: "2025-08-25" },
    ],
  },
  {
    id: "pay-003",
    studentId: "stu-004",
    studentNom: "Chraibi Nadia",
    certificationNom: "Cybersecurite",
    montantTotal: 38000,
    mode: "echelonne",
    statut: "en_retard",
    echeances: [
      { id: "inst-006", montant: 12667, dateEcheance: "2025-09-01", paye: true, datePaiement: "2025-09-05" },
      { id: "inst-007", montant: 12667, dateEcheance: "2025-12-01", paye: false, datePaiement: null },
      { id: "inst-008", montant: 12666, dateEcheance: "2026-03-01", paye: false, datePaiement: null },
    ],
  },
  {
    id: "pay-004",
    studentId: "stu-003",
    studentNom: "Kabbaj Mehdi",
    certificationNom: "Genie Informatique",
    montantTotal: 45000,
    mode: "echelonne",
    statut: "complet",
    echeances: [
      { id: "inst-009", montant: 15000, dateEcheance: "2024-09-01", paye: true, datePaiement: "2024-08-30" },
      { id: "inst-010", montant: 15000, dateEcheance: "2025-01-01", paye: true, datePaiement: "2024-12-28" },
      { id: "inst-011", montant: 15000, dateEcheance: "2025-05-01", paye: true, datePaiement: "2025-04-29" },
    ],
  },
  {
    id: "pay-005",
    studentId: "stu-005",
    studentNom: "Fassi Rachid",
    certificationNom: "Intelligence Artificielle",
    montantTotal: 55000,
    mode: "echelonne",
    statut: "annule",
    echeances: [
      { id: "inst-012", montant: 13750, dateEcheance: "2025-09-01", paye: true, datePaiement: "2025-09-01" },
      { id: "inst-013", montant: 13750, dateEcheance: "2025-12-01", paye: false, datePaiement: null },
      { id: "inst-014", montant: 13750, dateEcheance: "2026-03-01", paye: false, datePaiement: null },
      { id: "inst-015", montant: 13750, dateEcheance: "2026-06-01", paye: false, datePaiement: null },
    ],
  },
]

export const transactions: Transaction[] = [
  {
    id: "txn-001",
    planId: "pay-001",
    studentNom: "El Amrani Fatima",
    montant: 13000,
    reference: "TXN-2025-08-001",
    methode: "virement",
    statut: "reussi",
    date: "2025-08-28",
  },
  {
    id: "txn-002",
    planId: "pay-001",
    studentNom: "El Amrani Fatima",
    montant: 13000,
    reference: "TXN-2025-11-002",
    methode: "virement",
    statut: "reussi",
    date: "2025-11-30",
  },
  {
    id: "txn-003",
    planId: "pay-002",
    studentNom: "Idrissi Sara",
    montant: 42000,
    reference: "TXN-2025-08-003",
    methode: "carte",
    statut: "reussi",
    date: "2025-08-25",
  },
  {
    id: "txn-004",
    planId: "pay-003",
    studentNom: "Chraibi Nadia",
    montant: 12667,
    reference: "TXN-2025-09-004",
    methode: "cheque",
    statut: "reussi",
    date: "2025-09-05",
  },
  {
    id: "txn-005",
    planId: "pay-004",
    studentNom: "Kabbaj Mehdi",
    montant: 15000,
    reference: "TXN-2024-08-005",
    methode: "virement",
    statut: "reussi",
    date: "2024-08-30",
  },
  {
    id: "txn-006",
    planId: "pay-005",
    studentNom: "Fassi Rachid",
    montant: 13750,
    reference: "TXN-2025-09-006",
    methode: "especes",
    statut: "reussi",
    date: "2025-09-01",
  },
]

export const certificates: Certificate[] = [
  {
    id: "cert-001",
    numeroUnique: "ENSA-CERT-2026-001",
    studentId: "stu-003",
    studentNom: "Kabbaj Mehdi",
    certificationNom: "Genie Informatique",
    statut: "delivre",
    dateDelivrance: "2026-01-15",
    hash: "a3f8c2d1e5b7f9a0c4d6e8f2a1b3c5d7",
  },
  {
    id: "cert-002",
    numeroUnique: "ENSA-CERT-2026-002",
    studentId: "stu-001",
    studentNom: "El Amrani Fatima",
    certificationNom: "Data Science",
    statut: "en_attente",
    dateDelivrance: null,
    hash: "b4g9d3e2f6c8g0b1d5e7f9g3b2c4d6e8",
  },
  {
    id: "cert-003",
    numeroUnique: "ENSA-CERT-2025-015",
    studentId: "stu-002",
    studentNom: "Idrissi Sara",
    certificationNom: "Cloud Computing",
    statut: "en_attente",
    dateDelivrance: null,
    hash: "c5h0e4f3g7d9h1c2e6f8g0h4c3d5e7f9",
  },
]

export const badges: BadgeItem[] = [
  {
    id: "badge-001",
    studentId: "stu-003",
    studentNom: "Kabbaj Mehdi",
    sessionNom: "Genie Informatique - Session 2024",
    statut: "actif",
    dateDelivrance: "2026-01-15",
    expiration: "2028-01-15",
  },
  {
    id: "badge-002",
    studentId: "stu-001",
    studentNom: "El Amrani Fatima",
    sessionNom: "Data Science - Session 2025",
    statut: "actif",
    dateDelivrance: "2026-01-20",
    expiration: "2028-01-20",
  },
  {
    id: "badge-003",
    studentId: "stu-002",
    studentNom: "Idrissi Sara",
    sessionNom: "Cloud Computing - Session 2026",
    statut: "actif",
    dateDelivrance: "2026-01-15",
    expiration: "2028-01-15",
  },
  {
    id: "badge-004",
    studentId: "stu-004",
    studentNom: "Chraibi Nadia",
    sessionNom: "Cybersecurite - Session 2026",
    statut: "expire",
    dateDelivrance: "2024-01-10",
    expiration: "2025-01-10",
  },
]
