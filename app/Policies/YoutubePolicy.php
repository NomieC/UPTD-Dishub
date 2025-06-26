<?php

namespace App\Policies;

use Illuminate\Auth\Access\Response;
use App\Models\Youtube;
use App\Models\User;

class YoutubePolicy
{
    /**
     * Determine whether the user can view any models.
     */
    public function viewAny(User $user): bool
    {
        return $user->checkPermissionTo('view-any Youtube');
    }

    /**
     * Determine whether the user can view the model.
     */
    public function view(User $user, Youtube $youtube): bool
    {
        return $user->checkPermissionTo('view Youtube');
    }

    /**
     * Determine whether the user can create models.
     */
    public function create(User $user): bool
    {
        return $user->checkPermissionTo('create Youtube');
    }

    /**
     * Determine whether the user can update the model.
     */
    public function update(User $user, Youtube $youtube): bool
    {
        return $user->checkPermissionTo('update Youtube');
    }

    /**
     * Determine whether the user can delete the model.
     */
    public function delete(User $user, Youtube $youtube): bool
    {
        return $user->checkPermissionTo('delete Youtube');
    }

    /**
     * Determine whether the user can delete any models.
     */
    public function deleteAny(User $user): bool
    {
        return $user->checkPermissionTo('delete-any Youtube');
    }

    /**
     * Determine whether the user can restore the model.
     */
    public function restore(User $user, Youtube $youtube): bool
    {
        return $user->checkPermissionTo('restore Youtube');
    }

    /**
     * Determine whether the user can restore any models.
     */
    public function restoreAny(User $user): bool
    {
        return $user->checkPermissionTo('restore-any Youtube');
    }

    /**
     * Determine whether the user can replicate the model.
     */
    public function replicate(User $user, Youtube $youtube): bool
    {
        return $user->checkPermissionTo('replicate Youtube');
    }

    /**
     * Determine whether the user can reorder the models.
     */
    public function reorder(User $user): bool
    {
        return $user->checkPermissionTo('reorder Youtube');
    }

    /**
     * Determine whether the user can permanently delete the model.
     */
    public function forceDelete(User $user, Youtube $youtube): bool
    {
        return $user->checkPermissionTo('force-delete Youtube');
    }

    /**
     * Determine whether the user can permanently delete any models.
     */
    public function forceDeleteAny(User $user): bool
    {
        return $user->checkPermissionTo('force-delete-any Youtube');
    }
}
