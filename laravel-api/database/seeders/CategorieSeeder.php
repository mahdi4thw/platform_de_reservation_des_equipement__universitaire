<?php

namespace Database\Seeders;

use App\Models\Categorie;
use Illuminate\Database\Seeder;

class CategorieSeeder extends Seeder
{
    public function run(): void
    {
        foreach (['Informatique', 'Audiovisuel', 'Laboratoire', 'Salle', 'Amphi'] as $libelle) {
            Categorie::firstOrCreate(['libelle' => $libelle]);
        }
    }
}
