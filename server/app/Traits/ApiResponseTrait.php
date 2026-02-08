<?php

namespace App\Traits;

use App\Http\Responses\ApiResponse;
use App\Traits\HasPermissionHelpers;
use Illuminate\Http\JsonResponse;
use Illuminate\Pagination\LengthAwarePaginator;

trait ApiResponseTrait
{
    use HasPermissionHelpers;

    /**
     * Return success response with auto-generated permissions
     */
    protected function successResponse(
        string $message = 'Success',
        $data = null,
        array $meta = [],
        array $additionalPermissions = [],
        int $statusCode = 200
    ): JsonResponse {
        $permissions = array_merge($this->getContextPermissions(), $additionalPermissions);

        return ApiResponse::success($message, $data, $meta, $permissions, $statusCode);
    }

    /**
     * Return paginated response with auto-generated permissions
     */
    protected function paginatedResponse(
        string $message = 'Data retrieved successfully',
        LengthAwarePaginator $paginator,
        array $additionalPermissions = []
    ): JsonResponse {
        $permissions = array_merge($this->getContextPermissions(), $additionalPermissions);

        return ApiResponse::paginated($message, $paginator, $permissions);
    }

    /**
     * Return created response with auto-generated permissions
     */
    protected function createdResponse(
        string $message = 'Resource created successfully',
        $data = null,
        array $additionalPermissions = []
    ): JsonResponse {
        $permissions = array_merge($this->getContextPermissions(), $additionalPermissions);

        return ApiResponse::created($message, $data, $permissions);
    }

    /**
     * Return error response
     */
    protected function errorResponse(
        string $message = 'An error occurred',
        $errors = null,
        int $statusCode = 400,
        $data = null
    ): JsonResponse {
        return ApiResponse::error($message, $errors, $statusCode, $data);
    }

    /**
     * Return validation error response
     */
    protected function validationErrorResponse(
        $errors,
        string $message = 'Validation failed'
    ): JsonResponse {
        return ApiResponse::validationError($errors, $message);
    }

    /**
     * Return not found response
     */
    protected function notFoundResponse(string $message = 'Resource not found'): JsonResponse
    {
        return ApiResponse::notFound($message);
    }

    /**
     * Return unauthorized response
     */
    protected function unauthorizedResponse(string $message = 'Unauthorized'): JsonResponse
    {
        return ApiResponse::unauthorized($message);
    }

    /**
     * Return forbidden response
     */
    protected function forbiddenResponse(string $message = 'Insufficient permissions'): JsonResponse
    {
        return ApiResponse::forbidden($message);
    }

    /**
     * Get context-specific permissions based on the controller
     */
    protected function getContextPermissions(): array
    {
        // Override this method in specific controllers to return relevant permissions
        return [];
    }

    // Shorter alias methods for better readability

    /**
     * Alias for successResponse
     */
    protected function success(
        string $message = 'Success',
        $data = null,
        array $meta = [],
        array $additionalPermissions = [],
        int $statusCode = 200
    ): JsonResponse {
        return $this->successResponse($message, $data, $meta, $additionalPermissions, $statusCode);
    }

    /**
     * Alias for paginatedResponse
     */
    protected function paginated(
        string $message = 'Data retrieved successfully',
        LengthAwarePaginator $paginator,
        array $additionalPermissions = []
    ): JsonResponse {
        return $this->paginatedResponse($message, $paginator, $additionalPermissions);
    }

    /**
     * Alias for createdResponse
     */
    protected function created(
        string $message = 'Resource created successfully',
        $data = null,
        array $additionalPermissions = []
    ): JsonResponse {
        return $this->createdResponse($message, $data, $additionalPermissions);
    }

    /**
     * Alias for errorResponse
     */
    protected function error(
        string $message = 'An error occurred',
        $errors = null,
        int $statusCode = 400,
        $data = null
    ): JsonResponse {
        return $this->errorResponse($message, $errors, $statusCode, $data);
    }

    /**
     * Alias for validationErrorResponse
     */
    protected function validationError(
        $errors,
        string $message = 'Validation failed'
    ): JsonResponse {
        return $this->validationErrorResponse($errors, $message);
    }

    /**
     * Alias for notFoundResponse
     */
    protected function notFound(string $message = 'Resource not found'): JsonResponse
    {
        return $this->notFoundResponse($message);
    }

    /**
     * Alias for unauthorizedResponse
     */
    protected function unauthorized(string $message = 'Unauthorized'): JsonResponse
    {
        return $this->unauthorizedResponse($message);
    }

    /**
     * Alias for forbiddenResponse
     */
    protected function forbidden(string $message = 'Insufficient permissions'): JsonResponse
    {
        return $this->forbiddenResponse($message);
    }
}
