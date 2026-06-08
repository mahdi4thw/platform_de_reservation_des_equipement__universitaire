<?php

namespace App\Policies;

use App\Models\Equipement;
use App\Models\User;

class EquipementPolicy
{
    public function viewAny(): bool
    {
        return true;
    }

    public function view(): bool
    {
        return true;
    }

    public function create(User $user): bool
    {
        return $user->role === 'admin';
    }

    public function update(User $user, Equipement $equipement): bool
    {
        return $user->role === 'admin';
    }

    public function delete(User $user, Equipement $equipement): bool
    {
        return $user->role === 'admin';
    }
}
