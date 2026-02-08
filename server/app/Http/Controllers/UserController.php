<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Traits\ApiResponseTrait;
use App\Enums\Permission;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use Spatie\Permission\Models\Role;

class UserController extends Controller
{
    use ApiResponseTrait;

    /**
     * Display a listing of users
     */
    public function index(Request $request): JsonResponse
    {
        $this->authorizePermission(Permission::USERS_VIEW);

        $perPage = $request->get('per_page', 15);
        $search = $request->get('search');

        $query = User::with(['roles:id,name']);

        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%");
            });
        }

        $users = $query->paginate($perPage);

        return $this->paginatedResponse('Users retrieved successfully', $users);
    }

    /**
     * Store a newly created user
     */
    public function store(Request $request): JsonResponse
    {
        $this->authorizePermission(Permission::USERS_CREATE);

        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8|confirmed',
            'role' => 'sometimes|string|exists:roles,name',
        ]);

        if ($validator->fails()) {
            return $this->validationError($validator->errors());
        }

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
        ]);

        // Assign role if provided, otherwise default to 'member'
        $role = $request->get('role', 'member');
        if (Role::where('name', $role)->exists()) {
            $user->assignRole($role);
        }

        $user->load('roles');

        return $this->createdResponse('User created successfully', $user);
    }

    /**
     * Display the specified user
     */
    public function show(User $user): JsonResponse
    {
        $this->authorizePermission(Permission::USERS_VIEW);

        $user->load(['roles:id,name', 'permissions:id,name']);

        return $this->successResponse('User retrieved successfully', $user);
    }

    /**
     * Update the specified user
     */
    public function update(Request $request, User $user): JsonResponse
    {
        $this->authorizePermission(Permission::USERS_EDIT);

        $validator = Validator::make($request->all(), [
            'name' => 'sometimes|string|max:255',
            'email' => 'sometimes|string|email|max:255|unique:users,email,' . $user->id,
            'password' => 'sometimes|string|min:8|confirmed',
        ]);

        if ($validator->fails()) {
            return $this->validationError($validator->errors());
        }

        $updateData = $request->only(['name', 'email']);

        if ($request->filled('password')) {
            $updateData['password'] = Hash::make($request->password);
        }

        $user->update($updateData);
        $user->load('roles');

        return $this->successResponse('User updated successfully', $user);
    }

    /**
     * Remove the specified user
     */
    public function destroy(User $user): JsonResponse
    {
        $this->authorizePermission(Permission::USERS_DELETE);

        // Prevent user from deleting themselves
        if ($user->id === auth()->id()) {
            return $this->error('You cannot delete your own account', null, 422);
        }

        // Prevent deletion of super-admin users (optional safety check)
        if ($user->hasRole('super-admin')) {
            return $this->error('Super admin users cannot be deleted', null, 422);
        }

        $userName = $user->name;
        $user->delete();

        return $this->successResponse("User '{$userName}' deleted successfully");
    }

    /**
     * Assign role to user
     */
    public function assignRole(Request $request, User $user): JsonResponse
    {
        $this->authorizePermission(Permission::USERS_ASSIGN_ROLES);

        $validator = Validator::make($request->all(), [
            'role' => 'required|string|exists:roles,name',
        ]);

        if ($validator->fails()) {
            return $this->validationError($validator->errors());
        }

        $roleName = $request->role;

        // Prevent assigning super-admin role unless current user is super-admin
        if ($roleName === 'super-admin' && !auth()->user()->hasRole('super-admin')) {
            return $this->forbiddenResponse('Only super-admin can assign super-admin role');
        }

        $user->syncRoles([$roleName]);
        $user->load('roles');

        return $this->successResponse("Role '{$roleName}' assigned to user '{$user->name}' successfully", $user);
    }

    /**
     * Remove role from user
     */
    public function removeRole(Request $request, User $user): JsonResponse
    {
        $this->authorizePermission(Permission::USERS_ASSIGN_ROLES);

        $validator = Validator::make($request->all(), [
            'role' => 'required|string|exists:roles,name',
        ]);

        if ($validator->fails()) {
            return $this->validationError($validator->errors());
        }

        $roleName = $request->role;
        $user->removeRole($roleName);
        $user->load('roles');

        return $this->successResponse("Role '{$roleName}' removed from user '{$user->name}' successfully", $user);
    }

    /**
     * Get context-specific permissions for user management
     */
    protected function getContextPermissions(): array
    {
        return [
            'canCreate' => $this->canCreateUsers(),
            'canEdit' => $this->canEditUsers(),
            'canDelete' => $this->canDeleteUsers(),
            'canAssignRoles' => $this->canAssignRoles(),
        ];
    }
}
