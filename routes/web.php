<?php

use App\Http\Controllers\Web\Admin\AdminApplicationController;
use App\Http\Controllers\Web\Admin\AdminCertificateController;
use App\Http\Controllers\Web\Admin\AdminCourseClassController;
use App\Http\Controllers\Web\Admin\AdminDashboardController;
use App\Http\Controllers\Web\Admin\AdminEnrollmentController;
use App\Http\Controllers\Web\Admin\AdminEvaluationController;
use App\Http\Controllers\Web\Admin\AdminFormationController;
use App\Http\Controllers\Web\Admin\AdminFormationTypeController;
use App\Http\Controllers\Web\Admin\AdminPaymentController;
use App\Http\Controllers\Web\Admin\AdminRoleController;
use App\Http\Controllers\Web\Admin\AdminStudentController;
use App\Http\Controllers\Web\Admin\AdminUserController;
use App\Http\Controllers\Web\Admin\AdminValidationController;
use App\Http\Controllers\Web\Auth\PasswordChangeController;
use App\Http\Controllers\Web\DashboardController;
use App\Http\Controllers\Web\Portal\PortalCertificateController;
use App\Http\Controllers\Web\Portal\PortalDashboardController;
use App\Http\Controllers\Web\Portal\PortalEvaluationController;
use App\Http\Controllers\Web\Portal\PortalFormationController;
use App\Http\Controllers\Web\Portal\PortalPaymentController;
use App\Http\Controllers\Web\Portal\PortalProfileController;
use App\Http\Controllers\Web\Public\ApplicationController;
use App\Http\Controllers\Web\Public\WelcomeController;
use App\Http\Controllers\Web\Public\VerificationController;

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', [WelcomeController::class, 'index'])->name('welcome');

require __DIR__.'/settings.php';

// Application (candidature)
Route::prefix('apply')->name('application.')->group(function () {
    Route::get('/', [ApplicationController::class, 'create'])->name('create');
    Route::post('/', [ApplicationController::class, 'store'])->name('store');
    Route::get('/success', [ApplicationController::class, 'success'])->name('success');
});

// Verification de cerificat
Route::get('/verify/certificate/{uuid}', [VerificationController::class, 'certificate'])
    ->name('verify.certificate');


