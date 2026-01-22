<?php

namespace App\Http\Controllers;

use App\Models\KategoriBuku;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth; // Jangan lupa import Auth

class KategoriController extends Controller
{
    // SEMUA BOLEH AKSES (Untuk dropdown filter di halaman anggota)
    public function index()
    {
        $data = KategoriBuku::all();
        return response()->json(['data' => $data]);
    }

    // === PROTEKSI FUNGSI CRUD DI BAWAH INI ===
    
    public function store(Request $request)
    {
        // Cek Role: Jika Anggota, TOLAK!
        if (Auth::user()->role === 'anggota') {
            return response()->json(['message' => 'Akses Ditolak! Anggota tidak boleh menambah kategori.'], 403);
        }

        $request->validate(['nama_kategori' => 'required|unique:kategori_buku,nama_kategori']);
        KategoriBuku::create(['nama_kategori' => $request->nama_kategori]);
        return response()->json(['message' => 'Kategori berhasil ditambahkan']);
    }

    public function update(Request $request, $id)
    {
        if (Auth::user()->role === 'anggota') {
            return response()->json(['message' => 'Akses Ditolak!'], 403);
        }

        $kategori = KategoriBuku::findOrFail($id);
        $request->validate(['nama_kategori' => 'required|unique:kategori_buku,nama_kategori,'.$id]);
        $kategori->update(['nama_kategori' => $request->nama_kategori]);
        return response()->json(['message' => 'Kategori berhasil diupdate']);
    }

    public function destroy($id)
    {
        if (Auth::user()->role === 'anggota') {
            return response()->json(['message' => 'Akses Ditolak!'], 403);
        }

        $kategori = KategoriBuku::findOrFail($id);
        $kategori->delete();
        return response()->json(['message' => 'Kategori berhasil dihapus']);
    }
}