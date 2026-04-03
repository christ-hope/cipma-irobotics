<?php 

namespace App\Http\Controllers\Web\Public;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class WelcomeController extends Controller
{
    public function index(): \Inertia\Response
    {
        return Inertia::render('welcome');
    }
}