Route::middleware('auth')->group(function () {

    // ─────────────────────────────────────────────────────────────────────────────────
    // PASSWORD CHANGE (First Login) — Accessible BEFORE password.changed middleware
    // ─────────────────────────────────────────────────────────────────────────────────
    Route::prefix('password')->name('password.')->group(function () {
        Route::get('/change-first', [PasswordChangeController::class, 'show'])
            ->name('change-first');
        Route::post('/change-first', [PasswordChangeController::class, 'update'])
            ->name('change-first.update');
    });

    // ─────────────────────────────────────────────────────────────────────────────────
    // DASHBOARD REDIRECT — Routes to correct dashboard based on role
    // ─────────────────────────────────────────────────────────────────────────────────
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    // ═════════════════════════════════════════════════════════════════════════════════
    //  PROTECTED ROUTES (password.changed middleware) → AuthenticatedLayout base
    // ═════════════════════════════════════════════════════════════════════════════════
    // Route::middleware('password.changed')->group(function () {
    // Route::middleware('password.changed')->group(function () {

        // ─────────────────────────────────────────────────────────────────────────────
        //  STUDENT PORTAL (role:student) → PortalLayout
        //  All pages under resources/js/pages/Portal/*
        // ─────────────────────────────────────────────────────────────────────────────
        Route::middleware('role:student')
            ->prefix('portal')
            ->name('portal.')
            ->group(function () {

                Route::get('/dashboard', [PortalDashboardController::class, 'index'])
                    ->name('dashboard');

                // Profile
                Route::prefix('profile')->name('profile.')->group(function () {
                    Route::get('/', [PortalProfileController::class, 'show'])->name('show');
                    Route::put('/', [PortalProfileController::class, 'update'])->name('update');
                });

                // Formations
                Route::prefix('formations')->name('formations.')->group(function () {
                    Route::get('/', [PortalFormationController::class, 'index'])->name('index');
                    Route::get('/{classId}', [PortalFormationController::class, 'show'])->name('show');
                    Route::post('/{classId}/enroll', [PortalFormationController::class, 'enroll'])->name('enroll');
                });

                // Payments
                Route::prefix('payments')->name('payments.')->group(function () {
                    Route::get('/', [PortalPaymentController::class, 'index'])->name('index');
                    Route::get('/{planId}', [PortalPaymentController::class, 'show'])->name('show');
                });

                // Evaluations
                Route::get('/evaluations', [PortalEvaluationController::class, 'index'])
                    ->name('evaluations.index');
                // Certificates
                Route::prefix('certificates')->name('certificates.')->group(function () {
                    Route::get('/', [PortalCertificateController::class, 'index'])->name('index');
                    Route::post('/{enrollmentId}/request', [PortalCertificateController::class, 'request'])->name('request');
                    Route::get('/{uuid}/download', [PortalCertificateController::class, 'download'])->name('download');
                });
            });

        // ─────────────────────────────────────────────────────────────────────────────
        //  ADMIN PANEL (role:staff) → AdminLayout
        //  All pages under resources/js/pages/Admin/*
        // ─────────────────────────────────────────────────────────────────────────────
        Route::middleware('role:super_admin|responsable_academique|comptabilite|formateur|it')
            ->prefix('admin')
            ->name('admin.')
            ->group(function () {

                Route::get('/dashboard', [AdminDashboardController::class, 'index'])
                    ->name('dashboard');

                // ──────────────────────────────────────────────────────────────────────
                // APPLICATIONS
                // ──────────────────────────────────────────────────────────────────────
                Route::middleware('permission:applications.view')
                    ->prefix('applications')
                    ->name('applications.')
                    ->group(function () {
                    Route::get('/', [AdminApplicationController::class, 'index'])->name('index');
                    Route::get('/{uuid}', [AdminApplicationController::class, 'show'])->name('show');
                    Route::post('/{uuid}/approve', [AdminApplicationController::class, 'approve'])
                        ->middleware('permission:applications.approve')->name('approve');
                    Route::post('/{uuid}/reject', [AdminApplicationController::class, 'reject'])
                        ->middleware('permission:applications.reject')->name('reject');
                    Route::post('/{uuid}/request-info', [AdminApplicationController::class, 'requestInfo'])
                        ->middleware('permission:applications.approve')->name('request-info');
                });

                // ──────────────────────────────────────────────────────────────────────
                // STUDENTS
                // ──────────────────────────────────────────────────────────────────────
                Route::middleware('permission:students.view')
                    ->prefix('students')
                    ->name('students.')
                    ->group(function () {
                    Route::get('/', [AdminStudentController::class, 'index'])->name('index');
                    Route::get('/{uuid}', [AdminStudentController::class, 'show'])->name('show');
                    Route::get('/{uuid}/dashboard', [AdminStudentController::class, 'dashboard'])->name('dashboard');
                    Route::put('/{uuid}', [AdminStudentController::class, 'update'])
                        ->middleware('permission:students.manage')->name('update');
                });

                // ──────────────────────────────────────────────────────────────────────
                // FORMATIONS
                // ──────────────────────────────────────────────────────────────────────
                Route::middleware('permission:formations.view')
                    ->prefix('formations')
                    ->name('formations.')
                    ->group(function () {
                    Route::get('/', [AdminFormationController::class, 'index'])->name('index');
                    Route::get('/create', [AdminFormationController::class, 'create'])
                        ->middleware('permission:formations.manage')->name('create');
                    Route::post('/', [AdminFormationController::class, 'store'])
                        ->middleware('permission:formations.manage')->name('store');
                    Route::get('/{uuid}', [AdminFormationController::class, 'show'])->name('show');
                    Route::get('/{uuid}/edit', [AdminFormationController::class, 'edit'])
                        ->middleware('permission:formations.manage')->name('edit');
                    Route::put('/{uuid}', [AdminFormationController::class, 'update'])
                        ->middleware('permission:formations.manage')->name('update');
                    Route::delete('/{uuid}', [AdminFormationController::class, 'destroy'])
                        ->middleware('permission:formations.manage')->name('destroy');
                });

                // ──────────────────────────────────────────────────────────────────────
                // CLASSES
                // ──────────────────────────────────────────────────────────────────────
                Route::middleware('permission:formations.view')
                    ->prefix('classes')
                    ->name('classes.')
                    ->group(function () {
                    Route::get('/', [AdminCourseClassController::class, 'index'])->name('index');
                    Route::get('/create', [AdminCourseClassController::class, 'create'])
                        ->middleware('permission:formations.manage')->name('create');
                    Route::post('/', [AdminCourseClassController::class, 'store'])
                        ->middleware('permission:formations.manage')->name('store');
                    Route::get('/{uuid}', [AdminCourseClassController::class, 'show'])->name('show');
                    Route::get('/{uuid}/edit', [AdminCourseClassController::class, 'edit'])
                        ->middleware('permission:formations.manage')->name('edit');
                    Route::put('/{uuid}', [AdminCourseClassController::class, 'update'])
                        ->middleware('permission:formations.manage')->name('update');
                    Route::delete('/{uuid}', [AdminCourseClassController::class, 'destroy'])
                        ->middleware('permission:formations.manage')->name('destroy');
                });

                // ──────────────────────────────────────────────────────────────────────
                // ENROLLMENTS
                // ──────────────────────────────────────────────────────────────────────
                Route::prefix('enrollments')->name('enrollments.')->group(function () {
                    Route::get('/', [AdminEnrollmentController::class, 'index'])->name('index');
                    Route::post('/', [AdminEnrollmentController::class, 'store'])
                        ->middleware('permission:enrollments.create')->name('store');
                    Route::patch('/{uuid}/attendance', [AdminEnrollmentController::class, 'updateAttendance'])
                        ->middleware('permission:attendance.update')->name('attendance');
                    Route::post('/{uuid}/withdraw', [AdminEnrollmentController::class, 'withdraw'])
                        ->middleware('permission:enrollments.manage')->name('withdraw');
                });

                // ──────────────────────────────────────────────────────────────────────
                // EVALUATIONS
                // ──────────────────────────────────────────────────────────────────────
                Route::middleware('permission:evaluations.create')
                    ->prefix('evaluations')
                    ->name('evaluations.')
                    ->group(function () {
                    Route::get('/', [AdminEvaluationController::class, 'index'])->name('index');
                    Route::post('/', [AdminEvaluationController::class, 'store'])->name('store');
                    Route::post('/{uuid}/validate', [AdminEvaluationController::class, 'validateEval'])
                        ->middleware('permission:evaluations.validate')->name('validate');
                    Route::post('/{uuid}/invalidate', [AdminEvaluationController::class, 'invalidate'])
                        ->middleware('permission:evaluations.validate')->name('invalidate');
                });

                // ──────────────────────────────────────────────────────────────────────
                // VALIDATION
                // ──────────────────────────────────────────────────────────────────────
                Route::prefix('validation')->name('validation.')->group(function () {
                    Route::get('/{enrollmentId}', [AdminValidationController::class, 'check'])->name('check');
                    Route::post('/{enrollmentId}/validate', [AdminValidationController::class, 'validateCourse'])
                        ->middleware('permission:validations.manage')->name('validate');
                });

                // ──────────────────────────────────────────────────────────────────────
                // PAYMENTS
                // ──────────────────────────────────────────────────────────────────────
                Route::middleware('permission:payments.view')
                    ->prefix('payments')
                    ->name('payments.')
                    ->group(function () {
                    Route::get('/', [AdminPaymentController::class, 'index'])->name('index');
                    Route::get('/{uuid}', [AdminPaymentController::class, 'show'])->name('show');
                    Route::post('/pay', [AdminPaymentController::class, 'pay'])
                        ->middleware('permission:payments.validate')->name('pay');
                });

                // ──────────────────────────────────────────────────────────────────────
                // CERTIFICATES
                // ──────────────────────────────────────────────────────────────────────
                Route::prefix('certificates')->name('certificates.')->group(function () {
                    Route::get('/', [AdminCertificateController::class, 'index'])
                        ->middleware('permission:certificates.view')->name('index');
                    Route::post('/{enrollmentId}/issue', [AdminCertificateController::class, 'issue'])
                        ->middleware('permission:certificates.issue')->name('issue');
                    Route::post('/{uuid}/revoke', [AdminCertificateController::class, 'revoke'])
                        ->middleware('permission:certificates.revoke')->name('revoke');
                    Route::get('/{uuid}/download', [AdminCertificateController::class, 'download'])
                        ->middleware('permission:certificates.view')->name('download');
                });

                // ──────────────────────────────────────────────────────────────────────
                // SETTINGS: USERS (role:super_admin|it)
                // ──────────────────────────────────────────────────────────────────────
                Route::middleware('role:super_admin|it')
                    ->prefix('users')
                    ->name('users.')
                    ->group(function () {
                    Route::get('/', [AdminUserController::class, 'index'])->name('index');
                    Route::get('/create', [AdminUserController::class, 'create'])->name('create');
                    Route::post('/', [AdminUserController::class, 'store'])->name('store');
                    Route::get('/{uuid}', [AdminUserController::class, 'show'])->name('show');
                    Route::get('/{uuid}/edit', [AdminUserController::class, 'edit'])->name('edit');
                    Route::put('/{uuid}', [AdminUserController::class, 'update'])->name('update');
                    Route::put('/{uuid}/roles', [AdminUserController::class, 'assignRoles'])->name('roles');
                    Route::post('/{uuid}/reset-password', [AdminUserController::class, 'resetPassword'])
                        ->name('reset-password');
                    Route::delete('/{uuid}', [AdminUserController::class, 'destroy'])->name('destroy');
                });

                // ──────────────────────────────────────────────────────────────────────
                // SETTINGS: ROLES & PERMISSIONS (role:super_admin only)
                // ──────────────────────────────────────────────────────────────────────
                Route::middleware('role:super_admin')
                    ->prefix('roles')
                    ->name('roles.')
                    ->group(function () {
                    Route::get('/', [AdminRoleController::class, 'index'])->name('index');
                    Route::post('/', [AdminRoleController::class, 'store'])->name('store');
                    Route::patch('/{id}', [AdminRoleController::class, 'update'])->name('update');
                    Route::put('/{id}/permissions', [AdminRoleController::class, 'syncPermissions'])->name('permissions');
                    Route::delete('/{id}', [AdminRoleController::class, 'destroy'])->name('destroy');
                    Route::post('/permissions', [AdminRoleController::class, 'storePermission'])->name('permissions.store');
                    Route::delete('/permissions/{id}', [AdminRoleController::class, 'destroyPermission'])->name('permissions.destroy');
                });

                // ──────────────────────────────────────────────────────────────────────
                // SETTINGS: FORMATION TYPES (role:super_admin|it)
                // ──────────────────────────────────────────────────────────────────────
                Route::middleware('role:super_admin|it')
                    ->prefix('formation-types')
                    ->name('formation-types.')
                    ->group(function () {
                    Route::get('/', [AdminFormationTypeController::class, 'index'])->name('index');
                    Route::post('/', [AdminFormationTypeController::class, 'store'])->name('store');
                    Route::patch('/{uuid}', [AdminFormationTypeController::class, 'update'])->name('update');
                    Route::delete('/{uuid}', [AdminFormationTypeController::class, 'destroy'])->name('destroy');
                });

            // });
    });
});


