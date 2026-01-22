<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Petugas extends Model
{
    use HasFactory;

    protected $table = 'petugas'; // Nama tabel di DB
    protected $guarded = [];      // Izinkan semua kolom diisi

    // Relasi ke tabel Users
    public function user()
    {
        return $this->belongsTo(User::class, 'user_id', 'id');
    }
}