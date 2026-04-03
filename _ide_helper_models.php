<?php

// @formatter:off
// phpcs:ignoreFile
/**
 * A helper file for your Eloquent Models
 * Copy the phpDocs from this file to the correct Model,
 * And remove them from this file, to prevent double declarations.
 *
 * @author Barry vd. Heuvel <barryvdh@gmail.com>
 */


namespace App\Models{
/**
 * @property string $id
 * @property string $first_name
 * @property string $last_name
 * @property string $email
 * @property string $phone
 * @property \Carbon\CarbonImmutable $birth_date
 * @property string|null $birth_place
 * @property string $nationality
 * @property string $address
 * @property string $city
 * @property string $postal_code
 * @property string $country
 * @property string|null $last_diploma
 * @property string|null $institution
 * @property int|null $graduation_year
 * @property string|null $academic_background
 * @property array<array-key, mixed> $requested_formations
 * @property \App\ApplicationStatus $status
 * @property bool $legal_declaration
 * @property \Carbon\CarbonImmutable|null $declaration_date
 * @property string|null $reviewed_by
 * @property \Carbon\CarbonImmutable|null $reviewed_at
 * @property string|null $review_notes
 * @property string|null $rejection_reason
 * @property string|null $student_id
 * @property \Carbon\CarbonImmutable|null $created_at
 * @property \Carbon\CarbonImmutable|null $updated_at
 * @property \Carbon\CarbonImmutable|null $deleted_at
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\ApplicationDocument> $documents
 * @property-read int|null $documents_count
 * @property-read \App\Models\User|null $reviewer
 * @property-read \App\Models\Student|null $student
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Application newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Application newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Application onlyTrashed()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Application pending()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Application query()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Application underReview()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Application whereAcademicBackground($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Application whereAddress($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Application whereBirthDate($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Application whereBirthPlace($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Application whereCity($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Application whereCountry($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Application whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Application whereDeclarationDate($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Application whereDeletedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Application whereEmail($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Application whereFirstName($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Application whereGraduationYear($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Application whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Application whereInstitution($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Application whereLastDiploma($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Application whereLastName($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Application whereLegalDeclaration($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Application whereNationality($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Application wherePhone($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Application wherePostalCode($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Application whereRejectionReason($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Application whereRequestedFormations($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Application whereReviewNotes($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Application whereReviewedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Application whereReviewedBy($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Application whereStatus($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Application whereStudentId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Application whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Application withTrashed(bool $withTrashed = true)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Application withoutTrashed()
 * @mixin \Eloquent
 */
	#[\AllowDynamicProperties]
	class IdeHelperApplication {}
}

namespace App\Models{
/**
 * @property string $id
 * @property string $application_id
 * @property \App\DocumentType $type
 * @property string $original_name
 * @property string $file_path
 * @property string $mime_type
 * @property int $file_size
 * @property \Carbon\CarbonImmutable|null $created_at
 * @property \Carbon\CarbonImmutable|null $updated_at
 * @property-read \App\Models\Application $application
 * @property-read string $file_size_human
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ApplicationDocument newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ApplicationDocument newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ApplicationDocument query()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ApplicationDocument whereApplicationId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ApplicationDocument whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ApplicationDocument whereFilePath($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ApplicationDocument whereFileSize($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ApplicationDocument whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ApplicationDocument whereMimeType($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ApplicationDocument whereOriginalName($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ApplicationDocument whereType($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ApplicationDocument whereUpdatedAt($value)
 * @mixin \Eloquent
 */
	#[\AllowDynamicProperties]
	class IdeHelperApplicationDocument {}
}

