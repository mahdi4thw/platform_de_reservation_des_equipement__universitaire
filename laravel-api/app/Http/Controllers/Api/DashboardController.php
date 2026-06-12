<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Equipement;
use App\Models\Reservation;
use App\Models\User;

class DashboardController extends Controller
{
    public function stats()
    {
        return response()->json([
            'users' => User::count(),
            'equipements' => Equipement::count(),
            'reservations' => Reservation::count(),
            'en_attente' => Reservation::where('statut', 'en_attente')->count(),
        ]);
    }

    public function reservationsSemaine()
    {
        return response()->json(Reservation::query()
            ->with(['user:id,name,email', 'equipement:id,nom,type,localisation'])
            ->where('date_debut', '>=', now()->subDays(30))
            ->whereIn('statut', ['en_attente', 'confirmee'])
            ->orderBy('date_debut')
            ->get(['id', 'user_id', 'equipement_id', 'date_debut', 'date_fin', 'statut', 'motif']));
    }

    public function occupation()
    {
        return response()->json(Equipement::query()
            ->withCount(['reservations as reservations_confirmees_count' => fn ($q) => $q->where('statut', 'confirmee')])
            ->orderByDesc('reservations_confirmees_count')
            ->limit(10)
            ->get(['id', 'nom']));
    }
}
