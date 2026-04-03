<?php
namespace App\Services;

use App\Models\User;

class SidebarService
{
    public function build(User $user): array
    {
        if ($user->hasRole('student')) {
            return [
                $this->item('portal.dashboard',        'Tableau de bord',  'LayoutDashboard', route('portal.dashboard'),        [['title' => 'Tableau de bord']]),
                $this->item('portal.formations',       'Mes formations',   'BookOpen',        route('portal.formations.index'), [['title' => 'Mes formations']]),
                $this->item('portal.evaluations',      'Mes résultats',    'ClipboardList',   route('portal.evaluations.index'),[['title' => 'Mes résultats']]),
                $this->item('portal.payments',         'Mes paiements',    'CreditCard',      route('portal.payments.index'),   [['title' => 'Mes paiements']]),
                $this->item('portal.certificates',     'Mes certificats',  'Award',           route('portal.certificates.index'),[['title' => 'Mes certificats']]),
                $this->item('portal.profile',          'Mon profil',       'User',            route('portal.profile.show'),     [['title' => 'Mon profil']]),
            ];
        }

        $items = [];

        $items[] = $this->item(
            'admin.dashboard', 'Tableau de bord', 'LayoutDashboard', route('admin.dashboard'),
            [['title' => 'Tableau de bord']]
        );

        if ($user->canAny(['applications.view', 'applications.approve'])) {
            $items[] = $this->item(
                'admin.applications', 'Candidatures', 'FileText', route('admin.applications.index'),
                [['title' => 'Candidatures']]
            );
        }

        if ($user->can('students.view')) {
            $items[] = $this->item(
                'admin.students', 'Étudiants', 'Users', route('admin.students.index'),
                [['title' => 'Étudiants']]
            );
        }

        $academicChildren = [];
        if ($user->can('formations.view')) {
            $academicChildren[] = $this->item(
                'admin.formations', 'Formations', 'BookOpen', route('admin.formations.index'),
                [['title' => 'Académique'], ['title' => 'Formations']]
            );
            $academicChildren[] = $this->item(
                'admin.classes', 'Classes', 'Calendar', route('admin.classes.index'),
                [['title' => 'Académique'], ['title' => 'Classes']]
            );
        }
        if ($user->can('evaluations.create')) {
            $academicChildren[] = $this->item(
                'admin.evaluations', 'Évaluations', 'ClipboardList', route('admin.evaluations.index'),
                [['title' => 'Académique'], ['title' => 'Évaluations']]
            );
        }
        if (!empty($academicChildren)) {
            $items[] = $this->group('academic', 'Académique', 'GraduationCap', $academicChildren);
        }

        if ($user->canAny(['payments.view', 'payments.validate'])) {
            $items[] = $this->item(
                'admin.payments', 'Paiements', 'CreditCard', route('admin.payments.index'),
                [['title' => 'Paiements']]
            );
        }

        if ($user->canAny(['certificates.issue', 'certificates.view'])) {
            $items[] = $this->item(
                'admin.certificates', 'Certificats', 'Award', route('admin.certificates.index'),
                [['title' => 'Certificats']]
            );
        }

        if ($user->hasAnyRole(['super_admin', 'it'])) {
            $settingsChildren = [
                $this->item(
                    'admin.users', 'Utilisateurs', 'UserCog', route('admin.users.index'),
                    [['title' => 'Paramètres'], ['title' => 'Utilisateurs']]
                ),
            ];
            if ($user->hasRole('super_admin')) {
                $settingsChildren[] = $this->item(
                    'admin.roles', 'Rôles & permissions', 'Shield', route('admin.roles.index'),
                    [['title' => 'Paramètres'], ['title' => 'Rôles & permissions']]
                );
                $settingsChildren[] = $this->item(
                    'admin.formation-types', 'Types de formations', 'Tag', route('admin.formation-types.index'),
                    [['title' => 'Paramètres'], ['title' => 'Types de formations']]
                );
            }
            $items[] = $this->group('settings', 'Paramètres', 'Settings', $settingsChildren);
        }

        return $items;
    }

    /**
     * Retrouve les breadcrumbs correspondant à la route courante.
     * Gère les routes "enfant" non listées dans le sidebar (show, edit, create…)
     */
    public function resolveBreadcrumbs(array $items, string $currentRoute): array
    {
        // Map clé → breadcrumbs de tous les items (flatten récursif)
        $map = $this->flattenBreadcrumbs($items);

        // Correspondance exacte
        if (isset($map[$currentRoute])) {
            return $map[$currentRoute];
        }

        // Correspondance par préfixe : admin.applications.show → admin.applications
        $prefix = implode('.', array_slice(explode('.', $currentRoute), 0, -1));
        if (isset($map[$prefix])) {
            $crumbs   = $map[$prefix];
            $last     = end($crumbs);
            $suffixes = [
                'show'   => 'Détail',
                'edit'   => 'Modifier',
                'create' => 'Créer',
            ];
            $suffix   = last(explode('.', $currentRoute));
            $crumbs[] = ['title' => $suffixes[$suffix] ?? ucfirst($suffix)];
            return $crumbs;
        }

        return [];
    }

    private function flattenBreadcrumbs(array $items): array
    {
        $map = [];
        foreach ($items as $item) {
            if (!empty($item['children'])) {
                $map += $this->flattenBreadcrumbs($item['children']);
            } elseif (isset($item['breadcrumbs'])) {
                $map[$item['key']] = $item['breadcrumbs'];
            }
        }
        return $map;
    }

    private function item(string $key, string $label, string $icon, string $url, array $breadcrumbs = []): array
    {
        return compact('key', 'label', 'icon', 'url', 'breadcrumbs');
    }

    private function group(string $key, string $label, string $icon, array $children): array
    {
        return compact('key', 'label', 'icon', 'children');
    }
}