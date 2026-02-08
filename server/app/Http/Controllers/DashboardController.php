<?php

namespace App\Http\Controllers;

use App\Traits\ApiResponseTrait;
use App\Enums\Permission;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    use ApiResponseTrait;

    /**
     * Get dashboard data
     */
    public function index(): JsonResponse
    {
        $this->authorizePermission(Permission::DASHBOARD_VIEW);

        // Get real statistics from the database
        $userCount = User::count();
        $adminCount = User::role('admin')->count();
        $managerCount = User::role('manager')->count();
        $memberCount = User::role('member')->count();
        $recentUsers = User::latest()->take(5)->get(['id', 'name', 'email', 'created_at']);

        $dashboardData = [
            'statistics' => [
                'totalUsers' => $userCount,
                'adminUsers' => $adminCount,
                'managerUsers' => $managerCount,
                'memberUsers' => $memberCount,
            ],
            'recentUsers' => $recentUsers,
            'userActivity' => [
                'lastLogin' => auth()->user()->updated_at ?? 'Unknown',
                'currentUser' => auth()->user()->name,
                'role' => auth()->user()->roles->pluck('name')->first() ?? 'No role',
            ]
        ];

        return $this->successResponse('Dashboard data retrieved successfully', $dashboardData);
    }

    /**
     * Get context-specific permissions for dashboard
     */
    protected function getContextPermissions(): array
    {
        return [
            'canViewUsers' => $this->canViewUsers(),
            'canCreateUsers' => $this->canCreateUsers(),
            'canViewReports' => $this->canViewReports(),
            'canManageSettings' => $this->canManageSettings(),
        ];
    }
}
