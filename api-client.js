/**
 * API client for making HTTP requests to the external platform
 */

import fetch from "node-fetch";
import { getConfig } from "./config.js";
import { getToken } from "./auth.js";

export async function apiRequest(endpoint, options = {}) {
  const config = getConfig();
  const token = getToken() || config.apiToken;

  if (!token) {
    throw new Error(
      "No authentication token available. Please set API_TOKEN or use the login tool."
    );
  }

  const url = `${config.apiBaseUrl}${endpoint}`;
  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
    ...options.headers
  };

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), config.apiTimeout);

  try {
    const response = await fetch(url, {
      ...options,
      headers,
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `API request failed: ${response.status} ${response.statusText}. ${errorText}`
      );
    }

    const contentType = response.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
      return await response.json();
    }
    return await response.text();
  } catch (error) {
    clearTimeout(timeoutId);
    if (error.name === "AbortError") {
      throw new Error(`Request timeout after ${config.apiTimeout}ms`);
    }
    throw error;
  }
}

export async function apiPost(endpoint, data) {
  return apiRequest(endpoint, {
    method: "POST",
    body: JSON.stringify(data)
  });
}

export async function apiGet(endpoint) {
  return apiRequest(endpoint, {
    method: "GET"
  });
}

export async function apiPut(endpoint, data) {
  return apiRequest(endpoint, {
    method: "PUT",
    body: JSON.stringify(data)
  });
}

export async function apiDelete(endpoint) {
  return apiRequest(endpoint, {
    method: "DELETE"
  });
}

