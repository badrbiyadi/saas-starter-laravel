<?php

namespace App\Http\Controllers;

use App\Models\Setting;
use App\Traits\ApiResponseTrait;
use App\Enums\Permission;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SettingsController extends Controller
{
    use ApiResponseTrait;

    /**
     * Get application settings
     */
    public function index(): JsonResponse
    {
        $this->authorizePermission(Permission::SETTINGS_VIEW);

        $settingKeys = [
            'app_name',
            'app_description',
            'maintenance_mode',
            'registration_enabled',
            'email_verification_required',
            'max_users_per_tenant',
        ];

        $settings = Setting::getMany($settingKeys);

        // Set defaults for missing settings
        $defaults = [
            'app_name' => 'SaaS Starter',
            'app_description' => 'A modern SaaS starter built with Laravel and React',
            'maintenance_mode' => false,
            'registration_enabled' => true,
            'email_verification_required' => false,
            'max_users_per_tenant' => 100,
        ];

        foreach ($defaults as $key => $default) {
            if ($settings[$key] === null) {
                $settings[$key] = $default;
            }
        }

        return $this->success(
            'Settings retrieved successfully',
            $settings,
            [],
            ['canEdit' => $this->canManageSettings()]
        );
    }

    /**
     * Update application settings
     */
    public function update(Request $request): JsonResponse
    {
        $this->authorizePermission(Permission::SETTINGS_EDIT);

        $validator = Validator::make($request->all(), [
            'app_name' => 'sometimes|string|max:255',
            'app_description' => 'sometimes|string|max:500',
            'maintenance_mode' => 'sometimes|boolean',
            'registration_enabled' => 'sometimes|boolean',
            'email_verification_required' => 'sometimes|boolean',
            'max_users_per_tenant' => 'sometimes|integer|min:1|max:10000',
        ]);

        if ($validator->fails()) {
            return $this->validationError($validator->errors());
        }

        $updated = [];
        $allowedSettings = [
            'app_name' => 'string',
            'app_description' => 'string',
            'maintenance_mode' => 'boolean',
            'registration_enabled' => 'boolean',
            'email_verification_required' => 'boolean',
            'max_users_per_tenant' => 'integer',
        ];

        foreach ($allowedSettings as $key => $type) {
            if ($request->has($key)) {
                $value = $request->get($key);
                $description = $this->getSettingDescription($key);

                Setting::set($key, $value, $type, $description);
                $updated[$key] = $value;
            }
        }

        return $this->success('Settings updated successfully', $updated);
    }

    /**
     * Get a specific setting
     */
    public function show(string $key): JsonResponse
    {
        $this->authorizePermission(Permission::SETTINGS_VIEW);

        $setting = Setting::where('key', $key)->first();

        if (!$setting) {
            return $this->error('Setting not found', null, 404);
        }

        return $this->success(
            'Setting retrieved successfully',
            [
                'key' => $setting->key,
                'value' => $setting->value,
                'type' => $setting->type,
                'description' => $setting->description,
            ]
        );
    }

    /**
     * Reset settings to defaults
     */
    public function reset(): JsonResponse
    {
        $this->authorizePermission(Permission::SETTINGS_DELETE);

        Setting::truncate();

        // Re-create default settings
        $defaults = [
            'app_name' => ['value' => 'SaaS Starter', 'type' => 'string'],
            'app_description' => ['value' => 'A modern SaaS starter built with Laravel and React', 'type' => 'string'],
            'maintenance_mode' => ['value' => false, 'type' => 'boolean'],
            'registration_enabled' => ['value' => true, 'type' => 'boolean'],
            'email_verification_required' => ['value' => false, 'type' => 'boolean'],
            'max_users_per_tenant' => ['value' => 100, 'type' => 'integer'],
        ];

        foreach ($defaults as $key => $config) {
            Setting::set($key, $config['value'], $config['type'], $this->getSettingDescription($key));
        }

        return $this->success('Settings reset to defaults successfully');
    }

    /**
     * Get setting description
     */
    private function getSettingDescription(string $key): string
    {
        $descriptions = [
            'app_name' => 'Application name displayed throughout the system',
            'app_description' => 'Brief description of the application',
            'maintenance_mode' => 'Enable/disable maintenance mode for the application',
            'registration_enabled' => 'Allow new user registration',
            'email_verification_required' => 'Require email verification for new users',
            'max_users_per_tenant' => 'Maximum number of users allowed per tenant',
        ];

        return $descriptions[$key] ?? 'System setting';
    }
}