namespace App\Models{
/**
 * @property string $id
 * @property string $student_id
 * @property string|null $class_id
 * @property string $badge_number
 * @property string|null $qr_code_path
 * @property \App\BadgeStatus $statut
 * @property \Carbon\CarbonImmutable $date_emission
 * @property \Carbon\CarbonImmutable|null $date_expiration
 * @property string|null $revoque_par
 * @property \Carbon\CarbonImmutable|null $revoque_le
 * @property string|null $raison_revocation
 * @property array<array-key, mixed>|null $metadata
 * @property \Carbon\CarbonImmutable|null $created_at
 * @property \Carbon\CarbonImmutable|null $updated_at
 * @property \Carbon\CarbonImmutable|null $deleted_at
 * @property-read \App\Models\CourseClass|null $class
 * @property-read \App\Models\User|null $revokedBy
 * @property-read \App\Models\Student $student
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Badge active()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Badge expired()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Badge newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Badge newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Badge onlyTrashed()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Badge query()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Badge whereBadgeNumber($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Badge whereClassId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Badge whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Badge whereDateEmission($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Badge whereDateExpiration($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Badge whereDeletedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Badge whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Badge whereMetadata($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Badge whereQrCodePath($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Badge whereRaisonRevocation($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Badge whereRevoqueLe($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Badge whereRevoquePar($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Badge whereStatut($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Badge whereStudentId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Badge whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Badge withTrashed(bool $withTrashed = true)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Badge withoutTrashed()
 * @mixin \Eloquent
 */
	#[\AllowDynamicProperties]
	class IdeHelperBadge {}
}

namespace App\Models{
/**
 * @property string $id
 * @property string $numero_unique
 * @property string $student_id
 * @property string $class_id
 * @property string $enrollment_id
 * @property string $titre
 * @property string|null $description
 * @property numeric $note_finale
 * @property \App\CertificateMention|null $mention
 * @property string $hash
 * @property string|null $qr_code_path
 * @property string|null $pdf_path
 * @property \App\CertificateStatus $statut
 * @property string $emis_par
 * @property \Carbon\CarbonImmutable $emis_le
 * @property string|null $revoque_par
 * @property \Carbon\CarbonImmutable|null $revoque_le
 * @property string|null $raison_revocation
 * @property array<array-key, mixed>|null $metadata
 * @property \Carbon\CarbonImmutable|null $created_at
 * @property \Carbon\CarbonImmutable|null $updated_at
 * @property \Carbon\CarbonImmutable|null $deleted_at
 * @property-read \App\Models\CourseClass $class
 * @property-read \App\Models\Enrollment $enrollment
 * @property-read \App\Models\User $issuedBy
 * @property-read \App\Models\User|null $revokedBy
 * @property-read \App\Models\Student $student
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Certificate newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Certificate newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Certificate onlyTrashed()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Certificate query()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Certificate whereClassId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Certificate whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Certificate whereDeletedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Certificate whereDescription($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Certificate whereEmisLe($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Certificate whereEmisPar($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Certificate whereEnrollmentId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Certificate whereHash($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Certificate whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Certificate whereMention($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Certificate whereMetadata($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Certificate whereNoteFinale($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Certificate whereNumeroUnique($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Certificate wherePdfPath($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Certificate whereQrCodePath($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Certificate whereRaisonRevocation($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Certificate whereRevoqueLe($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Certificate whereRevoquePar($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Certificate whereStatut($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Certificate whereStudentId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Certificate whereTitre($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Certificate whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Certificate withTrashed(bool $withTrashed = true)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Certificate withoutTrashed()
 * @mixin \Eloquent
 */
	#[\AllowDynamicProperties]
	class IdeHelperCertificate {}
}

namespace App\Models{
/**
 * @property string $id
 * @property string $formation_id
 * @property string $code
 * @property string $name
 * @property \Carbon\CarbonImmutable $start_date
 * @property \Carbon\CarbonImmutable $end_date
 * @property string|null $start_time
 * @property string|null $end_time
 * @property string|null $location
 * @property string|null $location_details
 * @property string|null $instructor_id
 * @property int|null $max_students
 * @property int $enrolled_count
 * @property \App\ClassStatus $status
 * @property array<array-key, mixed>|null $metadata
 * @property \Carbon\CarbonImmutable|null $created_at
 * @property \Carbon\CarbonImmutable|null $updated_at
 * @property \Carbon\CarbonImmutable|null $deleted_at
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\Enrollment> $enrollments
 * @property-read int|null $enrollments_count
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\Evaluation> $evaluations
 * @property-read int|null $evaluations_count
 * @property-read \App\Models\Formation $formation
 * @property-read \App\Models\User|null $instructor
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\StudentEvaluation> $studentEvaluations
 * @property-read int|null $student_evaluations_count
 * @method static \Illuminate\Database\Eloquent\Builder<static>|CourseClass active()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|CourseClass inProgress()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|CourseClass newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|CourseClass newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|CourseClass onlyTrashed()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|CourseClass open()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|CourseClass query()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|CourseClass upcoming()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|CourseClass whereCode($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|CourseClass whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|CourseClass whereDeletedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|CourseClass whereEndDate($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|CourseClass whereEndTime($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|CourseClass whereEnrolledCount($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|CourseClass whereFormationId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|CourseClass whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|CourseClass whereInstructorId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|CourseClass whereLocation($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|CourseClass whereLocationDetails($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|CourseClass whereMaxStudents($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|CourseClass whereMetadata($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|CourseClass whereName($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|CourseClass whereStartDate($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|CourseClass whereStartTime($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|CourseClass whereStatus($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|CourseClass whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|CourseClass withTrashed(bool $withTrashed = true)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|CourseClass withoutTrashed()
 * @mixin \Eloquent
 */
	#[\AllowDynamicProperties]
	class IdeHelperCourseClass {}
}

