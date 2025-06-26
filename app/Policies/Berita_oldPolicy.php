<?php

namespace App\Policies;

use Illuminate\Auth\Access\Response;
use App\Models\Berita_old;
use App\Models\User;

class Berita_oldPolicy
{
    /**
     * Determine whether the user can view any models.
     */
    public function viewAny(User $user): bool
    {
        return $user->checkPermissionTo('view-any Berita_old');
    }

    /**
     * Determine whether the user can view the model.
     */
    public function view(User $user, Berita_old $berita_old): bool
    {
        return $user->checkPermissionTo('view Berita_old');
    }

    /**
     * Determine whether the user can create models.
     */
    public function create(User $user): bool
    {
        return $user->checkPermissionTo('create Berita_old');
    }

    /**
     * Determine whether the user can update the model.
     */
    public function update(User $user, Berita_old $berita_old): bool
    {
        return $user->checkPermissionTo('update Berita_old');
    }

    /**
     * Determine whether the user can delete the model.
     */
    public function delete(User $user, Berita_old $berita_old): bool
    {
        return $user->checkPermissionTo('delete Berita_old');
    }

    /**
     * Determine whether the user can delete any models.
     */
    public function deleteAny(User $user): bool
    {
        return $user->checkPermissionTo('delete-any Berita_old');
    }

    /**
     * Determine whether the user can restore the model.
     */
    public function restore(User $user, Berita_old $berita_old): bool
    {
        return $user->checkPermissionTo('restore Berita_old');
    }

    /**
     * Determine whether the user can restore any models.
     */
    public function restoreAny(User $user): bool
    {
        return $user->checkPermissionTo('restore-any Berita_old');
    }

    /**
     * Determine whether the user can replicate the model.
     */
    public function replicate(User $user, Berita_old $berita_old): bool
    {
        return $user->checkPermissionTo('replicate Berita_old');
    }

    /**
     * Determine whether the user can reorder the models.
     */
    public function reorder(User $user): bool
    {
        return $user->checkPermissionTo('reorder Berita_old');
    }

    /**
     * Determine whether the user can permanently delete the model.
     */
    public function forceDelete(User $user, Berita_old $berita_old): bool
    {
        return $user->checkPermissionTo('force-delete Berita_old');
    }

    /**
     * Determine whether the user can permanently delete any models.
     */
    public function forceDeleteAny(User $user): bool
    {
        return $user->checkPermissionTo('force-delete-any Berita_old');
    }
}
