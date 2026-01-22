<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\PeminjamanController;
use App\Http\Controllers\BukuController;
use App\Http\Controllers\KategoriController;
use App\Http\Controllers\AnggotaController;
use App\Http\Controllers\PetugasController;
use App\Http\Controllers\LaporanController;
use App\Http\Controllers\DashboardController;

/*
|--------------------------------------------------------------------------
| AUTH & OPTIONS
|--------------------------------------------------------------------------
*/
Route::options('/{any}', function () {
    return response()->json([], 200);
})->where('any', '.*');

Route::post('/login', [AuthController::class, 'login']);
Route::post('/refresh', [AuthController::class, 'refresh']);

/*
|--------------------------------------------------------------------------
| PROTECTED ROUTES (HARUS LOGIN)
|--------------------------------------------------------------------------
*/
Route::middleware('auth:api')->group(function () {

    // ================= GLOBAL AUTH =================
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::post('/refresh', [AuthController::class, 'refresh']);
    Route::get('/dashboard', [DashboardController::class, 'index']);


    // ================= KHUSUS ANGGOTA =================
    // PENTING: Route ini ditaruh di atas agar tidak tertimpa route lain
    // Kita hapus prefix('anggota') agar sesuai dengan request React: /api/peminjaman/riwayat
    Route::middleware('role:anggota')->group(function () {
        Route::get('/peminjaman/riwayat', [PeminjamanController::class, 'riwayatAnggota']);
    });


    // ================= PUBLIC DATA (SEMUA ROLE BISA AKSES) =================
    // Admin, Petugas, dan Anggota butuh akses GET ini
    Route::get('/buku', [BukuController::class, 'index']);
    Route::get('/kategori', [KategoriController::class, 'index']);


    // ================= ADMIN & PETUGAS =================
    Route::middleware('role:admin,petugas')->group(function () {

        // CRUD BUKU (Write Only)
        Route::post('/buku', [BukuController::class, 'store']);
        Route::put('/buku/{id}', [BukuController::class, 'update']);

        // CRUD KATEGORI (Write Only)
        Route::post('/kategori', [KategoriController::class, 'store']);
        Route::put('/kategori/{id}', [KategoriController::class, 'update']);
        Route::delete('/kategori/{id}', [KategoriController::class, 'destroy']);

        // MANAJEMEN ANGGOTA
        Route::get('/anggota', [AnggotaController::class, 'index']);
        Route::post('/anggota', [AnggotaController::class, 'store']);
        Route::put('/anggota/{id}', [AnggotaController::class, 'update']);
        Route::delete('/anggota/{id}', [AnggotaController::class, 'destroy']);

        // TRANSAKSI PEMINJAMAN
        Route::get('/peminjaman', [PeminjamanController::class, 'index']); // Lihat semua data
        Route::post('/peminjaman', [PeminjamanController::class, 'store']); // Pinjamkan buku
        Route::post('/peminjaman/{id}/kembali', [PeminjamanController::class, 'kembalikan']); // Kembalikan buku

        // LAPORAN
        Route::get('/laporan', [LaporanController::class, 'index']);
    });


    // ================= KHUSUS ADMIN =================
    Route::middleware('role:admin')->group(function () {
        // Admin boleh menghapus buku
        Route::delete('/buku/{id}', [BukuController::class, 'destroy']);
        
        // Admin kelola petugas
        Route::get('/petugas', [PetugasController::class, 'index']);
        Route::post('/petugas', [PetugasController::class, 'store']);
    });

});