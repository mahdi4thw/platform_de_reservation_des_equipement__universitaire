<?php

namespace Database\Seeders;

use App\Models\Categorie;
use App\Models\Equipement;
use Illuminate\Database\Seeder;

class EquipementSeeder extends Seeder
{
    public function run(): void
    {
        $salleCategory = Categorie::firstOrCreate(['libelle' => 'Salle']);
        $laboCategory = Categorie::firstOrCreate(['libelle' => 'Laboratoire']);
        $amphiCategory = Categorie::firstOrCreate(['libelle' => 'Amphi']);

        $renames = [
            'Labo 1' => 'S.Jobs',
            'Labo 2' => 'B.Gates',
            'Labo 3' => 'S.Hawking',
            'Labo 4' => 'J.Raskin',
            'Amphi' => 'Amphi :N.Mandela',
        ];

        foreach ($renames as $oldName => $newName) {
            Equipement::where('nom', $oldName)->update(['nom' => $newName]);
        }

        $equipements = [
            [
                'nom' => 'Amphi :N.Mandela',
                'type' => 'amphi',
                'localisation' => 'Etage 1',
                'capacite' => 120,
                'description' => 'Amphitheatre principal pour cours, seminaires et evenements.',
                'categories' => [$amphiCategory->id],
            ],
        ];

        $labos = ['S.Jobs', 'B.Gates', 'S.Hawking', 'J.Raskin'];

        foreach ($labos as $index => $laboName) {
            $equipements[] = [
                'nom' => $laboName,
                'type' => 'laboratoire',
                'localisation' => 'Etage 1',
                'capacite' => 24,
                'description' => 'Laboratoire '.($index + 1).' reserve aux travaux pratiques.',
                'categories' => [$laboCategory->id],
            ];
        }

        for ($i = 1; $i <= 8; $i++) {
            $equipements[] = [
                'nom' => "Salle 2.{$i}",
                'type' => 'salle',
                'localisation' => 'Etage 2',
                'capacite' => 35,
                'description' => "Salle de cours 2.{$i}.",
                'categories' => [$salleCategory->id],
            ];
        }

        for ($i = 1; $i <= 8; $i++) {
            $equipements[] = [
                'nom' => "Salle 3.{$i}",
                'type' => 'salle',
                'localisation' => 'Etage 3',
                'capacite' => 35,
                'description' => "Salle de cours 3.{$i}.",
                'categories' => [$salleCategory->id],
            ];
        }

        foreach ($equipements as $item) {
            $categoryIds = $item['categories'];
            unset($item['categories']);

            $equipement = Equipement::updateOrCreate(
                ['nom' => $item['nom']],
                [
                    ...$item,
                    'statut' => 'disponible',
                ]
            );

            $equipement->categories()->sync($categoryIds);
        }
    }
}
