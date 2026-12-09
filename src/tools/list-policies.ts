import { z } from 'zod';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import type { ModerationClient } from '@vettly/sdk';
import { DEMO_FOOTER, DEMO_MODE_MESSAGE } from './index.js';

export function registerListPoliciesTool(server: McpServer, client: ModerationClient, demoMode = false) {
  server.tool(
    'list_policies',
    'List all moderation policies available in your Vettly account.',
    {
      status: z.enum(['active', 'all']).default('active').describe('Filter by policy status: active only or all policies'),
    },
    {
      title: 'List Policies',
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
    async (args) => {
      if (demoMode) {
        return {
          content: [{ type: 'text' as const, text: DEMO_MODE_MESSAGE }],
        };
      }

      try {
        const result = await client.listPolicies();

        let policies = result;
        if (args.status === 'active' && Array.isArray(policies)) {
          policies = policies.filter((p: any) => p.status !== 'archived');
        }

        const text = JSON.stringify(policies, null, 2);

        return {
          content: [
            {
              type: 'text' as const,
              text: text + (demoMode ? DEMO_FOOTER : ''),
            },
          ],
        };
      } catch (error) {
        return {
          content: [
            {
              type: 'text' as const,
              text: `Failed to list policies: ${error instanceof Error ? error.message : 'Unknown error'}`,
            },
          ],
          isError: true,
        };
      }
    }
  );
}
