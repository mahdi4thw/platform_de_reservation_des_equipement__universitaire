<?php

namespace App\Services;

use App\Models\Reservation;
use Carbon\CarbonInterface;

class ReservationService
{
    public function hasConflict(int $equipementId, CarbonInterface|string $dateDebut, CarbonInterface|string $dateFin): bool
    {
        return Reservation::query()
            ->where('equipement_id', $equipementId)
            ->whereIn('statut', ['en_attente', 'confirmee'])
            ->where(function ($query) use ($dateDebut, $dateFin) {
                $query->where('date_debut', '<', $dateFin)
                    ->where('date_fin', '>', $dateDebut);
            })
            ->exists();
    }
}

