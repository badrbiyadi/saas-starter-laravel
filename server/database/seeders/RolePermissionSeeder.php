<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\PermissionRegistrar;
use App\Enums\Permission as PermissionEnum;

class RolePermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Reset cached roles and permissions
        app()[PermissionRegistrar::class]->forgetCachedPermissions();

// Create permissions with structured dot notation
        $permissions = PermissionEnum::all();
        foreach ($permissions as $permission) {
            Permission::create(['name' => $permission]);
        }

        // Create roles and assign permissions

        // Super Admin role (has all permissions)
        $superAdminRole = Role::create(['name' => 'super-admin']);
        $superAdminRole->givePermissionTo(Permission::all());

        // Admin role (can manage users and roles within tenant)
        $adminRole = Role::create(['name' => 'admin']);
        $adminRole->givePermissionTo(PermissionEnum::adminPermissions());
        $managerRole = Role::create(['name' => 'manager']);
        $managerRole->givePermissionTo(PermissionEnum::managerPermissions());

        // Member role (basic access)
        $memberRole = Role::create(['name' => 'member']);
        $memberRole->givePermissionTo(PermissionEnum::memberPermissions());

        $this->command->info('Roles and permissions seeded successfully.');
    }
}
