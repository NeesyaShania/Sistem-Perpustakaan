<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\KategoriBuku;

class KategoriBukuSeeder extends Seeder
{
    public function run(): void
    {
        $data = [
            ['nama_kategori' => 'Teknologi'],
            ['nama_kategori' => 'Sains'],
            ['nama_kategori' => 'Novel'],
            ['nama_kategori' => 'Sejarah'],
            ['nama_kategori' => 'Agama'],
        ];

        foreach ($data as $item) {
            KategoriBuku::firstOrCreate($item);
        }
    }
}
