<?php

namespace App\Policies;

use Illuminate\Auth\Access\Response;
use App\Models\ArticleRevision;
use App\Models\User;

class ArticleRevisionPolicy
{
    /**
     * Determine whether the user can view any models.
     */
    public function viewAny(User $user): bool
    {
        return $user->checkPermissionTo('view-any ArticleRevision');
    }

    /**
     * Determine whether the user can view the model.
     */
    public function view(User $user, ArticleRevision $articlerevision): bool
    {
        return $user->checkPermissionTo('view ArticleRevision');
    }

    /**
     * Determine whether the user can create models.
     */
    public function create(User $user): bool
    {
        return $user->checkPermissionTo('create ArticleRevision');
    }

    /**
     * Determine whether the user can update the model.
     */
    public function update(User $user, ArticleRevision $articlerevision): bool
    {
        return $user->checkPermissionTo('update ArticleRevision');
    }

    /**
     * Determine whether the user can delete the model.
     */
    public function delete(User $user, ArticleRevision $articlerevision): bool
    {
        return $user->checkPermissionTo('delete ArticleRevision');
    }

    /**
     * Determine whether the user can delete any models.
     */
    public function deleteAny(User $user): bool
    {
        return $user->checkPermissionTo('delete-any ArticleRevision');
    }

    /**
     * Determine whether the user can restore the model.
     */
    public function restore(User $user, ArticleRevision $articlerevision): bool
    {
        return $user->checkPermissionTo('restore ArticleRevision');
    }

    /**
     * Determine whether the user can restore any models.
     */
    public function restoreAny(User $user): bool
    {
        return $user->checkPermissionTo('restore-any ArticleRevision');
    }

    /**
     * Determine whether the user can replicate the model.
     */
    public function replicate(User $user, ArticleRevision $articlerevision): bool
    {
        return $user->checkPermissionTo('replicate ArticleRevision');
    }

    /**
     * Determine whether the user can reorder the models.
     */
    public function reorder(User $user): bool
    {
        return $user->checkPermissionTo('reorder ArticleRevision');
    }

    /**
     * Determine whether the user can permanently delete the model.
     */
    public function forceDelete(User $user, ArticleRevision $articlerevision): bool
    {
        return $user->checkPermissionTo('force-delete ArticleRevision');
    }

    /**
     * Determine whether the user can permanently delete any models.
     */
    public function forceDeleteAny(User $user): bool
    {
        return $user->checkPermissionTo('force-delete-any ArticleRevision');
    }
}
