<?php

namespace App\Policies;

use Illuminate\Auth\Access\Response;
use App\Models\BeritaSlug;
use App\Models\User;

class BeritaSlugPolicy
{
    /**
     * Determine whether the user can view any models.
     */
    public function viewAny(User $user): bool
    {
        return $user->checkPermissionTo('view-any BeritaSlug');
    }

    /**
     * Determine whether the user can view the model.
     */
    public function view(User $user, BeritaSlug $beritaslug): bool
    {
        return $user->checkPermissionTo('view BeritaSlug');
    }

    /**
     * Determine whether the user can create models.
     */
    public function create(User $user): bool
    {
        return $user->checkPermissionTo('create BeritaSlug');
    }

    /**
     * Determine whether the user can update the model.
     */
    public function update(User $user, BeritaSlug $beritaslug): bool
    {
        return $user->checkPermissionTo('update BeritaSlug');
    }

    /**
     * Determine whether the user can delete the model.
     */
    public function delete(User $user, BeritaSlug $beritaslug): bool
    {
        return $user->checkPermissionTo('delete BeritaSlug');
    }

    /**
     * Determine whether the user can delete any models.
     */
    public function deleteAny(User $user): bool
    {
        return $user->checkPermissionTo('delete-any BeritaSlug');
    }

    /**
     * Determine whether the user can restore the model.
     */
    public function restore(User $user, BeritaSlug $beritaslug): bool
    {
        return $user->checkPermissionTo('restore BeritaSlug');
    }

    /**
     * Determine whether the user can restore any models.
     */
    public function restoreAny(User $user): bool
    {
        return $user->checkPermissionTo('restore-any BeritaSlug');
    }

    /**
     * Determine whether the user can replicate the model.
     */
    public function replicate(User $user, BeritaSlug $beritaslug): bool
    {
        return $user->checkPermissionTo('replicate BeritaSlug');
    }

    /**
     * Determine whether the user can reorder the models.
     */
    public function reorder(User $user): bool
    {
        return $user->checkPermissionTo('reorder BeritaSlug');
    }

    /**
     * Determine whether the user can permanently delete the model.
     */
    public function forceDelete(User $user, BeritaSlug $beritaslug): bool
    {
        return $user->checkPermissionTo('force-delete BeritaSlug');
    }

    /**
     * Determine whether the user can permanently delete any models.
     */
    public function forceDeleteAny(User $user): bool
    {
        return $user->checkPermissionTo('force-delete-any BeritaSlug');
    }
}
