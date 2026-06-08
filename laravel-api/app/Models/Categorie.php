<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Categorie extends Model
{
    protected $fillable = ['libelle', 'description'];

    public function equipements()
    {
        return $this->belongsToMany(Equipement::class);
    }
}

