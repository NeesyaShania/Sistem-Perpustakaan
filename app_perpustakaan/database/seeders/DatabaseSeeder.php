<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // =======================
        // ADMIN
        // =======================
        User::create([
            'name' => 'Admin',
            'email' => 'admin@gmail.com',
            'password' => Hash::make('admin123'),
            'role' => 'admin',
        ]);

        // =======================
        // PETUGAS
        // =======================
        User::create([
            'name' => 'Petugas',
            'email' => 'petugas@gmail.com',
            'password' => Hash::make('petugas123'),
            'role' => 'petugas',
        ]);

        // =======================
        // ANGGOTA
        // =======================
        User::create([
            'name' => 'Anggota',
            'email' => 'anggota@gmail.com',
            'password' => Hash::make('anggota123'),
            'role' => 'anggota',
        ]);

        $this->call([
            KategoriBukuSeeder::class,
        ]);
    }

}