namespace App\Models{
/**
 * @property string $id
 * @property string $student_id
 * @property string $class_id
 * @property \App\EnrollmentStatus $status
 * @property \Carbon\CarbonImmutable $enrolled_at
 * @property \Carbon\CarbonImmutable|null $activated_at
 * @property \Carbon\CarbonImmutable|null $completed_at
 * @property numeric|null $attendance_rate
 * @property int $sessions_attended
 * @property int|null $sessions_total
 * @property string|null $notes
 * @property \Carbon\CarbonImmutable|null $created_at
 * @property \Carbon\CarbonImmutable|null $updated_at
 * @property \Carbon\CarbonImmutable|null $deleted_at
 * @property-read \App\Models\CourseClass $class
 * @property-read \App\Models\Student $student
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Enrollment newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Enrollment newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Enrollment onlyTrashed()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Enrollment query()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Enrollment whereActivatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Enrollment whereAttendanceRate($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Enrollment whereClassId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Enrollment whereCompletedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Enrollment whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Enrollment whereDeletedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Enrollment whereEnrolledAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Enrollment whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Enrollment whereNotes($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Enrollment whereSessionsAttended($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Enrollment whereSessionsTotal($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Enrollment whereStatus($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Enrollment whereStudentId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Enrollment whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Enrollment withTrashed(bool $withTrashed = true)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Enrollment withoutTrashed()
 * @mixin \Eloquent
 */
	#[\AllowDynamicProperties]
	class IdeHelperEnrollment {}
}

namespace App\Models{
/**
 * @property string $id
 * @property string $class_id
 * @property string $name
 * @property string|null $description
 * @property \App\EvaluationType $type
 * @property numeric $weight
 * @property numeric $max_score
 * @property numeric $passing_score
 * @property \Carbon\CarbonImmutable|null $evaluation_date
 * @property bool $is_mandatory
 * @property \Carbon\CarbonImmutable|null $created_at
 * @property \Carbon\CarbonImmutable|null $updated_at
 * @property \Carbon\CarbonImmutable|null $deleted_at
 * @property-read \App\Models\CourseClass $class
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\StudentEvaluation> $studentEvaluations
 * @property-read int|null $student_evaluations_count
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Evaluation mandatory()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Evaluation newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Evaluation newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Evaluation onlyTrashed()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Evaluation query()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Evaluation whereClassId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Evaluation whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Evaluation whereDeletedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Evaluation whereDescription($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Evaluation whereEvaluationDate($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Evaluation whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Evaluation whereIsMandatory($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Evaluation whereMaxScore($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Evaluation whereName($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Evaluation wherePassingScore($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Evaluation whereType($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Evaluation whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Evaluation whereWeight($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Evaluation withTrashed(bool $withTrashed = true)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Evaluation withoutTrashed()
 * @mixin \Eloquent
 */
	#[\AllowDynamicProperties]
	class IdeHelperEvaluation {}
}

