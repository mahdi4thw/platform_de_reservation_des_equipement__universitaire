<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreReservationRequest;
use App\Models\Reservation;
use App\Services\ReservationService;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class ReservationController extends Controller
{
    public function __construct(private readonly ReservationService $reservationService)
    {
    }

    public function index(Request $request)
    {
        $query = Reservation::with(['user', 'equipement'])->latest();

        if ($request->user()->role !== 'admin') {
            $query->where('user_id', $request->user()->id);
        }

        if ($request->has('statut')) {
            $query->where('statut', $request->query('statut'));
        }

        return response()->json($query->paginate(12));
    }

    public function store(StoreReservationRequest $request)
    {
        $data = $request->validated();

        if ($this->reservationService->hasConflict($data['equipement_id'], $data['date_debut'], $data['date_fin'])) {
            throw ValidationException::withMessages(['date_debut' => 'Ce creneau est deja reserve.']);
        }

        $reservation = Reservation::create([
            ...$data,
            'user_id' => $request->user()->id,
            'statut' => 'en_attente',
        ]);

        return response()->json($reservation->load('equipement'), 201);
    }

    public function show(Request $request, Reservation $reservation)
    {
        abort_if($request->user()->role !== 'admin' && $reservation->user_id !== $request->user()->id, 403);

        return response()->json($reservation->load(['user', 'equipement']));
    }

    public function annuler(Request $request, Reservation $reservation)
    {
        abort_if($reservation->user_id !== $request->user()->id, 403);
        $reservation->update(['statut' => 'annulee']);

        return response()->json($reservation);
    }

    public function confirmer(Reservation $reservation)
    {
        $reservation->update(['statut' => 'confirmee']);

        return response()->json($reservation);
    }

    public function rejeter(Request $request, Reservation $reservation)
    {
        $reservation->update([
            'statut' => 'rejetee',
            'commentaire_admin' => $request->input('commentaire_admin'),
        ]);

        return response()->json($reservation);
    }

    public function destroy(Reservation $reservation)
    {
        $reservation->delete();

        return response()->json(['message' => 'Réservation supprimée']);
    }
}
