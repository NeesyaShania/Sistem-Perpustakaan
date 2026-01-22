<?php

namespace App\Http\Controllers;

use App\Models\Buku;
use Illuminate\Http\Request;

class BukuController extends Controller
{
    // ===============================
    // GET LIST BUKU (SEMUA ROLE)
    // ===============================
    public function index()
    {
        // PERBAIKAN DI SINI:
        // Kita bungkus hasil query ke dalam array ['data' => ...]
        // Agar frontend bisa baca res.data.data
        
        $buku = Buku::with('kategori_buku')->get();

        return response()->json([
            'data' => $buku
        ]);
    }

    // ===============================
    // CREATE BUKU (ADMIN & PETUGAS)
    // ===============================
    public function store(Request $request)
    {
        $validated = $request->validate([
            'kategori_id' => 'required|integer',
            'kode_buku' => 'required|unique:bukus,kode_buku',
            'judul' => 'required',
            'pengarang' => 'required',
            'penerbit' => 'required',
            'tahun_terbit' => 'required|digits:4',
            'stok' => 'required|integer|min:0'
        ]);

        $buku = Buku::create([
            'kategori_id'  => $request->kategori_id,
            'kode_buku'    => $request->kode_buku,
            'judul'        => $request->judul,
            'pengarang'    => $request->pengarang,
            'penerbit'     => $request->penerbit,
            'tahun_terbit' => $request->tahun_terbit,
            'stok'         => $request->stok,
            'status'       => 'Tersedia'
        ]);

        return response()->json([
            'message' => 'Buku berhasil ditambahkan',
            'data' => $buku
        ], 201);
    }

    // ===============================
    // UPDATE BUKU (ADMIN&PETUGAS)
    // ===============================
    public function update(Request $request, $id)
    {
        $buku = Buku::findOrFail($id);

        $validated = $request->validate([
            'kategori_id'  => 'required|exists:kategori_buku,id',
            'judul'        => 'required',
            'pengarang'    => 'required',
            'penerbit'     => 'required',
            'tahun_terbit' => 'required|digits:4',
            'stok'         => 'required|integer|min:0',
        ]);

        $buku->update($validated);

        return response()->json([
            'message' => 'Buku berhasil diperbarui',
            'data' => $buku
        ]);
    }

    // ===============================
    // DELETE BUKU
    // ===============================
    public function destroy($id)
    {
        $buku = Buku::findOrFail($id);

        if ($buku->status === 'Dipinjam') {
            return response()->json([
                'message' => 'Buku sedang dipinjam'
            ], 400);
        }

        $buku->delete();

        return response()->json([
            'message' => 'Buku berhasil dihapus'
        ]);
    }
}