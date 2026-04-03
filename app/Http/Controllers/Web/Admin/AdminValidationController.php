<?php

namespace App\Http\Controllers\Web\Admin;

use App\Http\Controllers\Controller;
use App\Services\Academic\ValidationEngine;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AdminValidationController extends Controller
{
    public function __construct(private ValidationEngine $engine) {}

    public function check(string $enrollmentId)
    {
        $result = $this->engine->check($enrollmentId);
        return Inertia::render('admin/validation/check', compact('result', 'enrollmentId'));
    }

    public function validateCourse(Request $request, string $enrollmentId)
    {
        $this->engine->manualValidate($enrollmentId, $request->user()->id);
        return back()->with('success', 'Formation validée manuellement.');
    }
}