<?php

namespace App\Http\Controllers\Web;

use Illuminate\Http\Request;
use Illuminate\Routing\Controller;

/**
 * Point d'entrée unique post-login.
 * Redirige vers le bon tableau de bord selon le rôle de l'utilisateur.
 */
class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        // // Vérifier d'abord si changement de mot de passe requis
        // if ($user->must_change_password) {
        //     return redirect()->route('password.change-first');
        // }

        // Rôle étudiant → Portail étudiant
        if ($user->hasRole('student')) {
            return redirect()->route('portal.dashboard');
        }

        // Rôles staff → Panel admin
        $adminRoles = ['super_admin', 'responsable_academique', 'comptabilite', 'formateur', 'it'];
        if ($user->hasAnyRole($adminRoles)) {
            return redirect()->route('admin.dashboard');
        }

        abort(403, 'Aucun rôle assigné à votre compte. Contactez l\'administrateur.');
    }
}