namespace App\Models{
/**
 * @property string $id
 * @property string $formation_type_id
 * @property string $code
 * @property string $name
 * @property string|null $description
 * @property \App\FormationMode $mode
 * @property int|null $duration_hours
 * @property int|null $duration_days
 * @property numeric $price
 * @property string $currency
 * @property int|null $max_students
 * @property array<array-key, mixed>|null $prerequisites
 * @property bool $is_active
 * @property array<array-key, mixed>|null $metadata
 * @property \Carbon\CarbonImmutable|null $created_at
 * @property \Carbon\CarbonImmutable|null $updated_at
 * @property \Carbon\CarbonImmutable|null $deleted_at
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\CourseClass> $classes
 * @property-read int|null $classes_count
 * @property-read \App\Models\FormationType $formationType
 * @property-read \App\Models\ValidationRule|null $validationRule
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Formation active()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Formation newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Formation newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Formation onlyTrashed()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Formation query()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Formation whereCode($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Formation whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Formation whereCurrency($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Formation whereDeletedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Formation whereDescription($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Formation whereDurationDays($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Formation whereDurationHours($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Formation whereFormationTypeId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Formation whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Formation whereIsActive($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Formation whereMaxStudents($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Formation whereMetadata($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Formation whereMode($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Formation whereName($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Formation wherePrerequisites($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Formation wherePrice($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Formation whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Formation withTrashed(bool $withTrashed = true)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Formation withoutTrashed()
 * @mixin \Eloquent
 */
	#[\AllowDynamicProperties]
	class IdeHelperFormation {}
}

namespace App\Models{
/**
 * @property string $id
 * @property string $name
 * @property string $slug
 * @property string|null $description
 * @property bool $requires_certification
 * @property \App\EvaluationMode $evaluation_mode
 * @property bool $is_active
 * @property string|null $created_by
 * @property \Carbon\CarbonImmutable|null $created_at
 * @property \Carbon\CarbonImmutable|null $updated_at
 * @property \Carbon\CarbonImmutable|null $deleted_at
 * @property-read \App\Models\User|null $creator
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\Formation> $formations
 * @property-read int|null $formations_count
 * @method static \Illuminate\Database\Eloquent\Builder<static>|FormationType active()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|FormationType newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|FormationType newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|FormationType onlyTrashed()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|FormationType query()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|FormationType whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|FormationType whereCreatedBy($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|FormationType whereDeletedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|FormationType whereDescription($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|FormationType whereEvaluationMode($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|FormationType whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|FormationType whereIsActive($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|FormationType whereName($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|FormationType whereRequiresCertification($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|FormationType whereSlug($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|FormationType whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|FormationType withTrashed(bool $withTrashed = true)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|FormationType withoutTrashed()
 * @mixin \Eloquent
 */
	#[\AllowDynamicProperties]
	class IdeHelperFormationType {}
}

namespace App\Models{
/**
 * @property string $id
 * @property string $payment_plan_id
 * @property int $numero
 * @property numeric $montant
 * @property numeric $montant_paye
 * @property \Carbon\CarbonImmutable $date_echeance
 * @property \Carbon\CarbonImmutable|null $date_paiement
 * @property bool $paye
 * @property int $rappels_envoyes
 * @property \Carbon\CarbonImmutable|null $dernier_rappel_le
 * @property \Carbon\CarbonImmutable|null $created_at
 * @property \Carbon\CarbonImmutable|null $updated_at
 * @property-read \App\Models\PaymentPlan $paymentPlan
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\Transaction> $transactions
 * @property-read int|null $transactions_count
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Installment newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Installment newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Installment overdue()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Installment query()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Installment unpaid()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Installment whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Installment whereDateEcheance($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Installment whereDatePaiement($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Installment whereDernierRappelLe($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Installment whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Installment whereMontant($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Installment whereMontantPaye($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Installment whereNumero($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Installment wherePaye($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Installment wherePaymentPlanId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Installment whereRappelsEnvoyes($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Installment whereUpdatedAt($value)
 * @mixin \Eloquent
 */
	#[\AllowDynamicProperties]
	class IdeHelperInstallment {}
}

