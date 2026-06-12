<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration {
    public function up(): void
    {
        DB::statement("ALTER TABLE users MODIFY role ENUM('admin','agent','etudiant','professeur','staff') NOT NULL DEFAULT 'professeur'");
        DB::table('users')->whereIn('role', ['agent', 'etudiant'])->update(['role' => 'professeur']);
        DB::statement("ALTER TABLE users MODIFY role ENUM('admin','professeur','staff') NOT NULL DEFAULT 'professeur'");
    }

    public function down(): void
    {
        DB::statement("ALTER TABLE users MODIFY role ENUM('admin','agent','etudiant','professeur') NOT NULL DEFAULT 'etudiant'");
        DB::table('users')->where('role', 'professeur')->update(['role' => 'etudiant']);
        DB::statement("ALTER TABLE users MODIFY role ENUM('admin','agent','etudiant') NOT NULL DEFAULT 'etudiant'");
    }
};
