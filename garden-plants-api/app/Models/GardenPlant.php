<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class GardenPlant extends Model
{
    // Nama tabel di MySQL
    protected $table = 'GardenPlants';

    // Primary key custom
    protected $primaryKey = 'Plant_id';

    // Tabel tidak punya created_at / updated_at
    public $timestamps = false;

    // Kolom yang boleh diisi massal
    protected $fillable = [
        'Flower_Name',
        'Waters_Need_ML',
    ];
}