namespace App\Models{
/**
 * @property string $id
 * @property string $student_id
 * @property string $enrollment_id
 * @property numeric $montant_total
 * @property numeric $montant_paye
 * @property numeric $montant_restant
 * @property string $currency
 * @property \App\PaymentPlanMode $mode
 * @property numeric|null $montant_minimum_activation
 * @property bool $inscription_activee
 * @property \App\PaymentPlanStatus $statut
 * @property \Carbon\CarbonImmutable|null $completed_at
 * @property string|null $created_by
 * @property \Carbon\CarbonImmutable|null $created_at
 * @property \Carbon\CarbonImmutable|null $updated_at
 * @property \Carbon\CarbonImmutable|null $deleted_at
 * @property-read \App\Models\User|null $creator
 * @property-read \App\Models\Enrollment $enrollment
 * @property-read \App\Models\Installment|null $next_due_installment
 * @property-read float $progress_percentage
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\Installment> $installments
 * @property-read int|null $installments_count
 * @property-read \App\Models\Student $student
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\Transaction> $transactions
 * @property-read int|null $transactions_count
 * @method static \Illuminate\Database\Eloquent\Builder<static>|PaymentPlan completed()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|PaymentPlan newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|PaymentPlan newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|PaymentPlan onlyTrashed()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|PaymentPlan overdue()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|PaymentPlan pending()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|PaymentPlan query()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|PaymentPlan whereCompletedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|PaymentPlan whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|PaymentPlan whereCreatedBy($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|PaymentPlan whereCurrency($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|PaymentPlan whereDeletedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|PaymentPlan whereEnrollmentId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|PaymentPlan whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|PaymentPlan whereInscriptionActivee($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|PaymentPlan whereMode($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|PaymentPlan whereMontantMinimumActivation($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|PaymentPlan whereMontantPaye($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|PaymentPlan whereMontantRestant($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|PaymentPlan whereMontantTotal($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|PaymentPlan whereStatut($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|PaymentPlan whereStudentId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|PaymentPlan whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|PaymentPlan withTrashed(bool $withTrashed = true)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|PaymentPlan withoutTrashed()
 * @mixin \Eloquent
 */
	#[\AllowDynamicProperties]
	class IdeHelperPaymentPlan {}
}

namespace App\Models{
/**
 * @property string $id
 * @property string $name
 * @property string $guard_name
 * @property \Carbon\CarbonImmutable|null $created_at
 * @property \Carbon\CarbonImmutable|null $updated_at
 * @property-read \Illuminate\Database\Eloquent\Collection<int, Permission> $permissions
 * @property-read int|null $permissions_count
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\Role> $roles
 * @property-read int|null $roles_count
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\User> $users
 * @property-read int|null $users_count
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Permission newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Permission newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Permission permission($permissions, $without = false)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Permission query()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Permission role($roles, $guard = null, $without = false)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Permission whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Permission whereGuardName($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Permission whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Permission whereName($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Permission whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Permission withoutPermission($permissions)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Permission withoutRole($roles, $guard = null)
 * @mixin \Eloquent
 */
	#[\AllowDynamicProperties]
	class IdeHelperPermission {}
}

namespace App\Models{
/**
 * @property string $id
 * @property string $name
 * @property string $guard_name
 * @property \Carbon\CarbonImmutable|null $created_at
 * @property \Carbon\CarbonImmutable|null $updated_at
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\Permission> $permissions
 * @property-read int|null $permissions_count
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\User> $users
 * @property-read int|null $users_count
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Role newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Role newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Role permission($permissions, $without = false)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Role query()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Role whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Role whereGuardName($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Role whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Role whereName($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Role whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Role withoutPermission($permissions)
 * @mixin \Eloquent
 */
	#[\AllowDynamicProperties]
	class IdeHelperRole {}
}

