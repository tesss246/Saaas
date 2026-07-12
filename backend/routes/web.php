<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
*/

Route::get('/', function () {
    return view('welcome');
});

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

Route::prefix('api')->group(function () {
    Route::get('/products', function () {
        return response()->json([
            [
                'id' => 1,
                'name' => 'VPN Premium',
                'type' => 'vpn',
                'price' => 50000,
                'description' => 'Akses VPN cepat dan aman'
            ],
            [
                'id' => 2,
                'name' => 'Web Hosting Basic',
                'type' => 'hosting',
                'price' => 25000,
                'description' => 'Hosting website untuk pemula'
            ],
            [
                'id' => 3,
                'name' => 'VPS Cloud',
                'type' => 'vps',
                'price' => 150000,
                'description' => 'Server virtual private cloud'
            ]
        ]);
    });
});
