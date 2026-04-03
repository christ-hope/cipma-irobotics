<?php

namespace Database\Seeders;

use App\Models\Formation;
use App\Models\FormationType;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class FormationSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Récupération des types de formation (doivent exister avant)
        $moodleType = FormationType::where('slug', 'moodle')->first();
        $cipmaType  = FormationType::where('slug', 'internal')->first();

        if (!$moodleType || !$cipmaType) {
            $this->command->error('Les types de formation "moodle" et "cipma" doivent exister avant d’exécuter ce seeder.');
            $this->command->info('Exécutez d’abord : php artisan db:seed --class=FormationTypeSeeder');
            return;
        }

        $formations = [
            // Formations Moodle
            [
                'name'              => 'Certificat Télépilotage VLOS',
                'code'              => 'FRM-VLOS-2025-001',
                'formation_type_id' => $moodleType->id,
                'mode'              => 'online',
                'duration_hours'    => 35,
                'duration_days'     => 5,
                'price'             => 250000.00,
                'max_students'      => 40,
                'description'       => 'Formation certifiante pour l’exploitation de drones à vue directe (VLOS). Théorie + pratique simulée et réelle.',
                'prerequisites'     => json_encode([
                    'Âge minimum 16 ans',
                    'Certificat médical d’aptitude',
                    'Niveau minimum BAC',
                ]),
                'is_active'         => true,
            ],

            [
                'name'              => 'Licence Aéronautique Télépilotage RPA – BVLOS',
                'code'              => 'FRM-BVLOS-2025-001',
                'formation_type_id' => $moodleType->id,
                'mode'              => 'hybrid',
                'duration_hours'    => 120,
                'duration_days'     => 18,
                'price'             => 950000.00,
                'max_students'      => 15,
                'description'       => 'Formation complète pour l’obtention de la licence professionnelle BVLOS (vol hors vue). Inclut modules théoriques, simulation et vols réels supervisés.',
                'prerequisites'     => json_encode([
                    'Certificat VLOS ou équivalent',
                    'Minimum 50 heures de vol enregistré',
                    'Aptitude médicale classe 2 ou supérieure',
                ]),
                'is_active'         => true,
            ],

            // Formations internes CIPMA (toutes les autres)
            [
                'name'              => 'Licence Aéronautique Maintenance & Conception de Drones',
                'code'              => 'FRM-MAINT-CONCEPT-2025-001',
                'formation_type_id' => $cipmaType->id,
                'mode'              => 'presentiel',
                'duration_hours'    => 210,
                'duration_days'     => 30,
                'price'             => 1450000.00,
                'max_students'      => 12,
                'description'       => 'Formation longue et approfondie sur la maintenance, le diagnostic, la réparation et la conception de drones professionnels.',
                'is_active'         => true,
            ],

            [
                'name'              => 'Photogrammétrie par Drone',
                'code'              => 'FRM-PHOTOGRAM-2025-001',
                'formation_type_id' => $cipmaType->id,
                'mode'              => 'hybrid',
                'duration_hours'    => 70,
                'duration_days'     => 10,
                'price'             => 520000.00,
                'max_students'      => 20,
                'description'       => 'Maîtrise des techniques de photogrammétrie aérienne, traitement des images, création de modèles 3D et orthophotos.',
                'is_active'         => true,
            ],

            [
                'name'              => 'Inspection par Drone en Zone ATEX',
                'code'              => 'FRM-ATEX-2025-001',
                'formation_type_id' => $cipmaType->id,
                'mode'              => 'presentiel',
                'duration_hours'    => 85,
                'duration_days'     => 12,
                'price'             => 780000.00,
                'max_students'      => 10,
                'description'       => 'Formation spécialisée pour l’inspection en atmosphère explosive (ATEX) avec drones certifiés.',
                'is_active'         => true,
            ],

            [
                'name'              => 'Technicien SIG (Systèmes d\'Information Géographique)',
                'code'              => 'FRM-SIG-2025-001',
                'formation_type_id' => $cipmaType->id,
                'mode'              => 'online',
                'duration_hours'    => 100,
                'duration_days'     => 14,
                'price'             => 620000.00,
                'max_students'      => 25,
                'description'       => 'Formation complète sur les SIG : QGIS, ArcGIS, collecte de données géospatiales, analyse et cartographie.',
                'is_active'         => true,
            ],

            [
                'name'              => 'Thermographie en Zone Industrielle',
                'code'              => 'FRM-THERMO-2025-001',
                'formation_type_id' => $cipmaType->id,
                'mode'              => 'hybrid',
                'duration_hours'    => 60,
                'price'             => 480000.00,
                'max_students'      => 18,
                'description'       => 'Utilisation de caméras thermiques embarquées sur drone pour diagnostic industriel et maintenance prédictive.',
                'is_active'         => true,
            ],

            [
                'name'              => 'Certification avancée en Bathymétrie',
                'code'              => 'FRM-BATHY-AV-2025-001',
                'formation_type_id' => $cipmaType->id,
                'mode'              => 'presentiel',
                'duration_hours'    => 140,
                'duration_days'     => 20,
                'price'             => 980000.00,
                'max_students'      => 8,
                'description'       => 'Techniques avancées de bathymétrie par drone marin et sonar embarqué.',
                'is_active'         => true,
            ],

            [
                'name'              => 'Géo radar HT & BT',
                'code'              => 'FRM-GEORADAR-HTBT-2025-001',
                'formation_type_id' => $cipmaType->id,
                'mode'              => 'presentiel',
                'duration_hours'    => 90,
                'price'             => 720000.00,
                'max_students'      => 12,
                'description'       => 'Inspection non destructive par géoradar haute et basse tension.',
                'is_active'         => true,
            ],

            [
                'name'              => 'Lasergrammétrie',
                'code'              => 'FRM-LASERGRAM-2025-001',
                'formation_type_id' => $cipmaType->id,
                'mode'              => 'hybrid',
                'duration_hours'    => 80,
                'price'             => 680000.00,
                'max_students'      => 15,
                'description'       => 'Acquisition et traitement de nuages de points par LiDAR embarqué sur drone.',
                'is_active'         => true,
            ],

            [
                'name'              => 'Télédétection par Drone',
                'code'              => 'FRM-TELEDTEC-2025-001',
                'formation_type_id' => $cipmaType->id,
                'mode'              => 'online',
                'duration_hours'    => 65,
                'price'             => 420000.00,
                'max_students'      => 30,
                'description'       => 'Principes et applications de la télédétection multispectrale et hyperspectrale par drone.',
                'is_active'         => true,
            ],

            [
                'name'              => 'Cathographie et Bathymétrie pour la gestion des ressources hydriques',
                'code'              => 'FRM-CARTO-BATHY-2025-001',
                'formation_type_id' => $cipmaType->id,
                'mode'              => 'hybrid',
                'duration_hours'    => 110,
                'price'             => 850000.00,
                'max_students'      => 10,
                'description'       => 'Cartographie et bathymétrie haute résolution pour la gestion des lacs, rivières et barrages.',
                'is_active'         => true,
            ],

            [
                'name'              => 'Inspection industrielle et conformité aux normes environnementales',
                'code'              => 'FRM-INSPEC-ENV-2025-001',
                'formation_type_id' => $cipmaType->id,
                'mode'              => 'presentiel',
                'duration_hours'    => 75,
                'price'             => 580000.00,
                'max_students'      => 15,
                'description'       => 'Inspection visuelle et thermique conforme aux normes ISO 14001 et réglementations béninoises.',
                'is_active'         => true,
            ],

            [
                'name'              => 'Méthodologies Standardisées pour l\'Évaluation des Impacts Environnementaux',
                'code'              => 'FRM-EIE-STD-2025-001',
                'formation_type_id' => $cipmaType->id,
                'mode'              => 'online',
                'duration_hours'    => 55,
                'price'             => 380000.00,
                'max_students'      => 35,
                'description'       => 'Méthodes reconnues pour réaliser des Études d’Impact Environnemental (EIE) avec drones.',
                'is_active'         => true,
            ],

            [
                'name'              => 'Renforcement des capacités en analyse géospatiale pour la gestion environnementale',
                'code'              => 'FRM-GEO-ENV-2025-001',
                'formation_type_id' => $cipmaType->id,
                'mode'              => 'hybrid',
                'duration_hours'    => 90,
                'price'             => 650000.00,
                'max_students'      => 20,
                'description'       => 'Analyse avancée de données géospatiales appliquée à la gestion durable des ressources.',
                'is_active'         => true,
            ],

            [
                'name'              => 'Géoradar en industrie et environnement',
                'code'              => 'FRM-GEORADAR-IND-ENV-2025-001',
                'formation_type_id' => $cipmaType->id,
                'mode'              => 'presentiel',
                'duration_hours'    => 80,
                'price'             => 690000.00,
                'max_students'      => 12,
                'description'       => 'Applications industrielles et environnementales du géoradar (détection de fuites, cavités, etc.).',
                'is_active'         => true,
            ],

            [
                'name'              => 'Lasergramétrie et Environnements',
                'code'              => 'FRM-LASER-ENV-2025-001',
                'formation_type_id' => $cipmaType->id,
                'mode'              => 'hybrid',
                'duration_hours'    => 85,
                'price'             => 720000.00,
                'max_students'      => 14,
                'description'       => 'Utilisation du LiDAR pour la modélisation 3D d’écosystèmes et sites sensibles.',
                'is_active'         => true,
            ],

            [
                'name'              => 'Photogrammétrie et Environnement',
                'code'              => 'FRM-PHOTO-ENV-2025-001',
                'formation_type_id' => $cipmaType->id,
                'mode'              => 'online',
                'duration_hours'    => 60,
                'price'             => 450000.00,
                'max_students'      => 25,
                'description'       => 'Photogrammétrie appliquée à la surveillance environnementale et à la restauration écologique.',
                'is_active'         => true,
            ],

            [
                'name'              => 'Surveillance de l’érosion côtière et gestion des ressources naturelles',
                'code'              => 'FRM-EROSION-COTIERE-2025-001',
                'formation_type_id' => $cipmaType->id,
                'mode'              => 'hybrid',
                'duration_hours'    => 95,
                'price'             => 740000.00,
                'max_students'      => 16,
                'description'       => 'Suivi par drone de l’érosion littorale et stratégies de gestion durable des zones côtières.',
                'is_active'         => true,
            ],
        ];

        $count = 0;

        foreach ($formations as $data) {
            Formation::updateOrCreate(
                ['code' => $data['code']],
                [
                    'id'                => (string) Str::uuid(),
                    'formation_type_id' => $data['formation_type_id'],
                    'code'              => $data['code'],
                    'name'              => $data['name'],
                    'description'       => $data['description'] ?? null,
                    'mode'              => $data['mode'],
                    'duration_hours'    => $data['duration_hours'] ?? null,
                    'duration_days'     => $data['duration_days'] ?? null,
                    'price'             => $data['price'],
                    'currency'          => 'XOF',
                    'max_students'      => $data['max_students'] ?? null,
                    'prerequisites'     => $data['prerequisites'] ?? null,
                    'is_active'         => $data['is_active'] ?? true,
                ]
            );
            $count++;
        }

        $this->command->info("{$count} formations ont été créées ou mises à jour avec succès.");
    }
}