<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Categorie;
use Illuminate\Http\Request;

class CategorieController extends Controller
{
    public function index()
    {
        return response()->json(Categorie::orderBy('libelle')->get());
    }

    public function store(Request $request)
    {
        return response()->json(Categorie::create($request->validate([
            'libelle' => ['required', 'string', 'max:100'],
            'description' => ['nullable', 'string'],
        ])), 201);
    }

    public function update(Request $request, Categorie $categorie)
    {
        $categorie->update($request->validate([
            'libelle' => ['required', 'string', 'max:100'],
            'description' => ['nullable', 'string'],
        ]));

        return response()->json($categorie);
    }

    public function destroy(Categorie $categorie)
    {
        $categorie->delete();

        return response()->json(status: 204);
    }
}

