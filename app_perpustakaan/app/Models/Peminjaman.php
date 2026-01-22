<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Peminjaman extends Model
{
    use HasFactory;

    protected $table = 'peminjamans'; // Pastikan nama tabel benar
    protected $guarded = [];

    // === WAJIB ADA FUNGSI INI ===
    public function details()
    {
        // Relasi ke tabel detail_peminjaman
        return $this->hasMany(DetailPeminjaman::class, 'peminjaman_id');
    }

    public function anggota()
    {
        return $this->belongsTo(Anggota::class, 'anggota_id');
    }

    public function petugas()
    {
        return $this->belongsTo(Petugas::class, 'petugas_id');
    }
}