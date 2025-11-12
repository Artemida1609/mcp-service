/**
 * Configuration and environment variables
 */

export function getConfig() {
  const apiToken = process.env.API_TOKEN;
  const apiBaseUrl = process.env.API_BASE_URL || "https://api.example.com/v1";
  const apiTimeout = parseInt(process.env.API_TIMEOUT || "30000", 10);

  if (!apiToken && !process.env.ALLOW_LOGIN) {
    console.warn(
      "Warning: API_TOKEN not set. Use login tool or set API_TOKEN environment variable."
    );
  }

  return {
    apiToken,
    apiBaseUrl,
    apiTimeout,
    allowLogin: process.env.ALLOW_LOGIN !== "false"
  };
}

