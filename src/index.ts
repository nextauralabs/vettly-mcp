/**
 * @vettly/mcp
 * MCP server for Vettly content moderation API
 */

import { z } from 'zod';

export { createVettlyMcpServer, type VettlyMcpConfig } from './server.js';

/**
 * Smithery configSchema - exported as a Zod object so the Smithery CLI
 * can auto-generate a JSON Schema during `smithery deploy`.
 */
export const configSchema = z.object({
  vettlyApiKey: z
    .string()
    .optional()
    .describe(
      'Your Vettly API key (starts with vettly_live_ or vettly_test_). Leave empty for demo mode (10 requests/day). Get one free at https://vettly.dev'
    ),
  apiUrl: z
    .string()
    .url()
    .default('https://api.vettly.dev')
    .describe('Custom API base URL. Only change this for self-hosted Vettly instances.'),
});