namespace App\Models{
/**
 * @property string $id
 * @property string $user_id
 * @property string $student_number
 * @property string $first_name
 * @property string $last_name
 * @property string $email
 * @property string $phone
 * @property \Carbon\CarbonImmutable $birth_date
 * @property string|null $birth_place
 * @property string $nationality
 * @property string $address
 * @property string $city
 * @property string $postal_code
 * @property string $country
 * @property string|null $last_diploma
 * @property string|null $institution
 * @property int|null $graduation_year
 * @property string|null $photo_path
 * @property \App\StudentStatus $status
 * @property \Carbon\CarbonImmutable|null $created_at
 * @property \Carbon\CarbonImmutable|null $updated_at
 * @property \Carbon\CarbonImmutable|null $deleted_at
 * @property-read \App\Models\Application|null $application
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\Badge> $badges
 * @property-read int|null $badges_count
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\Certificate> $certificates
 * @property-read int|null $certificates_count
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\Enrollment> $enrollments
 * @property-read int|null $enrollments_count
 * @property-read string $full_name
 * @property-read \Spatie\MediaLibrary\MediaCollections\Models\Collections\MediaCollection<int, \Spatie\MediaLibrary\MediaCollections\Models\Media> $media
 * @property-read int|null $media_count
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\PaymentPlan> $paymentPlans
 * @property-read int|null $payment_plans_count
 * @property-read \App\Models\User $user
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Student active()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Student newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Student newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Student onlyTrashed()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Student query()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Student whereAddress($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Student whereBirthDate($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Student whereBirthPlace($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Student whereCity($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Student whereCountry($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Student whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Student whereDeletedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Student whereEmail($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Student whereFirstName($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Student whereGraduationYear($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Student whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Student whereInstitution($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Student whereLastDiploma($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Student whereLastName($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Student whereNationality($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Student wherePhone($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Student wherePhotoPath($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Student wherePostalCode($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Student whereStatus($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Student whereStudentNumber($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Student whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Student whereUserId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Student withTrashed(bool $withTrashed = true)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Student withoutTrashed()
 * @mixin \Eloquent
 */
	#[\AllowDynamicProperties]
	class IdeHelperStudent {}
}

namespace App\Models{
/**
 * @property string $id
 * @property string $student_id
 * @property string $class_id
 * @property string|null $evaluation_id
 * @property \App\EvaluationSource $source
 * @property numeric|null $score
 * @property numeric $note_finale
 * @property \App\ValidationStatus $statut_validation
 * @property bool|null $presence
 * @property string|null $commentaire
 * @property string|null $saisi_par
 * @property \Carbon\CarbonImmutable|null $saisi_le
 * @property string|null $valide_par
 * @property \Carbon\CarbonImmutable|null $valide_le
 * @property array<array-key, mixed>|null $metadata
 * @property \Carbon\CarbonImmutable|null $created_at
 * @property \Carbon\CarbonImmutable|null $updated_at
 * @property \Carbon\CarbonImmutable|null $deleted_at
 * @property-read \App\Models\CourseClass $class
 * @property-read \App\Models\User|null $enteredBy
 * @property-read \App\Models\Evaluation|null $evaluation
 * @property-read \App\Models\Student $student
 * @property-read \App\Models\User|null $validatedBy
 * @method static \Illuminate\Database\Eloquent\Builder<static>|StudentEvaluation newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|StudentEvaluation newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|StudentEvaluation onlyTrashed()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|StudentEvaluation query()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|StudentEvaluation whereClassId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|StudentEvaluation whereCommentaire($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|StudentEvaluation whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|StudentEvaluation whereDeletedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|StudentEvaluation whereEvaluationId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|StudentEvaluation whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|StudentEvaluation whereMetadata($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|StudentEvaluation whereNoteFinale($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|StudentEvaluation wherePresence($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|StudentEvaluation whereSaisiLe($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|StudentEvaluation whereSaisiPar($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|StudentEvaluation whereScore($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|StudentEvaluation whereSource($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|StudentEvaluation whereStatutValidation($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|StudentEvaluation whereStudentId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|StudentEvaluation whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|StudentEvaluation whereValideLe($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|StudentEvaluation whereValidePar($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|StudentEvaluation withTrashed(bool $withTrashed = true)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|StudentEvaluation withoutTrashed()
 * @mixin \Eloquent
 */
	#[\AllowDynamicProperties]
	class IdeHelperStudentEvaluation {}
}

