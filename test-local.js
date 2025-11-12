#!/usr/bin/env node

/**
 * Local test script for MCP service
 * Tests basic functionality without requiring a full MCP client
 */

import { getConfig } from "./config.js";
import { setToken, getToken, clearToken } from "./auth.js";
import {
  handleGetEntity,
  handleCreateEntity,
  handleUpdateEntity,
  handleDeleteEntity,
  handleGetReference,
  handleLogin,
  handleRefreshToken
} from "./handlers.js";

// Mock test function
async function testService() {
  console.log("🧪 Testing MCP Platform Service\n");
  
  // Test 1: Configuration
  console.log("1️⃣ Testing Configuration...");
  const config = getConfig();
  console.log("   ✓ Config loaded");
  console.log(`   - API Base URL: ${config.apiBaseUrl}`);
  console.log(`   - API Timeout: ${config.apiTimeout}ms`);
  console.log(`   - Allow Login: ${config.allowLogin}`);
  console.log(`   - API Token: ${config.apiToken ? "✓ Set" : "✗ Not set"}\n`);
  
  // Test 2: Auth Management
  console.log("2️⃣ Testing Auth Management...");
  setToken("test-token-123", 3600);
  const token = getToken();
  console.log(`   ✓ Token set: ${token ? "✓" : "✗"}`);
  clearToken();
  console.log(`   ✓ Token cleared: ${getToken() === null ? "✓" : "✗"}\n`);
  
  // Test 3: Schema Validation (import check)
  console.log("3️⃣ Testing Module Imports...");
  try {
    const { tools } = await import("./tools.js");
    console.log(`   ✓ Tools module loaded: ${tools.length} tools available`);
    tools.forEach(tool => {
      console.log(`     - ${tool.name}: ${tool.description.substring(0, 50)}...`);
    });
  } catch (error) {
    console.log(`   ✗ Error loading tools: ${error.message}`);
  }
  console.log();
  
  // Test 4: Handler Functions (structure check)
  console.log("4️⃣ Testing Handler Functions...");
  const handlers = [
    { name: "handleGetEntity", fn: handleGetEntity },
    { name: "handleCreateEntity", fn: handleCreateEntity },
    { name: "handleUpdateEntity", fn: handleUpdateEntity },
    { name: "handleDeleteEntity", fn: handleDeleteEntity },
    { name: "handleGetReference", fn: handleGetReference },
    { name: "handleLogin", fn: handleLogin },
    { name: "handleRefreshToken", fn: handleRefreshToken }
  ];
  
  handlers.forEach(handler => {
    const isFunction = typeof handler.fn === "function";
    console.log(`   ${isFunction ? "✓" : "✗"} ${handler.name}: ${isFunction ? "Available" : "Missing"}`);
  });
  console.log();
  
  // Test 5: Error Handling (without actual API call)
  console.log("5️⃣ Testing Error Handling...");
  try {
    // This should fail gracefully without API_TOKEN
    clearToken();
    process.env.API_TOKEN = "";
    await handleGetEntity({ entityId: "test", entityType: "user" });
    console.log("   ✗ Should have thrown an error");
  } catch (error) {
    console.log(`   ✓ Error handling works: ${error.message.substring(0, 50)}...`);
  }
  console.log();
  
  console.log("✅ Local tests completed!");
  console.log("\n📝 Note: Full integration tests require:");
  console.log("   - Valid API_TOKEN or login credentials");
  console.log("   - Accessible API_BASE_URL");
  console.log("   - Actual API endpoints responding\n");
}

// Run tests
testService().catch(error => {
  console.error("❌ Test failed:", error);
  process.exit(1);
});

