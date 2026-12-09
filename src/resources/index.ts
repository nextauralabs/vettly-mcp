import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import type { ModerationClient } from '@vettly/sdk';
import { registerPolicyResources } from './policies.js';

export function registerResources(server: McpServer, client: ModerationClient) {
  registerPolicyResources(server, client);
}
