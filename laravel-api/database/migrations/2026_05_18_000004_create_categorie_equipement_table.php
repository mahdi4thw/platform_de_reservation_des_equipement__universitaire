<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('categorie_equipement', function (Blueprint $table) {
            $table->foreignId('categorie_id')->constrained()->cascadeOnDelete();
            $table->foreignId('equipement_id')->constrained()->cascadeOnDelete();
            $table->primary(['categorie_id', 'equipement_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('categorie_equipement');
    }
};

