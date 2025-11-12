/**
 * Authentication management
 */

let currentToken = null;
let tokenExpiry = null;

export function setToken(token, expiresIn = null) {
  currentToken = token;
  if (expiresIn) {
    tokenExpiry = Date.now() + expiresIn * 1000;
  } else {
    tokenExpiry = null;
  }
}

export function getToken() {
  // Check if token is expired
  if (tokenExpiry && Date.now() >= tokenExpiry) {
    currentToken = null;
    tokenExpiry = null;
  }
  return currentToken;
}

export function clearToken() {
  currentToken = null;
  tokenExpiry = null;
}

export function isTokenValid() {
  if (!currentToken) return false;
  if (tokenExpiry && Date.now() >= tokenExpiry) {
    return false;
  }
  return true;
}

