<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        $teams = config('permission.teams', false);
        $tableNames = config('permission.table_names', []);
        $columnNames = config('permission.column_names', []);

        $pivotRole       = $columnNames['role_pivot_key']       ?? 'role_id';
        $pivotPermission = $columnNames['permission_pivot_key'] ?? 'permission_id';
        $modelMorphKey   = $columnNames['model_morph_key']      ?? 'model_id';
        $teamForeignKey  = $columnNames['team_foreign_key']     ?? 'team_id';

        throw_if(empty($tableNames), \Exception::class, 'Error: config/permission.php not loaded. Run [php artisan config:clear] and try again.');
        throw_if($teams && empty($teamForeignKey), \Exception::class, 'Error: team_foreign_key missing in config/permission.php.');

        // ───────────────────────────────────────────────
        // Permissions table – UUID primary key
        // ───────────────────────────────────────────────
        Schema::create($tableNames['permissions'], function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('name');
            $table->string('guard_name');
            $table->timestamps();

            $table->unique(['name', 'guard_name']);
        });

        // ───────────────────────────────────────────────
        // Roles table – UUID primary key
        // ───────────────────────────────────────────────
        Schema::create($tableNames['roles'], function (Blueprint $table) use ($teams, $teamForeignKey) {
            $table->uuid('id')->primary();

            if ($teams) {
                $table->uuid($teamForeignKey)->nullable()->index();
            }

            $table->string('name');
            $table->string('guard_name');
            $table->timestamps();

            if ($teams) {
                $table->unique([$teamForeignKey, 'name', 'guard_name']);
            } else {
                $table->unique(['name', 'guard_name']);
            }
        });

        // ───────────────────────────────────────────────
        // model_has_permissions – UUID foreign keys
        // ───────────────────────────────────────────────
        Schema::create($tableNames['model_has_permissions'], function (Blueprint $table) use ($tableNames, $pivotPermission, $modelMorphKey, $teams, $teamForeignKey) {
            $table->uuid($pivotPermission);                         
            $table->string('model_type');
            $table->uuid($modelMorphKey);                           
            $table->index([$modelMorphKey, 'model_type']);

            $table->foreign($pivotPermission)
                ->references('id')
                ->on($tableNames['permissions'])
                ->onDelete('cascade');

            if ($teams) {
                $table->uuid($teamForeignKey)->nullable()->index();
                $table->primary([$teamForeignKey, $pivotPermission, $modelMorphKey, 'model_type']);
            } else {
                $table->primary([$pivotPermission, $modelMorphKey, 'model_type']);
            }
        });

        // ───────────────────────────────────────────────
        // model_has_roles – UUID foreign keys (this fixes your error)
        // ───────────────────────────────────────────────
        Schema::create($tableNames['model_has_roles'], function (Blueprint $table) use ($tableNames, $pivotRole, $modelMorphKey, $teams, $teamForeignKey) {
            $table->uuid($pivotRole);                            
            $table->string('model_type');
            $table->uuid($modelMorphKey);                           
            $table->index([$modelMorphKey, 'model_type']);

            $table->foreign($pivotRole)
                ->references('id')
                ->on($tableNames['roles'])
                ->onDelete('cascade');

            if ($teams) {
                $table->uuid($teamForeignKey)->nullable()->index();
                $table->primary([$teamForeignKey, $pivotRole, $modelMorphKey, 'model_type']);
            } else {
                $table->primary([$pivotRole, $modelMorphKey, 'model_type']);
            }
        });

        // ───────────────────────────────────────────────
        // role_has_permissions – UUID foreign keys
        // ───────────────────────────────────────────────
        Schema::create($tableNames['role_has_permissions'], function (Blueprint $table) use ($tableNames, $pivotRole, $pivotPermission) {
            $table->uuid($pivotPermission);
            $table->uuid($pivotRole);

            $table->foreign($pivotPermission)
                ->references('id')
                ->on($tableNames['permissions'])
                ->onDelete('cascade');

            $table->foreign($pivotRole)
                ->references('id')
                ->on($tableNames['roles'])
                ->onDelete('cascade');

            $table->primary([$pivotPermission, $pivotRole]);
        });

        // Clear Spatie permission cache
        app('cache')
            ->store(config('permission.cache.store') !== 'default' ? config('permission.cache.store') : null)
            ->forget(config('permission.cache.key'));
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        $tableNames = config('permission.table_names', []);

        Schema::dropIfExists($tableNames['role_has_permissions'] ?? 'role_has_permissions');
        Schema::dropIfExists($tableNames['model_has_roles']     ?? 'model_has_roles');
        Schema::dropIfExists($tableNames['model_has_permissions'] ?? 'model_has_permissions');
        Schema::dropIfExists($tableNames['roles']              ?? 'roles');
        Schema::dropIfExists($tableNames['permissions']        ?? 'permissions');
    }
};