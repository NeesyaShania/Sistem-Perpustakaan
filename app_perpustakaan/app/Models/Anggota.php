<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Anggota extends Model
{
    use HasFactory;

    protected $table = 'anggota';
    
    // Izinkan semua kolom diisi (atau kamu bisa pakai $fillable)
    protected $guarded = []; 

    public function user()
    {
        return $this->belongsTo(User::class, 'user_id', 'id');
    }
}