<?php

namespace App\Policies;

use Illuminate\Auth\Access\Response;
use App\Models\ArticleVersion;
use App\Models\User;

class ArticleVersionPolicy
{
    /**
     * Determine whether the user can view any models.
     */
    public function viewAny(User $user): bool
    {
        return $user->checkPermissionTo('view-any ArticleVersion');
    }

    /**
     * Determine whether the user can view the model.
     */
    public function view(User $user, ArticleVersion $articleversion): bool
    {
        return $user->checkPermissionTo('view ArticleVersion');
    }

    /**
     * Determine whether the user can create models.
     */
    public function create(User $user): bool
    {
        return $user->checkPermissionTo('create ArticleVersion');
    }

    /**
     * Determine whether the user can update the model.
     */
    public function update(User $user, ArticleVersion $articleversion): bool
    {
        return $user->checkPermissionTo('update ArticleVersion');
    }

    /**
     * Determine whether the user can delete the model.
     */
    public function delete(User $user, ArticleVersion $articleversion): bool
    {
        return $user->checkPermissionTo('delete ArticleVersion');
    }

    /**
     * Determine whether the user can delete any models.
     */
    public function deleteAny(User $user): bool
    {
        return $user->checkPermissionTo('delete-any ArticleVersion');
    }

    /**
     * Determine whether the user can restore the model.
     */
    public function restore(User $user, ArticleVersion $articleversion): bool
    {
        return $user->checkPermissionTo('restore ArticleVersion');
    }

    /**
     * Determine whether the user can restore any models.
     */
    public function restoreAny(User $user): bool
    {
        return $user->checkPermissionTo('restore-any ArticleVersion');
    }

    /**
     * Determine whether the user can replicate the model.
     */
    public function replicate(User $user, ArticleVersion $articleversion): bool
    {
        return $user->checkPermissionTo('replicate ArticleVersion');
    }

    /**
     * Determine whether the user can reorder the models.
     */
    public function reorder(User $user): bool
    {
        return $user->checkPermissionTo('reorder ArticleVersion');
    }

    /**
     * Determine whether the user can permanently delete the model.
     */
    public function forceDelete(User $user, ArticleVersion $articleversion): bool
    {
        return $user->checkPermissionTo('force-delete ArticleVersion');
    }

    /**
     * Determine whether the user can permanently delete any models.
     */
    public function forceDeleteAny(User $user): bool
    {
        return $user->checkPermissionTo('force-delete-any ArticleVersion');
    }
}