// ═════════════════════════════════════════════════════════════════════════════════════
//  ROUTE → INERTIA PAGE MAPPING SUMMARY
// ═════════════════════════════════════════════════════════════════════════════════════
/*
┌────────────────────────────────────────────┬──────────────────────────────────────────────┐
│ ROUTE NAME                                 │ INERTIA PAGE COMPONENT                       │
├────────────────────────────────────────────┼──────────────────────────────────────────────┤
│ home                                       │ pages/Welcome.tsx                            │
│ application.create                         │ pages/Application/Create.tsx                 │
│ application.success                        │ pages/Application/Success.tsx                │
│ verify.certificate                         │ pages/Verify/Certificate.tsx                 │
├────────────────────────────────────────────┼──────────────────────────────────────────────┤
│ login (Fortify)                            │ pages/Auth/Login.tsx                         │
│ password.request (Fortify)                 │ pages/Auth/ForgotPassword.tsx                │
│ password.reset (Fortify)                   │ pages/Auth/ResetPassword.tsx                 │
│ password.change-first                      │ pages/Auth/Password/ChangeFirst.tsx          │
├────────────────────────────────────────────┼──────────────────────────────────────────────┤
│ dashboard                                  │ pages/Dashboard.tsx                          │
├────────────────────────────────────────────┼──────────────────────────────────────────────┤
│ portal.dashboard                           │ pages/Portal/Dashboard.tsx                   │
│ portal.profile.show                        │ pages/Portal/Profile/Show.tsx                │
│ portal.formations.index                    │ pages/Portal/Formations/Index.tsx            │
│ portal.formations.show                     │ pages/Portal/Formations/Show.tsx             │
│ portal.payments.index                      │ pages/Portal/Payments/Index.tsx              │
│ portal.payments.show                       │ pages/Portal/Payments/Show.tsx               │
│ portal.evaluations.index                   │ pages/Portal/Evaluations/Index.tsx           │
│ portal.certificates.index                  │ pages/Portal/Certificates/Index.tsx          │
├────────────────────────────────────────────┼──────────────────────────────────────────────┤
│ admin.dashboard                            │ pages/Admin/Dashboard.tsx                    │
│ admin.applications.index                   │ pages/Admin/Applications/Index.tsx           │
│ admin.applications.show                    │ pages/Admin/Applications/Show.tsx            │
│ admin.students.index                       │ pages/Admin/Students/Index.tsx               │
│ admin.students.show                        │ pages/Admin/Students/Show.tsx                │
│ admin.students.dashboard                   │ pages/Admin/Students/Dashboard.tsx           │
│ admin.formations.index                     │ pages/Admin/Formations/Index.tsx             │
│ admin.formations.create                    │ pages/Admin/Formations/Create.tsx            │
│ admin.formations.show                      │ pages/Admin/Formations/Show.tsx              │
│ admin.formations.edit                      │ pages/Admin/Formations/Edit.tsx              │
│ admin.classes.index                        │ pages/Admin/Classes/Index.tsx                │
│ admin.classes.create                       │ pages/Admin/Classes/Create.tsx               │
│ admin.classes.show                         │ pages/Admin/Classes/Show.tsx                 │
│ admin.classes.edit                         │ pages/Admin/Classes/Edit.tsx                 │
│ admin.enrollments.index                    │ pages/Admin/Enrollments/Index.tsx            │
│ admin.evaluations.index                    │ pages/Admin/Evaluations/Index.tsx            │
│ admin.validation.check                     │ pages/Admin/Validation/Check.tsx             │
│ admin.payments.index                       │ pages/Admin/Payments/Index.tsx               │
│ admin.payments.show                        │ pages/Admin/Payments/Show.tsx                │
│ admin.certificates.index                   │ pages/Admin/Certificates/Index.tsx           │
│ admin.users.index                          │ pages/Admin/Users/Index.tsx                  │
│ admin.users.create                         │ pages/Admin/Users/Create.tsx                 │
│ admin.users.show                           │ pages/Admin/Users/Show.tsx                   │
│ admin.users.edit                           │ pages/Admin/Users/Edit.tsx                   │
│ admin.roles.index                          │ pages/Admin/Roles/Index.tsx                  │
└────────────────────────────────────────────┴──────────────────────────────────────────────┘
*/

