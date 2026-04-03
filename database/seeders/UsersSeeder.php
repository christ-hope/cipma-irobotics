<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class UsersSeeder extends Seeder
{
    public function run(): void
    {
        $this->createUser(
            'CIPMA',
            'Admin',
            'admin@cipma-irobotics.com',
            'admin@cipma.2025',
            'super_admin'
        );

        $this->createUser(
            'CIPMA',
            'Comptable',
            'comptable@cipma-irobotics.com',
            'comptable@cipma.2025',
            'comptabilite'
        );

        $this->createUser(
            'CIPMA',
            'Formateur',
            'formateur@cipma-irobotics.com',
            'formateur@cipma.2025',
            'formateur'
        );

        $this->createUser(
            'CIPMA',
            'Responsable Académique',
            'responsable@cipma-irobotics.com',
            'responsable@cipma.2025',
            'responsable_academique'
        );

        $this->createUser(
            'CIPMA',
            'IT',
            'it@cipma-irobotics.com',
            'it@cipma.2025',
            'it'
        );
    }

    private function createUser(
        string $firstName,
        string $lastName,
        string $email,
        string $password,
        string $role
    ): void {
        $faker = User::factory()->make();

        $user = User::create([
            'id' => (string) Str::uuid(),
            'first_name' => $firstName,
            'last_name' => $lastName,
            // 'name' => $firstName . ' ' . $lastName,
            'name' => $faker->name,
            'email' => $email,
            'password' => Hash::make($password),
            'email_verified_at' => now(),
            'is_active' => true,
            'must_change_password' => true,
        ]);

        $user->assignRole($role);
    }
}