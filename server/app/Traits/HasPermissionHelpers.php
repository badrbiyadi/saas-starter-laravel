<?php

namespace App\Traits;

use App\Enums\Permission;
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;

/**
 * Permission Helper Trait
 *
 * Provides convenient methods for checking permissions
 * using the structured permission system.
 */
trait HasPermissionHelpers
{
    use AuthorizesRequests;

    /**
     * Check if user can view users
     */
    public function canViewUsers(): bool
    {
        return auth()->user()?->can(Permission::USERS_VIEW) ?? false;
    }

    /**
     * Check if user can create users
     */
    public function canCreateUsers(): bool
    {
        return auth()->user()?->can(Permission::USERS_CREATE) ?? false;
    }

    /**
     * Check if user can edit users
     */
    public function canEditUsers(): bool
    {
        return auth()->user()?->can(Permission::USERS_EDIT) ?? false;
    }

    /**
     * Check if user can delete users
     */
    public function canDeleteUsers(): bool
    {
        return auth()->user()?->can(Permission::USERS_DELETE) ?? false;
    }

    /**
     * Check if user can assign roles
     */
    public function canAssignRoles(): bool
    {
        return auth()->user()?->can(Permission::USERS_ASSIGN_ROLES) ?? false;
    }

    /**
     * Check if user can access dashboard
     */
    public function canViewDashboard(): bool
    {
        return auth()->user()?->can(Permission::DASHBOARD_VIEW) ?? false;
    }

    /**
     * Check if user can view reports
     */
    public function canViewReports(): bool
    {
        return auth()->user()?->can(Permission::REPORTS_VIEW) ?? false;
    }

    /**
     * Check if user can manage settings
     */
    public function canManageSettings(): bool
    {
        return auth()->user()?->can(Permission::SETTINGS_EDIT) ?? false;
    }

    /**
     * Check if user has any of the given permissions
     */
    public function hasAnyPermission(array $permissions): bool
    {
        return auth()->user()?->hasAnyPermission($permissions) ?? false;
    }

    /**
     * Check if user has all of the given permissions
     */
    public function hasAllPermissions(array $permissions): bool
    {
        foreach ($permissions as $permission) {
            if (!auth()->user()?->can($permission)) {
                return false;
            }
        }
        return true;
    }

    /**
     * Authorize user for a specific permission or throw 403
     */
    public function authorizePermission(string $permission): void
    {
        $this->authorize($permission);
    }

    /**
     * Check if user is admin or super-admin
     */
    public function isAdminOrAbove(): bool
    {
        return auth()->user()?->hasAnyRole(['admin', 'super-admin']) ?? false;
    }

    /**
     * Check if user is manager or above
     */
    public function isManagerOrAbove(): bool
    {
        return auth()->user()?->hasAnyRole(['manager', 'admin', 'super-admin']) ?? false;
    }
}
