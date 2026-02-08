<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\SettingsController;

// Auth routes (no authentication required)
Route::post('/auth/register', [AuthController::class, 'register']);
Route::post('/auth/login', [AuthController::class, 'login']);

// Protected routes (require authentication)
Route::middleware('auth:sanctum')->group(function () {
    // Basic user routes
    Route::get('/user', function (Request $request) {
        return $request->user()->load('roles.permissions');
    });
    Route::post('/auth/logout', [AuthController::class, 'logout']);

    // Dashboard access (requires dashboard.view permission)
    Route::get('/dashboard', [DashboardController::class, 'index']);

// User management routes
    Route::apiResource('users', UserController::class);

    // Additional user management endpoints
    Route::post('/users/{user}/assign-role', [UserController::class, 'assignRole']);
    Route::delete('/users/{user}/remove-role', [UserController::class, 'removeRole']);

// Settings management
    Route::get('/settings', [SettingsController::class, 'index']);
    Route::get('/settings/{key}', [SettingsController::class, 'show']);
    Route::put('/settings', [SettingsController::class, 'update']);
    Route::post('/settings/reset', [SettingsController::class, 'reset']);

    // Super admin only routes (role-based, not permission-based for system access)
    Route::middleware('role:super-admin')->group(function () {
        Route::get('/admin/system', function () {
            return response()->json([
                'message' => 'System admin panel',
                'data' => [
                    'server_status' => 'healthy',
                    'cache_status' => 'enabled',
                    'queue_status' => 'running'
                ]
            ]);
        });
    });
});
