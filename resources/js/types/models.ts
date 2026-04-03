import { ApplicationStatus, BadgeStatus, CertificateMention, CertificateStatus, ClassStatus, EnrollmentStatus, EvaluationMode, EvaluationSource, EvaluationType, FormationMode, PaymentPlanMode, PaymentPlanStatus, StudentStatus, TransactionMethod, TransactionStatus, ValidationStatus } from "./enums"
import { User } from "./auth"

export interface Application {
    id: string
    first_name: string
    last_name: string
    email: string
    phone: string
    birth_date: string | null
    birth_place: string | null
    nationality: string | null
    address: string | null
    city: string | null
    postal_code: string | null
    country: string | null
    last_diploma: string | null
    institution: string | null
    graduation_year: string | null
    academic_background: string | null
    requested_formations: string[]
    status: ApplicationStatus
    legal_declaration: boolean
    declaration_date: string | null
    reviewed_by: string | null
    reviewed_at: string | null
    review_notes: string | null
    rejection_reason: string | null
    student_id: string | null

    created_at: string
    updated_at: string
    deleted_at?: string | null

    // Relations (optionnelles si chargées)
    documents?: ApplicationDocument[]
    student?: Student
    reviewer?: User
    [key: string]: any
}

export interface ApplicationDocument {
    id: string
    application_id: string
    type: DocumentType
    original_name: string
    file_path: string
    mime_type: string
    file_size: number
    file_size_human?: string

    created_at: string
    updated_at: string

    application?: Application
    [key: string]: any
}

export interface Badge {
    id: string
    student_id: string
    class_id: string
    badge_number: string
    qr_code_path: string | null
    statut: BadgeStatus
    date_emission: string | null
    date_expiration: string | null
    revoque_par: string | null
    revoque_le: string | null
    raison_revocation: string | null
    metadata: Record<string, any> | null

    created_at: string
    updated_at: string
    deleted_at?: string | null

    student?: Student
    class?: CourseClass
    revokedBy?: User
}

export interface Certificate {
    id: string
    numero_unique: string
    student_id: string
    class_id: string
    enrollment_id: string
    titre: string
    description: string | null
    note_finale: string | null
    mention: CertificateMention | null
    hash: string | null
    qr_code_path: string | null
    pdf_path: string | null
    statut: CertificateStatus
    emis_par: string | null
    emis_le: string | null
    revoque_par: string | null
    revoque_le: string | null
    raison_revocation: string | null
    metadata: Record<string, any> | null

    created_at: string
    updated_at: string
    deleted_at?: string | null

    student?: Student
    class?: CourseClass
    enrollment?: Enrollment
    issuedBy?: User
    revokedBy?: User
}

export interface CourseClass {
    id: string
    formation_id: string
    code: string
    name: string
    start_date: string
    end_date: string
    start_time: string | null
    end_time: string | null
    location: string | null
    location_details: string | null
    instructor_id: string | null
    max_students: number | null
    enrolled_count: number
    status: ClassStatus
    metadata: Record<string, any> | null

    created_at: string
    updated_at: string
    deleted_at?: string | null

    instructor?: User
    enrollments?: Enrollment[]
}

export interface Enrollment {
    id: string
    student_id: string
    class_id: string
    status: EnrollmentStatus
    enrolled_at: string | null
    activated_at: string | null
    completed_at: string | null
    attendance_rate: string | null
    sessions_attended: number | null
    sessions_total: number | null
    notes: string | null

    created_at: string
    updated_at: string
    deleted_at?: string | null

    student?: Student
    class?: CourseClass
}

export interface Evaluation {
    id: string
    class_id: string
    name: string
    description: string | null
    type: EvaluationType
    weight: string
    max_score: string
    passing_score: string | null
    evaluation_date: string | null
    is_mandatory: boolean

    created_at: string
    updated_at: string
    deleted_at?: string | null

    class?: CourseClass
    studentEvaluations?: StudentEvaluation[]
}

export interface Formation {
    id: string
    formation_type_id: string
    code: string
    name: string
    description: string | null
    mode: FormationMode
    duration_hours: number | null
    duration_days: number | null
    price: string | null
    currency: string | null
    max_students: number | null
    prerequisites: string[] | null
    is_active: boolean
    metadata: Record<string, any> | null

    created_at: string
    updated_at: string
    deleted_at?: string | null

    formationType?: FormationType
    classes?: CourseClass[]
}

export interface FormationType {
    id: string
    name: string
    slug: string
    description: string | null
    requires_certification: boolean
    evaluation_mode: EvaluationMode
    is_active: boolean
    created_by: string | null

    created_at: string
    updated_at: string
    deleted_at?: string | null

    creator?: User
}

export interface Installment {
    id: string
    payment_plan_id: string
    numero: number
    montant: string
    montant_paye: string | null
    date_echeance: string
    date_paiement: string | null
    paye: boolean
    rappels_envoyes: number
    dernier_rappel_le: string | null

    created_at: string
    updated_at: string

    paymentPlan?: PaymentPlan
    transactions?: Transaction[]
}

export interface PaymentPlan {
    id: string
    student_id: string
    enrollment_id: string
    montant_total: string
    montant_paye: string
    montant_restant: string
    currency: string
    mode: PaymentPlanMode
    montant_minimum_activation: string | null
    inscription_activee: boolean
    statut: PaymentPlanStatus
    completed_at: string | null
    created_by: string | null

    created_at: string
    updated_at: string
    deleted_at?: string | null

    progress_percentage?: number
    next_due_installment?: Installment | null

    student?: Student
    enrollment?: Enrollment
    installments?: Installment[]
    transactions?: Transaction[]
}

export interface Student {
    id: string
    user_id: string | null
    student_number: string
    first_name: string
    last_name: string
    email: string
    phone: string | null
    birth_date: string | null
    birth_place: string | null
    nationality: string | null
    address: string | null
    city: string | null
    postal_code: string | null
    country: string | null
    last_diploma: string | null
    institution: string | null
    graduation_year: number | null
    photo_path: string | null
    status: StudentStatus

    created_at: string
    updated_at: string
    deleted_at?: string | null

    full_name?: string

    user?: User
    enrollments?: Enrollment[]
    paymentPlans?: PaymentPlan[]
    certificates?: Certificate[]
    badges?: Badge[]
}

export interface StudentEvaluation {
    id: string
    student_id: string
    class_id: string
    evaluation_id: string
    source: EvaluationSource
    score: string | null
    note_finale: string | null
    statut_validation: ValidationStatus
    presence: boolean
    commentaire: string | null
    saisi_par: string | null
    saisi_le: string | null
    valide_par: string | null
    valide_le: string | null
    metadata: Record<string, any> | null

    created_at: string
    updated_at: string
    deleted_at?: string | null

    student?: Student
    evaluation?: Evaluation
    enteredBy?: User
    validatedBy?: User
}

export interface Transaction {
    id: string
    payment_plan_id: string
    installment_id: string | null
    reference: string
    montant: string
    currency: string
    methode: TransactionMethod
    statut: TransactionStatus
    payment_provider: string | null
    provider_transaction_id: string | null
    payment_details: Record<string, any> | null
    receipt_path: string | null
    processed_by: string | null
    processed_at: string | null
    refunded_by: string | null
    refunded_at: string | null
    refund_reason: string | null

    created_at: string
    updated_at: string
    deleted_at?: string | null

    paymentPlan?: PaymentPlan
    installment?: Installment
    processedBy?: User
    refundedBy?: User
}