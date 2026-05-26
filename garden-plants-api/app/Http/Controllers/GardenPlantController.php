<?php

namespace App\Http\Controllers;

use App\Models\GardenPlant;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Validation\ValidationException;

class GardenPlantController extends Controller
{
    /**
     * GET /api/garden-plants
     * Tampilkan semua data tanaman.
     */
    public function index(): JsonResponse
    {
        $plants = GardenPlant::all();

        return response()->json([
            'success' => true,
            'data'    => $plants,
        ], 200);
    }

    /**
     * POST /api/garden-plants
     * Tambah tanaman baru.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'Flower_Name'    => 'required|string|max:255',
            'Waters_Need_ML' => 'required|integer|min:0',
        ]);

        $plant = GardenPlant::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Tanaman berhasil ditambahkan.',
            'data'    => $plant,
        ], 201);
    }

    /**
     * GET /api/garden-plants/{id}
     * Tampilkan satu tanaman berdasarkan Plant_id.
     */
    public function show(string $id): JsonResponse
    {
        $plant = GardenPlant::find($id);

        if (!$plant) {
            return response()->json([
                'success' => false,
                'message' => 'Tanaman tidak ditemukan.',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data'    => $plant,
        ], 200);
    }

    /**
     * PUT/PATCH /api/garden-plants/{id}
     * Update data tanaman.
     */
    public function update(Request $request, string $id): JsonResponse
    {
        $plant = GardenPlant::find($id);

        if (!$plant) {
            return response()->json([
                'success' => false,
                'message' => 'Tanaman tidak ditemukan.',
            ], 404);
        }

        $validated = $request->validate([
            'Flower_Name'    => 'sometimes|required|string|max:255',
            'Waters_Need_ML' => 'sometimes|required|integer|min:0',
        ]);

        $plant->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Tanaman berhasil diperbarui.',
            'data'    => $plant,
        ], 200);
    }

    /**
     * DELETE /api/garden-plants/{id}
     * Hapus tanaman.
     */
    public function destroy(string $id): JsonResponse
    {
        $plant = GardenPlant::find($id);

        if (!$plant) {
            return response()->json([
                'success' => false,
                'message' => 'Tanaman tidak ditemukan.',
            ], 404);
        }

        $plant->delete();

        return response()->json([
            'success' => true,
            'message' => 'Tanaman berhasil dihapus.',
        ], 200);
    }
}
