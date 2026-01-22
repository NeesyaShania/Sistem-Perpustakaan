<?php

use Illuminate\Support\Facades\Route;

Route::get('/login', function () {
    return response()->json([
        'message' => 'Silakan login melalui API'
    ], 401);
})->name('login');
