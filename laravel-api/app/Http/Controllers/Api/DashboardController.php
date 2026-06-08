<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Equipement;
use App\Models\Reservation;
use App\Models\User;
use Illuminate\Support\Facades\DB;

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
            ->select(DB::raw('DATE(date_debut) as date'), DB::raw('COUNT(*) as total'))
            ->where('date_debut', '>=', now()->subDays(7))
            ->groupBy('date')
            ->orderBy('date')
            ->get());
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

