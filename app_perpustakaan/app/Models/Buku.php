<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Buku extends Model
{
    protected $table = 'bukus';
    use HasFactory;

    protected $fillable = [
        'kategori_id',
        'kode_buku',
        'judul',
        'pengarang',
        'penerbit',
        'tahun_terbit',
        'stok',
        'status'
    ];

    // BUKU → DETAIL PEMINJAMAN
    public function detailPeminjaman()
    {
        return $this->hasMany(DetailPeminjaman::class);
    }

    // BUKU → KATEGORI
    public function kategori_buku()
    {
        return $this->belongsTo(KategoriBuku::class, 'kategori_id');
    }
}
