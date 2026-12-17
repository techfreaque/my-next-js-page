/**
 * Core Enums for Endpoint Types System
 *
 * Slim fork: only the enums the slim endpoint definition uses. Widget, field
 * and layout enums belong to unified-ui, which this fork does not carry.
 */

/**
 * HTTP Methods
 */
export enum Methods {
  GET = "GET",
  POST = "POST",
  PUT = "PUT",
  PATCH = "PATCH",
  DELETE = "DELETE",
}

/**
 * Error types every endpoint definition declares (all 9, titles + descriptions)
 */
export enum EndpointErrorTypes {
  VALIDATION_FAILED = "validation_failed",
  NETWORK_ERROR = "network_error",
  UNAUTHORIZED = "unauthorized",
  FORBIDDEN = "forbidden",
  NOT_FOUND = "not_found",
  SERVER_ERROR = "server_error",
  UNKNOWN_ERROR = "unknown_error",
  UNSAVED_CHANGES = "unsaved_changes",
  CONFLICT = "conflict",
}
