<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration {
    public function up(): void
    {
        DB::statement("ALTER TABLE users MODIFY role ENUM('admin','professeur','staff') NOT NULL DEFAULT 'professeur'");
    }

    public function down(): void
    {
        DB::table('users')->where('role', 'staff')->update(['role' => 'professeur']);
        DB::statement("ALTER TABLE users MODIFY role ENUM('admin','professeur') NOT NULL DEFAULT 'professeur'");
    }
};