namespace App\Models{
/**
 * @property string $id
 * @property string $payment_plan_id
 * @property string|null $installment_id
 * @property string $reference
 * @property numeric $montant
 * @property string $currency
 * @property \App\TransactionMethod $methode
 * @property \App\TransactionStatus $statut
 * @property string|null $payment_provider
 * @property string|null $provider_transaction_id
 * @property string|null $payment_details
 * @property string|null $receipt_path
 * @property string|null $processed_by
 * @property \Carbon\CarbonImmutable|null $processed_at
 * @property string|null $refunded_by
 * @property \Carbon\CarbonImmutable|null $refunded_at
 * @property string|null $refund_reason
 * @property \Carbon\CarbonImmutable|null $created_at
 * @property \Carbon\CarbonImmutable|null $updated_at
 * @property \Carbon\CarbonImmutable|null $deleted_at
 * @property-read \App\Models\Installment|null $installment
 * @property-read \App\Models\PaymentPlan $paymentPlan
 * @property-read \App\Models\User|null $processedBy
 * @property-read \App\Models\User|null $refundedBy
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction completed()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction onlyTrashed()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction query()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction whereCurrency($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction whereDeletedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction whereInstallmentId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction whereMethode($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction whereMontant($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction wherePaymentDetails($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction wherePaymentPlanId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction wherePaymentProvider($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction whereProcessedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction whereProcessedBy($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction whereProviderTransactionId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction whereReceiptPath($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction whereReference($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction whereRefundReason($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction whereRefundedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction whereRefundedBy($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction whereStatut($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction withTrashed(bool $withTrashed = true)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction withoutTrashed()
 * @mixin \Eloquent
 */
	#[\AllowDynamicProperties]
	class IdeHelperTransaction {}
}

namespace App\Models{
/**
 * @property string $id
 * @property string $name
 * @property string $email
 * @property \Carbon\CarbonImmutable|null $email_verified_at
 * @property string $password
 * @property string $first_name
 * @property string $last_name
 * @property string|null $phone
 * @property bool $is_active
 * @property bool $must_change_password
 * @property string|null $remember_token
 * @property \Carbon\CarbonImmutable|null $created_at
 * @property \Carbon\CarbonImmutable|null $updated_at
 * @property \Carbon\CarbonImmutable|null $deleted_at
 * @property string|null $two_factor_secret
 * @property string|null $two_factor_recovery_codes
 * @property \Carbon\CarbonImmutable|null $two_factor_confirmed_at
 * @property-read string $full_name
 * @property-read \Illuminate\Notifications\DatabaseNotificationCollection<int, \Illuminate\Notifications\DatabaseNotification> $notifications
 * @property-read int|null $notifications_count
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\Permission> $permissions
 * @property-read int|null $permissions_count
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\Role> $roles
 * @property-read int|null $roles_count
 * @property-read \App\Models\Student|null $student
 * @method static \Database\Factories\UserFactory factory($count = null, $state = [])
 * @method static \Illuminate\Database\Eloquent\Builder<static>|User newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|User newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|User onlyTrashed()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|User permission($permissions, $without = false)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|User query()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|User role($roles, $guard = null, $without = false)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|User whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|User whereDeletedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|User whereEmail($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|User whereEmailVerifiedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|User whereFirstName($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|User whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|User whereIsActive($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|User whereLastName($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|User whereMustChangePassword($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|User whereName($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|User wherePassword($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|User wherePhone($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|User whereRememberToken($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|User whereTwoFactorConfirmedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|User whereTwoFactorRecoveryCodes($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|User whereTwoFactorSecret($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|User whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|User withTrashed(bool $withTrashed = true)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|User withoutPermission($permissions)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|User withoutRole($roles, $guard = null)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|User withoutTrashed()
 * @mixin \Eloquent
 */
	#[\AllowDynamicProperties]
	class IdeHelperUser {}
}

namespace App\Models{
/**
 * @property int $id
 * @property string $formation_id
 * @property numeric $note_minimale
 * @property numeric $presence_minimale
 * @property bool $paiement_complet_requis
 * @property numeric|null $paiement_minimum_pourcentage
 * @property bool $examens_obligatoires
 * @property string|null $examens_requis
 * @property bool $validation_manuelle_responsable
 * @property string|null $regles_personnalisees
 * @property \Carbon\CarbonImmutable|null $created_at
 * @property \Carbon\CarbonImmutable|null $updated_at
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ValidationRule newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ValidationRule newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ValidationRule query()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ValidationRule whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ValidationRule whereExamensObligatoires($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ValidationRule whereExamensRequis($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ValidationRule whereFormationId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ValidationRule whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ValidationRule whereNoteMinimale($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ValidationRule wherePaiementCompletRequis($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ValidationRule wherePaiementMinimumPourcentage($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ValidationRule wherePresenceMinimale($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ValidationRule whereReglesPersonnalisees($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ValidationRule whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|ValidationRule whereValidationManuelleResponsable($value)
 * @mixin \Eloquent
 */
	#[\AllowDynamicProperties]
	class IdeHelperValidationRule {}
}

