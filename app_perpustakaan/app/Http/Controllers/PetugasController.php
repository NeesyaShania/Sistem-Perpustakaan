<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Petugas;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;

class PetugasController extends Controller
{
    public function index()
    {
        // Ambil data petugas beserta data user-nya (untuk email)
        $petugas = Petugas::with('user')->get();
        
        return response()->json([
            'success' => true,
            'data' => $petugas
        ]);
    }

    public function store(Request $request)
    {
        // 1. Validasi
        $request->validate([
            'nama' => 'required',
            'email' => 'required|email|unique:users',
            'password' => 'required|min:6',
            'kode_petugas' => 'required', // <--- Sesuai DB
            'alamat' => 'required',
            'telepon' => 'required',      // <--- Sesuai DB
        ]);

        // 2. Transaksi Database (Simpan User & Petugas sekaligus)
        $result = DB::transaction(function () use ($request) {
            
            // A. Buat Akun Login (Role: Petugas)
            $user = User::create([
                'name' => $request->nama,
                'email' => $request->email,
                'password' => Hash::make($request->password),
                'role' => 'petugas', // Role otomatis jadi petugas
            ]);

            // B. Buat Data Profil Petugas
            $petugas = Petugas::create([
                'user_id' => $user->id,
                'kode_petugas' => $request->kode_petugas, // Masukkan ke kolom kode_petugas
                'nama' => $request->nama,
                'alamat' => $request->alamat,
                'telepon' => $request->telepon,
            ]);

            return $petugas;
        });

        return response()->json([
            'message' => 'Petugas berhasil ditambahkan',
            'data' => $result
        ], 201);
    }
}