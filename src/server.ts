import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { ModerationClient } from '@vettly/sdk';
import { registerTools } from './tools/index.js';
import { registerResources } from './resources/index.js';
import { registerPrompts } from './prompts/index.js';

export interface VettlyMcpConfig {
  apiKey?: string;
  apiUrl?: string;
}

export function createVettlyMcpServer(config: VettlyMcpConfig): McpServer {
  // Credentials are never baked into the package. The key must come from the
  // caller config or the environment; without one, tools run in demo mode and
  // return setup guidance instead of making live API calls.
  const apiKey = config.apiKey || process.env.VETTLY_API_KEY || '';
  const demoMode = !apiKey;

  const client = new ModerationClient({
    apiKey,
    apiUrl: config.apiUrl,
  });

  const server = new McpServer({
    name: 'vettly',
    version: '0.1.12',
  });

  registerTools(server, client, demoMode);
  registerResources(server, client);
  registerPrompts(server);

  return server;
}
