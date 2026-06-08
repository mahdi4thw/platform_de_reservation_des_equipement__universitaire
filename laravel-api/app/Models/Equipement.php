<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Equipement extends Model
{
    protected $fillable = [
        'nom',
        'type',
        'localisation',
        'capacite',
        'statut',
        'description',
        'image',
    ];

    public function categories()
    {
        return $this->belongsToMany(Categorie::class);
    }

    public function reservations()
    {
        return $this->hasMany(Reservation::class);
    }
}

