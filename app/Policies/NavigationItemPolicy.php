<?php

namespace App\Policies;

use Illuminate\Auth\Access\Response;
use App\Models\NavigationItem;
use App\Models\User;

class NavigationItemPolicy
{
    /**
     * Determine whether the user can view any models.
     */
    public function viewAny(User $user): bool
    {
        return $user->checkPermissionTo('view-any NavigationItem');
    }

    /**
     * Determine whether the user can view the model.
     */
    public function view(User $user, NavigationItem $navigationitem): bool
    {
        return $user->checkPermissionTo('view NavigationItem');
    }

    /**
     * Determine whether the user can create models.
     */
    public function create(User $user): bool
    {
        return $user->checkPermissionTo('create NavigationItem');
    }

    /**
     * Determine whether the user can update the model.
     */
    public function update(User $user, NavigationItem $navigationitem): bool
    {
        return $user->checkPermissionTo('update NavigationItem');
    }

    /**
     * Determine whether the user can delete the model.
     */
    public function delete(User $user, NavigationItem $navigationitem): bool
    {
        return $user->checkPermissionTo('delete NavigationItem');
    }

    /**
     * Determine whether the user can delete any models.
     */
    public function deleteAny(User $user): bool
    {
        return $user->checkPermissionTo('delete-any NavigationItem');
    }

    /**
     * Determine whether the user can restore the model.
     */
    public function restore(User $user, NavigationItem $navigationitem): bool
    {
        return $user->checkPermissionTo('restore NavigationItem');
    }

    /**
     * Determine whether the user can restore any models.
     */
    public function restoreAny(User $user): bool
    {
        return $user->checkPermissionTo('restore-any NavigationItem');
    }

    /**
     * Determine whether the user can replicate the model.
     */
    public function replicate(User $user, NavigationItem $navigationitem): bool
    {
        return $user->checkPermissionTo('replicate NavigationItem');
    }

    /**
     * Determine whether the user can reorder the models.
     */
    public function reorder(User $user): bool
    {
        return $user->checkPermissionTo('reorder NavigationItem');
    }

    /**
     * Determine whether the user can permanently delete the model.
     */
    public function forceDelete(User $user, NavigationItem $navigationitem): bool
    {
        return $user->checkPermissionTo('force-delete NavigationItem');
    }

    /**
     * Determine whether the user can permanently delete any models.
     */
    public function forceDeleteAny(User $user): bool
    {
        return $user->checkPermissionTo('force-delete-any NavigationItem');
    }
}
