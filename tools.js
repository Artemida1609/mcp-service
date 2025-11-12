/**
 * MCP tool definitions and descriptions
 */

import {
  getEntitySchema,
  createEntitySchema,
  updateEntitySchema,
  deleteEntitySchema,
  getReferenceSchema,
  loginSchema,
  refreshTokenSchema
} from "./schemas.js";

export const tools = [
  {
    name: "get_entity",
    description: "Retrieve a specific entity by ID and type from the external platform",
    inputSchema: getEntitySchema
  },
  {
    name: "create_entity",
    description: "Create a new entity in the external platform",
    inputSchema: createEntitySchema
  },
  {
    name: "update_entity",
    description: "Update an existing entity in the external platform",
    inputSchema: updateEntitySchema
  },
  {
    name: "delete_entity",
    description: "Delete an entity from the external platform",
    inputSchema: deleteEntitySchema
  },
  {
    name: "get_reference",
    description: "Fetch reference data (statuses, priorities, categories, etc.) from the external platform",
    inputSchema: getReferenceSchema
  },
  {
    name: "login",
    description: "Authenticate with the external platform using username and password. Returns an API token that can be used for subsequent requests.",
    inputSchema: loginSchema
  },
  {
    name: "refresh_token",
    description: "Refresh an expired access token using a refresh token",
    inputSchema: refreshTokenSchema
  }
];

