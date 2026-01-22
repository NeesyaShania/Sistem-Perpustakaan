<?php

namespace App\Http\Controllers;

use App\Models\Buku;
use App\Models\KategoriBuku;
use App\Models\Anggota;
use App\Models\Peminjaman;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index()
    {
        // Hitung total data langsung dari Database
        $totalBuku     = Buku::count();
        $totalKategori = KategoriBuku::count();
        $totalAnggota  = Anggota::count();
        
        // Tambahan: Total Transaksi & Buku Sedang Dipinjam (Opsional tapi berguna)
        $totalTransaksi = Peminjaman::count();
        $sedangDipinjam = Peminjaman::where('status', 'dipinjam')->count();

        return response()->json([
            'total_buku'      => $totalBuku,
            'total_kategori'  => $totalKategori,
            'total_anggota'   => $totalAnggota,
            'total_transaksi' => $totalTransaksi,
            'sedang_dipinjam' => $sedangDipinjam
        ]);
    }
}