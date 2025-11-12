#!/usr/bin/env node

/**
 * MCP Service for External Platform Integration
 * 
 * This service provides MCP-compatible tools for CRUD operations
 * and reference data fetching from an external platform.
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema
} from "@modelcontextprotocol/sdk/types.js";

import { tools } from "./tools.js";
import {
  handleGetEntity,
  handleCreateEntity,
  handleUpdateEntity,
  handleDeleteEntity,
  handleGetReference,
  handleLogin,
  handleRefreshToken
} from "./handlers.js";

// Create MCP server
const server = new Server(
  {
    name: "mcp-platform-service",
    version: "1.0.0"
  },
  {
    capabilities: {
      tools: {}
    }
  }
);

// List available tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: tools.map(tool => ({
      name: tool.name,
      description: tool.description,
      inputSchema: tool.inputSchema
    }))
  };
});

// Handle tool calls
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    let result;

    switch (name) {
      case "get_entity":
        result = await handleGetEntity(args);
        break;
      case "create_entity":
        result = await handleCreateEntity(args);
        break;
      case "update_entity":
        result = await handleUpdateEntity(args);
        break;
      case "delete_entity":
        result = await handleDeleteEntity(args);
        break;
      case "get_reference":
        result = await handleGetReference(args);
        break;
      case "login":
        result = await handleLogin(args);
        break;
      case "refresh_token":
        result = await handleRefreshToken(args);
        break;
      default:
        throw new Error(`Unknown tool: ${name}`);
    }

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(result, null, 2)
        }
      ]
    };
  } catch (error) {
    return {
      content: [
        {
          type: "text",
          text: `Error: ${error.message}`
        }
      ],
      isError: true
    };
  }
});

// Start the server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("MCP Platform Service running on stdio");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});

