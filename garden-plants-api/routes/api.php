<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\GardenPlantController;

/*
|--------------------------------------------------------------------------
| API Routes - GardenPlants CRUD
|--------------------------------------------------------------------------
|
| Semua route di sini otomatis mendapat prefix /api
|
| Endpoint yang tersedia:
|   GET    /api/garden-plants          -> index   (ambil semua)
|   POST   /api/garden-plants          -> store   (tambah baru)
|   GET    /api/garden-plants/{id}     -> show    (ambil satu)
|   PUT    /api/garden-plants/{id}     -> update  (update penuh)
|   PATCH  /api/garden-plants/{id}     -> update  (update sebagian)
|   DELETE /api/garden-plants/{id}     -> destroy (hapus)
|
*/

Route::apiResource('garden-plants', GardenPlantController::class);
