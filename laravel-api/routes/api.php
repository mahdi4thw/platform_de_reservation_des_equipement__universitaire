<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CategorieController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\EquipementController;
use App\Http\Controllers\Api\ReservationController;
use App\Http\Controllers\Api\UserController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\ContactController;



Route::prefix('v1')->group(function () {
    Route::post('/auth/register', [AuthController::class, 'register']);
    Route::post('/auth/login', [AuthController::class, 'login']);

    Route::get('/equipements', [EquipementController::class, 'index']);
    Route::get('/equipements/{equipement}', [EquipementController::class, 'show']);
    Route::get('/equipements/{equipement}/disponibilite', [EquipementController::class, 'disponibilite']);
    Route::get('/categories', [CategorieController::class, 'index']);

    Route::middleware('auth:sanctum')->group(function () {
        Route::post('/auth/logout', [AuthController::class, 'logout']);
        Route::get('/auth/me', [AuthController::class, 'me']);

        Route::middleware('role:admin')->group(function () {
            Route::put('/reservations/{reservation}/confirmer', [ReservationController::class, 'confirmer']);
            Route::put('/reservations/{reservation}/rejeter', [ReservationController::class, 'rejeter']);
        });

        Route::middleware('role:admin')->group(function () {
            Route::get('/users', [UserController::class, 'index']);
            Route::post('/users', [UserController::class, 'store']);
            Route::put('/users/{user}', [UserController::class, 'update']);
            Route::delete('/users/{user}', [UserController::class, 'destroy']);

            Route::post('/equipements', [EquipementController::class, 'store']);
            Route::put('/equipements/{equipement}', [EquipementController::class, 'update']);
            Route::delete('/equipements/{equipement}', [EquipementController::class, 'destroy']);
            Route::post('/categories', [CategorieController::class, 'store']);
            Route::put('/categories/{categorie}', [CategorieController::class, 'update']);
            Route::delete('/categories/{categorie}', [CategorieController::class, 'destroy']);

            Route::get('/contact/messages', [ContactController::class, 'index']);
            Route::put('/contact/messages/{contactMessage}/read', [ContactController::class, 'markAsRead']);
        });

        Route::get('/reservations', [ReservationController::class, 'index']);
        Route::get('/reservations/{reservation}', [ReservationController::class, 'show']);
        Route::post('/reservations', [ReservationController::class, 'store']);
        Route::put('/reservations/{reservation}/annuler', [ReservationController::class, 'annuler']);
        Route::middleware('role:admin')->group(function () {
            Route::delete('/reservations/{reservation}', [ReservationController::class, 'destroy']);
        });

        Route::get('/dashboard/stats', [DashboardController::class, 'stats']);
        Route::get('/dashboard/reservations-semaine', [DashboardController::class, 'reservationsSemaine']);
        Route::get('/dashboard/occupation', [DashboardController::class, 'occupation']);
    });
    Route::post('/contact/send', [ContactController::class, 'send']);
});
