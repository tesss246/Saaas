<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\ServiceController;

Route::get('/api', function (Request $request) {
    return response()->json([
        'message' => 'Welcome to SaaS Hosting Platform API',
        'version' => '1.0.0'
    ]);
});

// Public routes
Route::prefix('api')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);
    
    // Products (public viewing)
    Route::get('/products', [ProductController::class, 'index']);
    Route::get('/products/{id}', [ProductController::class, 'show']);
    Route::get('/products/type/{type}', [ProductController::class, 'getByType']);
});

// Protected routes
Route::prefix('api')->middleware('auth:sanctum')->group(function () {
    // Auth
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'user']);
    
    // Orders
    Route::apiResource('/orders', OrderController::class);
    
    // Services
    Route::get('/services', [ServiceController::class, 'index']);
    Route::get('/services/{id}', [ServiceController::class, 'show']);
    Route::get('/services/{id}/vpn-credentials', [ServiceController::class, 'vpnCredentials']);
    Route::get('/services/{id}/hosting-details', [ServiceController::class, 'hostingDetails']);
    Route::get('/services/{id}/vps-details', [ServiceController::class, 'vpsDetails']);
});
