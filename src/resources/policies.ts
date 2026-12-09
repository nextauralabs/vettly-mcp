import { ResourceTemplate } from '@modelcontextprotocol/sdk/server/mcp.js';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import type { ModerationClient } from '@vettly/sdk';

export function registerPolicyResources(server: McpServer, client: ModerationClient) {
  // List all policies resource
  server.resource(
    'policies',
    'vettly://policies',
    {
      description: 'List of all available moderation policies',
      mimeType: 'application/json',
    },
    async (uri) => {
      try {
        const result = await client.listPolicies();
        return {
          contents: [
            {
              uri: uri.href,
              mimeType: 'application/json',
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error) {
        return {
          contents: [
            {
              uri: uri.href,
              mimeType: 'text/plain',
              text: `Failed to list policies: ${error instanceof Error ? error.message : 'Unknown error'}`,
            },
          ],
        };
      }
    }
  );

  // Resource template for individual policies
  server.resource(
    'policy',
    new ResourceTemplate('vettly://policies/{policyId}', { list: undefined }),
    {
      description: 'A specific moderation policy with its YAML configuration',
      mimeType: 'application/x-yaml',
    },
    async (uri, { policyId }) => {
      try {
        const result = await client.getPolicy(policyId as string);
        return {
          contents: [
            {
              uri: uri.href,
              mimeType: 'application/x-yaml',
              text: result.yamlContent || result.yaml || JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error) {
        return {
          contents: [
            {
              uri: uri.href,
              mimeType: 'text/plain',
              text: `Failed to get policy: ${error instanceof Error ? error.message : 'Unknown error'}`,
            },
          ],
        };
      }
    }
  );
}
