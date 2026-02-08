<?php

namespace Database\Seeders;

use App\Models\Setting;
use Illuminate\Database\Seeder;

class SettingsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $defaultSettings = [
            'app_name' => [
                'value' => 'SaaS Starter',
                'type' => 'string',
                'description' => 'Application name displayed throughout the system'
            ],
            'app_description' => [
                'value' => 'A modern SaaS starter built with Laravel and React',
                'type' => 'string',
                'description' => 'Brief description of the application'
            ],
            'maintenance_mode' => [
                'value' => false,
                'type' => 'boolean',
                'description' => 'Enable/disable maintenance mode for the application'
            ],
            'registration_enabled' => [
                'value' => true,
                'type' => 'boolean',
                'description' => 'Allow new user registration'
            ],
            'email_verification_required' => [
                'value' => false,
                'type' => 'boolean',
                'description' => 'Require email verification for new users'
            ],
            'max_users_per_tenant' => [
                'value' => 100,
                'type' => 'integer',
                'description' => 'Maximum number of users allowed per tenant'
            ],
        ];

        foreach ($defaultSettings as $key => $config) {
            Setting::updateOrCreate(
                ['key' => $key],
                [
                    'value' => $config['value'],
                    'type' => $config['type'],
                    'description' => $config['description']
                ]
            );
        }

        $this->command->info('Default settings seeded successfully.');
    }
}
