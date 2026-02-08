<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;

class ShowUserPermissions extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'user:show-permissions {email}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Show user roles and permissions';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $email = $this->argument('email');

        $user = User::where('email', $email)->first();
        if (!$user) {
            $this->error("User with email {$email} not found.");
            return 1;
        }

        $this->info("User: {$user->name} ({$user->email})");
        $this->info("Roles: " . $user->roles->pluck('name')->implode(', '));

        $permissions = $user->getAllPermissions()->pluck('name')->toArray();
        $this->info("Permissions: " . implode(', ', $permissions));

        return 0;
    }
}
