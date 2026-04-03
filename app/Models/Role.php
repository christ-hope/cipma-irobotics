<?php

namespace App\Models;

use App\Concerns\HasUuid;
use Spatie\Permission\Models\Role as SpatieRole;

/**
 * @mixin IdeHelperRole
 */
class Role extends SpatieRole
{
    use HasUuid;
}
