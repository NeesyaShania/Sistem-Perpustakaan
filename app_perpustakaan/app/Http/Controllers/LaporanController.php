<?php

namespace App\Http\Controllers;

use App\Models\Peminjaman;
use Illuminate\Http\Request;

class LaporanController extends Controller
{
    public function index(Request $request)
    {
        // 1. Ambil input dari Frontend
        $startDate = $request->input('start_date');
        $endDate   = $request->input('end_date');
        $status    = $request->input('status'); 

        // 2. Siapkan Query Dasar
        // Kita load relasi anggota, petugas, dan detail buku agar tabel di frontend lengkap
        $query = Peminjaman::with(['anggota', 'petugas', 'details.buku']);

        // 3. Filter Tanggal (Wajib ada Start & End)
        // Ini memfilter berdasarkan TANGGAL PINJAM
        if ($startDate && $endDate) {
            $query->whereBetween('tanggal_pinjam', [$startDate, $endDate]);
        }

        // 4. Filter Status
        // Menggunakan (!empty) untuk memastikan string kosong "" tidak dianggap filter
        if (!empty($status)) {
            $query->where('status', $status);
        }

        // 5. Eksekusi Query
        // Urutkan dari yang paling baru (latest)
        $data = $query->latest()->get();

        // 6. Hitung Ringkasan (Opsional)
        // Total denda dihitung dari data yang hasil filter saja
        $totalDenda = $data->sum('denda');

        // 7. Kembalikan Response JSON
        return response()->json([
            'data' => $data,
            'summary' => [
                'total_transaksi' => $data->count(),
                'total_denda' => $totalDenda
            ]
        ]);
    }
}