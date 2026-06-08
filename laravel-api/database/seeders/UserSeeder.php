<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'admin@univ.test'],
            [
                'name' => 'Administrateur',
                'password' => Hash::make('password'),
                'role' => 'admin',
            ]
        );

        User::updateOrCreate(
            ['email' => 'professeur@univ.test'],
            [
                'name' => 'Professeur Demo',
                'password' => Hash::make('password'),
                'role' => 'professeur',
                'departement' => 'Informatique',
            ]
        );

        User::whereIn('email', ['etudiant@univ.test', 'agent@univ.test'])
            ->update(['role' => 'professeur']);
    }
}
