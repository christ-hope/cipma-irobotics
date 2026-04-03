<?php

namespace App\Services\Application;

use App\Models\Application;
use App\ApplicationStatus;
use App\Events\ApplicationApproved;
use App\Events\ApplicationSubmitted;
use App\Models\User;
use App\Services\Academic\StudentService;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class ApplicationService
{
    public function __construct(private StudentService $studentService) {}

    public function create(array $data): Application
    {
        return DB::transaction(function () use ($data) {
            $application = Application::create([
                ...$data,
                'status' => ApplicationStatus::SUBMITTED,
                'declaration_date' => now(),
            ]);

            // ApplicationSubmitted::dispatch($application);

            return $application;
        });
    }

    public function approve(string $id, string $reviewerId): Application
    {
        Log::debug('Application approval process started', [
            'application_id' => $id,
            'reviewer_id' => $reviewerId
        ]);
    
        try {
    
            return DB::transaction(function () use ($id, $reviewerId) {
    
                Log::debug('Fetching application', [
                    'application_id' => $id
                ]);
    
                $application = Application::findOrFail($id);
    
                Log::debug('Application fetched', [
                    'application_id' => $application->id,
                    'status' => $application->status->value ?? $application->status
                ]);
    
                if (!$application->status->isReviewable()) {
    
                    Log::debug('Application is not reviewable', [
                        'application_id' => $application->id,
                        'current_status' => $application->status
                    ]);
    
                    throw new \Exception('Cette candidature ne peut plus être traitée.');
                }
    
                Log::debug('Generating temporary password');
    
                $tempPassword = Str::random(12);
    
                Log::debug('Creating user from application', [
                    'email' => $application->email
                ]);
    
                $user = User::create([
                    'email' => $application->email,
                    'password' => Hash::make($tempPassword),
                    'first_name' => $application->first_name,
                    'last_name' => $application->last_name,
                    'phone' => $application->phone,
                    'is_active' => true,
                    'must_change_password' => true,
                ]);
    
                Log::debug('User created successfully', [
                    'user_id' => $user->id
                ]);
    
                Log::debug('Assigning student role');
    
                $user->assignRole('student');
    
                Log::debug('Creating student profile');
    
                $student = $this->studentService->createFromApplication($application, $user);
    
                Log::debug('Student created', [
                    'student_id' => $student->id,
                    'user_id' => $user->id
                ]);
    
                Log::debug('Updating application status to APPROVED');
    
                $application->update([
                    'status' => ApplicationStatus::APPROVED,
                    'reviewed_by' => $reviewerId,
                    'reviewed_at' => now(),
                    'student_id' => $student->id,
                ]);
    
                Log::debug('Application updated successfully', [
                    'application_id' => $application->id
                ]);
    
                Log::debug('Reloading application relations');
    
                $application = $application->fresh(['student', 'reviewer']);
    
                Log::debug('Application approval process completed', [
                    'application_id' => $application->id,
                    'student_id' => $student->id
                ]);
    
                // ApplicationApproved::dispatch($application, $tempPassword);
    
                return $application;
            });
    
        } catch (\Throwable $e) {
    
            Log::error('Application approval failed', [
                'application_id' => $id,
                'reviewer_id' => $reviewerId,
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
    
            throw $e;
        }}

    public function reject(string $id, string $reviewerId, string $reason): Application
    {
        $application = Application::findOrFail($id);

        if (!$application->status->isReviewable()) {
            throw new \Exception('Cette candidature ne peut plus être traitée.');
        }

        $application->update([
            'status' => ApplicationStatus::REJECTED,
            'reviewed_by' => $reviewerId,
            'reviewed_at' => now(),
            'rejection_reason' => $reason,
        ]);

        return $application->fresh();
    }

    public function requestInfo(string $id, string $reviewerId, string $notes): Application
    {
        $application = Application::findOrFail($id);
        $application->requestInfo($reviewerId, $notes);
        return $application->fresh();
    }

    public function uploadDocuments(string $id, array $files): Application
    {
        $application = Application::findOrFail($id);

        foreach ($files as $type => $file) {
            /** @var UploadedFile $file */
            $path = $file->store("applications/{$id}/documents", 'private');

            $application->documents()->create([
                'type' => $type,
                'original_name' => $file->getClientOriginalName(),
                'file_path' => $path,
                'mime_type' => $file->getMimeType(),
                'file_size' => $file->getSize(),
            ]);
        }

        return $application->fresh(['documents']);
    }

    public function list(array $filters = [])
    {
        return Application::with(['reviewer', 'student', 'documents'])
            ->when(isset($filters['status']), fn($q) => $q->where('status', $filters['status']))
            ->when(isset($filters['search']), function ($q) use ($filters) {
                $q->where(fn($q2) => $q2
                    ->where('first_name', 'like', "%{$filters['search']}%")
                    ->orWhere('last_name', 'like', "%{$filters['search']}%")
                    ->orWhere('email', 'like', "%{$filters['search']}%"));
            })
            ->when(isset($filters['order_by_date']), fn($q) => $q->orderBy('created_at', $filters['order_by_date']))
            ->latest()
            ->paginate($filters['per_page'] ?? 20);
    }

    public function getStats(): array
    {
        return [
            'total' => Application::count(),
            'submitted' => Application::where('status', ApplicationStatus::SUBMITTED)->count(),
            'approved' => Application::where('status', ApplicationStatus::APPROVED)->count(),
            'rejected' => Application::where('status', ApplicationStatus::REJECTED)->count(),
        ];
    }
}
