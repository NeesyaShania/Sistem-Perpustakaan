<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StorePeminjamanRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'anggota_id' => 'required|exists:users,id',
            'petugas_id' => 'nullable',
            'buku_id'    => 'required|exists:bukus,id',
            'jumlah'     => 'required|integer|min:1',
        ];
    }
}
