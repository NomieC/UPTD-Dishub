<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;

class SuperAdminSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $guard = 'web';

        // Create or get the Super Admin role
        $role = Role::firstOrCreate(
            ['name' => 'Super Admin'],
            ['guard_name' => $guard]
        );

        // ONLY get permissions that match the same guard
        $permissions = Permission::where('guard_name', $guard)->get();

        // Assign them
        $role->syncPermissions($permissions);

        Permission::firstOrCreate([
            'name' => 'manage roles',
            'guard_name' => 'web',
        ]);

        Permission::firstOrCreate([
            'name' => 'manage permissions',
            'guard_name' => 'web',
        ]);

        $role->givePermissionTo(['manage roles', 'manage permissions']);

        // Optionally assign to first user
        $user = User::first();
        if ($user) {
            $user->assignRole($role); // Will work because guard matches
        }
    }
}
