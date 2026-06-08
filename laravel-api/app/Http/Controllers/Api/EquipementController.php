<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreEquipementRequest;
use App\Models\Equipement;
use Illuminate\Http\Request;

class EquipementController extends Controller
{
    public function index(Request $request)
    {
        $equipements = Equipement::with([
                'categories',
                'reservations' => fn ($query) => $query
                    ->whereIn('statut', ['en_attente', 'confirmee'])
                    ->where('date_fin', '>=', now())
                    ->orderBy('date_debut'),
            ])
            ->when($request->search, fn ($q, $v) => $q->where('nom', 'like', "%{$v}%"))
            ->when($request->statut, fn ($q, $v) => $q->where('statut', $v))
            ->when($request->localisation, fn ($q, $v) => $q->where('localisation', 'like', "%{$v}%"))
            ->when($request->etage, fn ($q, $v) => $q->where('localisation', $v))
            ->when($request->reservation === 'reservee', function ($query) {
                $query->whereHas('reservations', function ($reservationQuery) {
                    $reservationQuery
                        ->whereIn('statut', ['en_attente', 'confirmee'])
                        ->where('date_fin', '>=', now());
                });
            })
            ->when($request->reservation === 'non_reservee', function ($query) {
                $query->whereDoesntHave('reservations', function ($reservationQuery) {
                    $reservationQuery
                        ->whereIn('statut', ['en_attente', 'confirmee'])
                        ->where('date_fin', '>=', now());
                });
            })
            ->orderBy('nom')
            ->paginate(30);

        $equipements->getCollection()->transform(fn ($equipement) => $this->withImageUrl($equipement));

        return response()->json($equipements);
    }

    public function store(StoreEquipementRequest $request)
    {
        $data = $request->validated();
        unset($data['categories']);
        unset($data['photo']);

        if ($request->hasFile('photo')) {
            $data['image'] = $request->file('photo')->store('equipements', 'public');
        }

        $equipement = Equipement::create($data);

        $equipement->categories()->sync($request->input('categories', []));

        return response()->json($equipement->load('categories'), 201);
    }

    public function show(Equipement $equipement)
    {
        $equipement->load(['categories', 'reservations']);

        return response()->json($this->withImageUrl($equipement));
    }

    public function update(StoreEquipementRequest $request, Equipement $equipement)
    {
        $data = $request->validated();
        unset($data['categories']);
        unset($data['photo']);

        if ($request->hasFile('photo')) {
            $data['image'] = $request->file('photo')->store('equipements', 'public');
        }

        $equipement->update($data);

        $equipement->categories()->sync($request->input('categories', []));

        return response()->json($equipement->load('categories'));
    }

    public function destroy(Equipement $equipement)
    {
        $equipement->delete();

        return response()->json(status: 204);
    }

    public function disponibilite(Equipement $equipement)
    {
        return response()->json($equipement->reservations()
            ->whereIn('statut', ['en_attente', 'confirmee'])
            ->orderBy('date_debut')
            ->get(['id', 'date_debut', 'date_fin', 'statut']));
    }

    private function withImageUrl(Equipement $equipement): Equipement
    {
        if ($equipement->image && ! str_starts_with($equipement->image, 'http')) {
            $equipement->image = asset('storage/' . $equipement->image);
        }

        return $equipement;
    }
}
