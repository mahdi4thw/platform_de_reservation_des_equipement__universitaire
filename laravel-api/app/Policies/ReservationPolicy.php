<?php

namespace App\Policies;

use App\Models\Reservation;
use App\Models\User;

class ReservationPolicy
{
    public function view(User $user, Reservation $reservation): bool
    {
        return $user->role === 'admin' || $reservation->user_id === $user->id;
    }

    public function create(User $user): bool
    {
        return in_array($user->role, ['professeur', 'staff'], true);
    }

    public function cancel(User $user, Reservation $reservation): bool
    {
        return $reservation->user_id === $user->id && $reservation->statut !== 'annulee';
    }

    public function moderate(User $user): bool
    {
        return $user->role === 'admin';
    }
}
