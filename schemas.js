/**
 * Input schemas for MCP tools
 */

export const getEntitySchema = {
  type: "object",
  properties: {
    entityId: {
      type: "string",
      description: "The unique identifier of the entity to retrieve"
    },
    entityType: {
      type: "string",
      description: "The type of entity (e.g., 'user', 'project', 'task')",
      enum: ["user", "project", "task", "document"]
    }
  },
  required: ["entityId", "entityType"]
};

export const createEntitySchema = {
  type: "object",
  properties: {
    entityType: {
      type: "string",
      description: "The type of entity to create",
      enum: ["user", "project", "task", "document"]
    },
    data: {
      type: "object",
      description: "The entity data to create",
      additionalProperties: true
    }
  },
  required: ["entityType", "data"]
};

export const updateEntitySchema = {
  type: "object",
  properties: {
    entityId: {
      type: "string",
      description: "The unique identifier of the entity to update"
    },
    entityType: {
      type: "string",
      description: "The type of entity",
      enum: ["user", "project", "task", "document"]
    },
    data: {
      type: "object",
      description: "The fields to update",
      additionalProperties: true
    }
  },
  required: ["entityId", "entityType", "data"]
};

export const deleteEntitySchema = {
  type: "object",
  properties: {
    entityId: {
      type: "string",
      description: "The unique identifier of the entity to delete"
    },
    entityType: {
      type: "string",
      description: "The type of entity",
      enum: ["user", "project", "task", "document"]
    }
  },
  required: ["entityId", "entityType"]
};

export const getReferenceSchema = {
  type: "object",
  properties: {
    referenceType: {
      type: "string",
      description: "The type of reference data to fetch",
      enum: ["statuses", "priorities", "categories", "tags", "users"]
    },
    filters: {
      type: "object",
      description: "Optional filters to apply",
      additionalProperties: true
    }
  },
  required: ["referenceType"]
};

export const loginSchema = {
  type: "object",
  properties: {
    username: {
      type: "string",
      description: "Username for authentication"
    },
    password: {
      type: "string",
      description: "Password for authentication"
    }
  },
  required: ["username", "password"]
};

export const refreshTokenSchema = {
  type: "object",
  properties: {
    refreshToken: {
      type: "string",
      description: "The refresh token to use for obtaining a new access token"
    }
  },
  required: ["refreshToken"]
};

