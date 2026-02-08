<?php

namespace App\Enums;

/**
 * Application Permissions Enum
 * 
 * Defines all available permissions in a structured format
 * using dot notation for hierarchical organization.
 */
class Permission
{
    // User Management Permissions
    public const USERS_VIEW = 'users.view';
    public const USERS_CREATE = 'users.create';
    public const USERS_EDIT = 'users.edit';
    public const USERS_DELETE = 'users.delete';
    public const USERS_ASSIGN_ROLES = 'users.assign-roles';
    
    // Role Management Permissions
    public const ROLES_VIEW = 'roles.view';
    public const ROLES_CREATE = 'roles.create';
    public const ROLES_EDIT = 'roles.edit';
    public const ROLES_DELETE = 'roles.delete';
    
    // Dashboard & Analytics Permissions
    public const DASHBOARD_VIEW = 'dashboard.view';
    public const REPORTS_VIEW = 'reports.view';
    public const REPORTS_EXPORT = 'reports.export';
    
    // Settings & Configuration Permissions
    public const SETTINGS_VIEW = 'settings.view';
    public const SETTINGS_EDIT = 'settings.edit';
    public const SETTINGS_DELETE = 'settings.delete';
    
    // Tenant Management Permissions (for multi-tenancy)
    public const TENANTS_VIEW = 'tenants.view';
    public const TENANTS_CREATE = 'tenants.create';
    public const TENANTS_EDIT = 'tenants.edit';
    public const TENANTS_DELETE = 'tenants.delete';
    public const TENANTS_MANAGE_USERS = 'tenants.manage-users';
    
    /**
     * Get all permissions as array
     */
    public static function all(): array
    {
        return [
            // Users
            self::USERS_VIEW,
            self::USERS_CREATE,
            self::USERS_EDIT,
            self::USERS_DELETE,
            self::USERS_ASSIGN_ROLES,
            
            // Roles
            self::ROLES_VIEW,
            self::ROLES_CREATE,
            self::ROLES_EDIT,
            self::ROLES_DELETE,
            
            // Dashboard
            self::DASHBOARD_VIEW,
            self::REPORTS_VIEW,
            self::REPORTS_EXPORT,
            
            // Settings
            self::SETTINGS_VIEW,
            self::SETTINGS_EDIT,
            self::SETTINGS_DELETE,
            
            // Tenants
            self::TENANTS_VIEW,
            self::TENANTS_CREATE,
            self::TENANTS_EDIT,
            self::TENANTS_DELETE,
            self::TENANTS_MANAGE_USERS,
        ];
    }
    
    /**
     * Get permissions grouped by category
     */
    public static function grouped(): array
    {
        return [
            'users' => [
                self::USERS_VIEW,
                self::USERS_CREATE,
                self::USERS_EDIT,
                self::USERS_DELETE,
                self::USERS_ASSIGN_ROLES,
            ],
            'roles' => [
                self::ROLES_VIEW,
                self::ROLES_CREATE,
                self::ROLES_EDIT,
                self::ROLES_DELETE,
            ],
            'dashboard' => [
                self::DASHBOARD_VIEW,
                self::REPORTS_VIEW,
                self::REPORTS_EXPORT,
            ],
            'settings' => [
                self::SETTINGS_VIEW,
                self::SETTINGS_EDIT,
                self::SETTINGS_DELETE,
            ],
            'tenants' => [
                self::TENANTS_VIEW,
                self::TENANTS_CREATE,
                self::TENANTS_EDIT,
                self::TENANTS_DELETE,
                self::TENANTS_MANAGE_USERS,
            ],
        ];
    }
    
    /**
     * Get admin-level permissions
     */
    public static function adminPermissions(): array
    {
        return [
            self::USERS_VIEW,
            self::USERS_CREATE,
            self::USERS_EDIT,
            self::USERS_DELETE,
            self::USERS_ASSIGN_ROLES,
            self::ROLES_VIEW,
            self::DASHBOARD_VIEW,
            self::REPORTS_VIEW,
            self::REPORTS_EXPORT,
            self::SETTINGS_VIEW,
            self::SETTINGS_EDIT,
        ];
    }
    
    /**
     * Get manager-level permissions
     */
    public static function managerPermissions(): array
    {
        return [
            self::USERS_VIEW,
            self::USERS_EDIT,
            self::DASHBOARD_VIEW,
            self::REPORTS_VIEW,
        ];
    }
    
    /**
     * Get member-level permissions
     */
    public static function memberPermissions(): array
    {
        return [
            self::DASHBOARD_VIEW,
        ];
    }
}