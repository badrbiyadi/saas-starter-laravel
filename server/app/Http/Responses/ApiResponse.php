<?php

namespace App\Http\Responses;

use Illuminate\Http\JsonResponse;
use Illuminate\Pagination\LengthAwarePaginator;

class ApiResponse
{
    /**
     * Create a successful API response
     */
    public static function success(
        string $message = 'Success',
        $data = null,
        array $meta = [],
        array $permissions = [],
        int $statusCode = 200
    ): JsonResponse {
        $response = [
            'success' => true,
            'message' => $message,
        ];

        if ($data !== null) {
            $response['data'] = $data;
        }

        if (!empty($meta)) {
            $response['meta'] = $meta;
        }

        if (!empty($permissions)) {
            $response['permissions'] = $permissions;
        }

        return response()->json($response, $statusCode);
    }

    /**
     * Create an error API response
     */
    public static function error(
        string $message = 'An error occurred',
        $errors = null,
        int $statusCode = 400,
        $data = null
    ): JsonResponse {
        $response = [
            'success' => false,
            'message' => $message,
        ];

        if ($errors !== null) {
            $response['errors'] = $errors;
        }

        if ($data !== null) {
            $response['data'] = $data;
        }

        return response()->json($response, $statusCode);
    }

    /**
     * Create a paginated API response
     */
    public static function paginated(
        string $message = 'Data retrieved successfully',
        LengthAwarePaginator $paginator,
        array $permissions = []
    ): JsonResponse {
        $response = [
            'success' => true,
            'message' => $message,
            'data' => $paginator->items(),
            'meta' => [
                'currentPage' => $paginator->currentPage(),
                'lastPage' => $paginator->lastPage(),
                'perPage' => $paginator->perPage(),
                'total' => $paginator->total(),
                'from' => $paginator->firstItem(),
                'to' => $paginator->lastItem(),
            ],
        ];

        if (!empty($permissions)) {
            $response['permissions'] = $permissions;
        }

        return response()->json($response);
    }

    /**
     * Create a created resource response
     */
    public static function created(
        string $message = 'Resource created successfully',
        $data = null,
        array $permissions = []
    ): JsonResponse {
        return self::success($message, $data, [], $permissions, 201);
    }

    /**
     * Create a validation error response
     */
    public static function validationError(
        $errors,
        string $message = 'Validation failed'
    ): JsonResponse {
        return self::error($message, $errors, 422);
    }

    /**
     * Create a not found response
     */
    public static function notFound(string $message = 'Resource not found'): JsonResponse
    {
        return self::error($message, null, 404);
    }

    /**
     * Create an unauthorized response
     */
    public static function unauthorized(string $message = 'Unauthorized'): JsonResponse
    {
        return self::error($message, null, 401);
    }

    /**
     * Create a forbidden response
     */
    public static function forbidden(string $message = 'Forbidden'): JsonResponse
    {
        return self::error($message, null, 403);
    }

    /**
     * Create a server error response
     */
    public static function serverError(string $message = 'Internal server error'): JsonResponse
    {
        return self::error($message, null, 500);
    }
}
