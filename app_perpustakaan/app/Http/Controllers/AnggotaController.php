<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Anggota;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;

class AnggotaController extends Controller
{
    public function index()
    {
        // Ambil data anggota beserta data user-nya
        $anggota = Anggota::with('user')->get();
        
        return response()->json([
            'success' => true,
            'data' => $anggota
        ]);
    }

    public function store(Request $request)
    {
        // 1. Validasi
        $request->validate([
            'nama' => 'required',
            'email' => 'required|email|unique:users',
            'password' => 'required|min:6',
            'kode_anggota' => 'required', // Sesuaikan dengan DB
            'alamat' => 'required',
            'telepon' => 'required',      // Sesuaikan dengan DB
        ]);

        // 2. Transaksi Database
        $result = DB::transaction(function () use ($request) {
            
            // A. Buat Akun di tabel Users
            $user = User::create([
                'name' => $request->nama,
                'email' => $request->email,
                'password' => Hash::make($request->password),
                'role' => 'anggota',
            ]);

            // B. Buat Data di tabel Anggota (Sesuai kolom di Gambar)
            $anggota = Anggota::create([
                'user_id' => $user->id,
                'kode_anggota' => $request->kode_anggota, // Bukan nis
                'nama' => $request->nama, // Isi juga nama di tabel anggota
                'alamat' => $request->alamat,
                'telepon' => $request->telepon, // Bukan no_hp
                'status' => 'aktif', // Kita set default aktif
            ]);

            return $anggota;
        });

        return response()->json([
            'message' => 'Berhasil',
            'data' => $result
        ], 201);
    }
    
    // ... method destroy dll ...
    public function destroy($id)
    {
        $anggota = Anggota::findOrFail($id);
        // Hapus usernya juga biar bersih
        $user = User::find($anggota->user_id);
        
        $anggota->delete();
        if($user) $user->delete();

        return response()->json(['message' => 'Dihapus']);
    }
}