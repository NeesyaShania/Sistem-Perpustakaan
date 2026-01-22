<?php

namespace App\Http\Controllers;

use App\Models\Peminjaman;
use App\Models\DetailPeminjaman;
use App\Models\Buku;
use App\Models\Petugas;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;
use Carbon\Carbon;

class PeminjamanController extends Controller
{
    public function index()
    {
        $data = Peminjaman::with(['anggota', 'petugas', 'details.buku'])
                ->latest()
                ->get();
        return response()->json(['data' => $data]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'anggota_id' => 'required',
            'tanggal_pinjam' => 'required|date',
            'tanggal_kembali_deadline' => 'required|date|after_or_equal:tanggal_pinjam',
            'buku' => 'required|array', 
            'buku.*.buku_id' => 'required',
        ]);

        return DB::transaction(function () use ($request) {
            $user = Auth::user();
            $petugasId = null;

            if ($user->petugas) {
                $petugasId = $user->petugas->id;
            } else if ($user->role === 'admin') {
                $petugasPertama = Petugas::first();
                $petugasId = $petugasPertama ? $petugasPertama->id : null; 
            }

            if (!$petugasId) {
                return response()->json(['message' => 'Gagal: Tidak ada data Petugas.'], 403);
            }

            $peminjaman = Peminjaman::create([
                'anggota_id' => $request->anggota_id,
                'petugas_id' => $petugasId,
                'tanggal_pinjam' => $request->tanggal_pinjam,
                'tanggal_kembali_deadline' => $request->tanggal_kembali_deadline,
                'status' => 'dipinjam',
                'denda' => 0
            ]);

            foreach ($request->buku as $item) {
                $buku = Buku::findOrFail($item['buku_id']);
                if ($buku->stok < 1) throw new \Exception("Stok buku '{$buku->judul}' habis!");

                DetailPeminjaman::create([
                    'peminjaman_id' => $peminjaman->id,
                    'buku_id' => $item['buku_id'],
                    'jumlah' => 1 
                ]);

                $buku->decrement('stok');
            }

            return response()->json(['message' => 'Peminjaman berhasil', 'data' => $peminjaman], 201);
        });
    }

    // === FUNGSI KEMBALIKAN (LOGIC DENDA PERBAIKAN TOTAL) ===
    public function kembalikan($id)
    {
        try {
            return DB::transaction(function () use ($id) {
                $peminjaman = Peminjaman::with('details')->findOrFail($id);

                if ($peminjaman->status == 'kembali') {
                    return response()->json(['message' => 'Buku sudah dikembalikan!'], 400);
                }

                // 1. Ambil Tanggal (Format Y-m-d agar jam diabaikan)
                $deadlineStr = Carbon::parse($peminjaman->tanggal_kembali_deadline)->format('Y-m-d');
                $kembaliStr  = Carbon::now()->format('Y-m-d');

                $tglDeadline = Carbon::createFromFormat('Y-m-d', $deadlineStr)->startOfDay();
                $tglKembali  = Carbon::createFromFormat('Y-m-d', $kembaliStr)->startOfDay();

                $denda = 0;
                $selisihHari = 0;
                
                // Cek apakah terlambat
                $isTerlambat = $tglKembali->gt($tglDeadline);

                if ($isTerlambat) {
                    // FIX: Pakai abs() biar hasilnya selalu positif (tidak minus)
                    // diffInDays bisa minus jika urutan tanggal terbalik, abs() memperbaikinya.
                    $selisihHari = abs($tglKembali->diffInDays($tglDeadline, false)); 
                    $denda = $selisihHari * 1000;
                }

                // Update Database
                $peminjaman->update([
                    'status' => 'kembali',
                    'tanggal_kembali_asli' => $kembaliStr,
                    'denda' => $denda
                ]);

                // Balikin Stok
                foreach ($peminjaman->details as $detail) {
                    $buku = Buku::findOrFail($detail->buku_id);
                    $buku->increment('stok', $detail->jumlah);
                }

                // Response (Debug Mode: Masih kita nyalakan biar kamu bisa cek hasilnya)
                return response()->json([
                    'message' => 'Proses Selesai',
                    'terlambat_hari' => $selisihHari,
                    'denda'   => $denda,
                    'debug_info' => [
                        'server_today' => $kembaliStr,
                        'server_deadline' => $deadlineStr,
                        'is_late' => $isTerlambat,
                        'raw_diff' => $tglKembali->diffInDays($tglDeadline, false) // Cek nilai asli sebelum abs
                    ]
                ]);
            });
        } catch (\Exception $e) {
            return response()->json(['message' => $e->getMessage()], 500);
        }
    }

    // ==========================================
    // 4. RIWAYAT PEMINJAMAN SPESIFIK ANGGOTA
    // ==========================================
    public function riwayatAnggota()
    {
        $user = Auth::user();

        if ($user->role !== 'anggota') {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        if (!$user->anggota) {
             return response()->json(['message' => 'Data anggota tidak ditemukan'], 404);
        }

        $data = Peminjaman::with(['details.buku', 'petugas'])
                ->where('anggota_id', $user->anggota->id)
                ->latest()
                ->get();

        return response()->json(['data' => $data]);
    }
}