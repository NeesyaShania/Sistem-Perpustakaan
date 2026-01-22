<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Tymon\JWTAuth\Contracts\JWTSubject;

class User extends Authenticatable implements JWTSubject
{
    protected $table = 'users';
    protected $fillable = [
        'name',
        'email',
        'password',
        'role'
    ];

    protected $hidden = [
        'password'
    ];

    // === JWT Methods ===
    public function getJWTIdentifier()
    {
        return $this->getKey();
    }

    public function getJWTCustomClaims()
    {
        return [];
    }

    // ==========================================
    // TAMBAHKAN RELASI INI (WAJIB)
    // ==========================================
    
    // Relasi: 1 User bisa menjadi 1 Anggota
    public function anggota()
    {
        // Parameter kedua 'user_id' adalah nama kolom foreign key di tabel anggotas
        return $this->hasOne(Anggota::class, 'user_id');
    }

    // Relasi: 1 User bisa menjadi 1 Petugas
    public function petugas()
    {
        return $this->hasOne(Petugas::class, 'user_id');
    }
}