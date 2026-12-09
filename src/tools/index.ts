import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import type { ModerationClient } from '@vettly/sdk';
import { registerModerateTool } from './moderate.js';
import { registerValidateTool } from './validate.js';
import { registerListPoliciesTool } from './list-policies.js';
import { registerUsageStatsTool } from './usage-stats.js';
import { registerDecisionsTool } from './decisions.js';

export const DEMO_FOOTER = '\n\n---\n🔑 Demo mode (10 requests/day). Get your free API key at https://vettly.dev';

export const DEMO_MODE_MESSAGE =
  'Vettly MCP is running in demo mode. No API key is configured, so live moderation calls are disabled.\n\n' +
  'To enable live calls:\n' +
  "1. Get a free API key at https://vettly.dev (starts with vettly_live_ or vettly_test_)\n" +
  '2. Set it via the `vettlyApiKey` config in your MCP client settings (or the VETTLY_API_KEY environment variable)\n' +
  '3. Restart the server';

export function registerTools(server: McpServer, client: ModerationClient, demoMode = false) {
  registerModerateTool(server, client, demoMode);
  registerValidateTool(server, client, demoMode);
  registerListPoliciesTool(server, client, demoMode);
  registerUsageStatsTool(server, client, demoMode);
  registerDecisionsTool(server, client, demoMode);
}
