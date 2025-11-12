/**
 * Tool handlers for MCP tools
 */

import {
  apiGet,
  apiPost,
  apiPut,
  apiDelete
} from "./api-client.js";
import { setToken } from "./auth.js";
import { getConfig } from "./config.js";
import fetch from "node-fetch";

export async function handleGetEntity(args) {
  const { entityId, entityType } = args;
  const endpoint = `/entities/${entityType}/${entityId}`;
  return await apiGet(endpoint);
}

export async function handleCreateEntity(args) {
  const { entityType, data } = args;
  const endpoint = `/entities/${entityType}`;
  return await apiPost(endpoint, data);
}

export async function handleUpdateEntity(args) {
  const { entityId, entityType, data } = args;
  const endpoint = `/entities/${entityType}/${entityId}`;
  return await apiPut(endpoint, data);
}

export async function handleDeleteEntity(args) {
  const { entityId, entityType } = args;
  const endpoint = `/entities/${entityType}/${entityId}`;
  return await apiDelete(endpoint);
}

export async function handleGetReference(args) {
  const { referenceType, filters } = args;
  let endpoint = `/reference/${referenceType}`;
  
  // Add query parameters if filters are provided
  if (filters && Object.keys(filters).length > 0) {
    const params = new URLSearchParams(filters);
    endpoint += `?${params.toString()}`;
  }
  
  return await apiGet(endpoint);
}

export async function handleLogin(args) {
  const config = getConfig();
  if (!config.allowLogin) {
    throw new Error("Login tool is disabled. Set ALLOW_LOGIN=true to enable.");
  }

  const { username, password } = args;
  const url = `${config.apiBaseUrl}/auth/login`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ username, password })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(
      `Login failed: ${response.status} ${response.statusText}. ${errorText}`
    );
  }

  const result = await response.json();
  
  // Store the token if provided
  if (result.accessToken || result.token) {
    const token = result.accessToken || result.token;
    const expiresIn = result.expiresIn || result.expires_in;
    setToken(token, expiresIn);
    
    return {
      success: true,
      message: "Login successful. Token stored for subsequent requests.",
      expiresIn: expiresIn || "Not specified"
    };
  }

  return {
    success: true,
    message: "Login successful",
    data: result
  };
}

export async function handleRefreshToken(args) {
  const config = getConfig();
  const { refreshToken } = args;
  const url = `${config.apiBaseUrl}/auth/refresh`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ refreshToken })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(
      `Token refresh failed: ${response.status} ${response.statusText}. ${errorText}`
    );
  }

  const result = await response.json();
  
  // Store the new token if provided
  if (result.accessToken || result.token) {
    const token = result.accessToken || result.token;
    const expiresIn = result.expiresIn || result.expires_in;
    setToken(token, expiresIn);
    
    return {
      success: true,
      message: "Token refreshed successfully.",
      expiresIn: expiresIn || "Not specified"
    };
  }

  return {
    success: true,
    message: "Token refreshed successfully",
    data: result
  };
}

