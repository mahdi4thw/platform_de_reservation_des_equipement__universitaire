<?php

namespace Database\Seeders;

use App\Models\Equipement;
use App\Models\Reservation;
use App\Models\User;
use Illuminate\Database\Seeder;

class ReservationSeeder extends Seeder
{
    public function run(): void
    {
        $user = User::firstOrCreate(
            ['email' => 'professeur@univ.test'],
            [
                'name' => 'Professeur Demo',
                'password' => bcrypt('password'),
                'role' => 'professeur',
                'departement' => 'Informatique',
            ]
        );

        $reservations = [
            ['Salle 2.1', now()->addDay()->setTime(8, 30), now()->addDay()->setTime(10, 0), 'confirmee'],
            ['Salle 2.4', now()->addDay()->setTime(10, 15), now()->addDay()->setTime(12, 0), 'en_attente'],
            ['Salle 3.2', now()->addDays(2)->setTime(14, 0), now()->addDays(2)->setTime(15, 30), 'confirmee'],
            ['S.Jobs', now()->addDays(2)->setTime(9, 0), now()->addDays(2)->setTime(11, 0), 'confirmee'],
            ['Amphi :N.Mandela', now()->addDays(3)->setTime(13, 0), now()->addDays(3)->setTime(16, 0), 'en_attente'],
        ];

        foreach ($reservations as [$equipementName, $dateDebut, $dateFin, $statut]) {
            $equipement = Equipement::where('nom', $equipementName)->first();

            if (! $equipement) {
                continue;
            }

            Reservation::updateOrCreate(
                [
                    'equipement_id' => $equipement->id,
                    'date_debut' => $dateDebut,
                ],
                [
                    'user_id' => $user->id,
                    'date_fin' => $dateFin,
                    'statut' => $statut,
                    'motif' => 'Reservation de demonstration',
                ]
            );
        }
    }
}
