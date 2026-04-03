<?php

namespace Database\Seeders;

use App\Models\Application;
use App\Models\Formation;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ApplicationSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Récupérer 10 formations au hasard pour les lier aux candidatures
        $formations = Formation::inRandomOrder()->limit(15)->get();

        if ($formations->count() < 5) {
            $this->command->error('Il faut au moins 5 formations seedées avant de lancer ce seeder.');
            $this->command->info('Exécutez d’abord : php artisan db:seed --class=FormationSeeder');
            return;
        }

        $candidates = [
            [
                'first_name'         => 'Koffi',
                'last_name'          => 'Adjoua',
                'email'              => 'koffi.adjoua@exemple.bj',
                'phone'              => '+22967123456',
                'birth_date'         => '1998-05-14',
                'nationality'        => 'Béninoise',
                'country'            => 'Bénin',
                'city'               => 'Cotonou',
                'last_diploma'       => 'Licence en Géomatique',
                'institution'        => 'Université d’Abomey-Calavi',
                'graduation_year'    => 2022,
                'profession'         => 'étudiant',
                'requested_formations' => json_encode($formations->random(2)->pluck('name')->toArray()),
                'available_on'       => 'en ligne (soirée)',
                'status'             => 'submitted',
                'legal_declaration'  => 'Koffi Adjoua',
            ],

            [
                'first_name'         => 'Aïcha',
                'last_name'          => 'Sodjinou',
                'email'              => 'aicha.sodjinou@gmail.com',
                'phone'              => '+22996457812',
                'birth_date'         => '1995-11-03',
                'nationality'        => 'Béninoise',
                'country'            => 'Bénin',
                'city'               => 'Porto-Novo',
                'last_diploma'       => 'BTS Maintenance Aéronautique',
                'institution'        => 'ISMES',
                'graduation_year'    => 2019,
                'profession'         => 'technicien',
                'requested_formations' => json_encode([$formations->random()->name]),
                'available_on'       => 'presentiel (matinée)',
                'status'             => 'approved',
                'legal_declaration'  => 'Aïcha Sodjinou',
            ],

            [
                'first_name'         => 'Yannick',
                'last_name'          => 'Tchibozo',
                'email'              => 'yannick.tchibozo@yahoo.fr',
                'phone'              => '+22997563421',
                'birth_date'         => '2000-02-27',
                'nationality'        => 'Béninoise',
                'country'            => 'Bénin',
                'city'               => 'Parakou',
                'last_diploma'       => 'Baccalauréat C',
                'institution'        => 'Lycée Technique de Natitingou',
                'graduation_year'    => 2019,
                'profession'         => 'étudiant',
                'requested_formations' => json_encode($formations->random(1)->pluck('name')->toArray()),
                'available_on'       => 'en ligne (matinée)',
                'status'             => 'submitted',
                'legal_declaration'  => 'Yannick Tchibozo Ifanyi',
            ],

            [
                'first_name'         => 'Mariam',
                'last_name'          => 'Zinsou',
                'email'              => 'mariam.zinsou@outlook.com',
                'phone'              => '+22968451239',
                'birth_date'         => '1992-08-19',
                'nationality'        => 'Béninoise',
                'country'            => 'Bénin',
                'city'               => 'Djougou',
                'last_diploma'       => 'Master Géographie',
                'institution'        => 'Université de Parakou',
                'graduation_year'    => 2020,
                'profession'         => 'fonctionnaire',
                'requested_formations' => json_encode($formations->random(3)->pluck('name')->toArray()),
                'available_on'       => 'hybrid',
                'status'             => 'under_review',
                'legal_declaration'  => 'Miriam Stephanie Zinsou',
            ],

            [
                'first_name'         => 'Éric',
                'last_name'          => 'Hounkpè',
                'email'              => 'eric.hounkpe@proton.me',
                'phone'              => '+22991234567',
                'birth_date'         => '1989-12-05',
                'nationality'        => 'Béninoise',
                'country'            => 'Bénin',
                'city'               => 'Bohicon',
                'last_diploma'       => 'Ingénieur en Électronique',
                'institution'        => 'EPAC UAC',
                'graduation_year'    => 2015,
                'profession'         => 'entrepreneur',
                'requested_formations' => json_encode([$formations->random()->name]),
                'available_on'       => 'presentiel (soirée)',
                'status'             => 'rejected',
                'legal_declaration'  => 'Eric Honkpè',
            ],

            [
                'first_name'         => 'Fatima',
                'last_name'          => 'Alassane',
                'email'              => 'fatima.alassane@gmail.com',
                'phone'              => '+22966789012',
                'birth_date'         => '1997-04-22',
                'nationality'        => 'Nigérienne',
                'country'            => 'Bénin',
                'city'               => 'Cotonou',
                'last_diploma'       => 'DUT Génie Civil',
                'institution'        => 'IUT Lokossa',
                'graduation_year'    => 2021,
                'profession'         => 'étudiant',
                'requested_formations' => json_encode($formations->random(2)->pluck('name')->toArray()),
                'available_on'       => 'en ligne (soirée)',
                'status'             => 'info_requested',
                'legal_declaration'  => 'Fatima Alassane',
            ],

            [
                'first_name'         => 'Samuel',
                'last_name'          => 'Dossou',
                'email'              => 'samuel.dossou@live.fr',
                'phone'              => '+22998654321',
                'birth_date'         => '1994-07-30',
                'nationality'        => 'Béninoise',
                'country'            => 'Bénin',
                'city'               => 'Abomey',
                'last_diploma'       => 'Licence Informatique',
                'institution'        => 'UAC',
                'graduation_year'    => 2023,
                'profession'         => 'étudiant',
                'requested_formations' => json_encode([$formations->random()->name]),
                'available_on'       => 'en ligne (matinée)',
                'status'             => 'submitted',
                'legal_declaration'  => 'Samuel Dossou',
            ],

            [
                'first_name'         => 'Chantal',
                'last_name'          => 'Lokossou',
                'email'              => 'chantal.lokossou@outlook.com',
                'phone'              => '+22963457890',
                'birth_date'         => '1996-10-11',
                'nationality'        => 'Béninoise',
                'country'            => 'Bénin',
                'city'               => 'Lokossa',
                'last_diploma'       => 'BTS Gestion',
                'institution'        => 'Institut de Gestion Lokossa',
                'graduation_year'    => 2020,
                'profession'         => 'employée',
                'requested_formations' => json_encode($formations->random(2)->pluck('name')->toArray()),
                'available_on'       => 'presentiel (matinée)',
                'status'             => 'approved',
                'legal_declaration'  => 'Chantal Lokossou',
            ],

            [
                'first_name'         => 'Boris',
                'last_name'          => 'Gbégnon',
                'email'              => 'boris.gbegnon@yahoo.com',
                'phone'              => '+22997561234',
                'birth_date'         => '2001-03-08',
                'nationality'        => 'Béninoise',
                'country'            => 'Bénin',
                'city'               => 'Savè',
                'last_diploma'       => 'Baccalauréat D',
                'institution'        => 'Lycée de Savè',
                'graduation_year'    => 2020,
                'profession'         => 'étudiant',
                'requested_formations' => json_encode([$formations->random()->name]),
                'available_on'       => 'en ligne (soirée)',
                'status'             => 'submitted',
                'legal_declaration'  => 'Boris Gbègnon Jr',
            ],

            [
                'first_name'         => 'Victoire',
                'last_name'          => 'Hounkpatin',
                'email'              => 'victoire.hounkpatin@gmail.com',
                'phone'              => '+22965432198',
                'birth_date'         => '1993-09-17',
                'nationality'        => 'Béninoise',
                'country'            => 'Bénin',
                'city'               => 'Ouidah',
                'last_diploma'       => 'Master Environnement',
                'institution'        => 'Université d’Abomey-Calavi',
                'graduation_year'    => 2021,
                'profession'         => 'consultante',
                'requested_formations' => json_encode($formations->random(3)->pluck('name')->toArray()),
                'available_on'       => 'hybrid',
                'status'             => 'under_review',
                'legal_declaration'  => 'Victoire Fifamin Hounkpatin',
            ],
        ];

        $count = 0;

        foreach ($candidates as $data) {
            Application::updateOrCreate(
                ['email' => $data['email']],
                [
                    'id'                   => (string) Str::uuid(),
                    'first_name'           => $data['first_name'],
                    'last_name'            => $data['last_name'],
                    'email'                => $data['email'],
                    'phone'                => $data['phone'],
                    'birth_date'           => $data['birth_date'],
                    'nationality'          => $data['nationality'],
                    'country'              => $data['country'],
                    'city'                 => $data['city'],
                    'last_diploma'         => $data['last_diploma'] ?? null,
                    'institution'          => $data['institution'] ?? null,
                    'graduation_year'      => $data['graduation_year'] ?? null,
                    'profession'           => $data['profession'],
                    'requested_formations' => $data['requested_formations'],
                    'available_on'         => $data['available_on'],
                    'status'               => $data['status'],
                    'legal_declaration'    => $data['legal_declaration'],
                ]
            );
            $count++;
        }

        $this->command->info("{$count} candidatures ont été créées ou mises à jour.");
    }
}