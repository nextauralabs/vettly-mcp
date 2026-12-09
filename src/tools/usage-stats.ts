import { z } from 'zod';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import type { ModerationClient } from '@vettly/sdk';
import { DEMO_FOOTER, DEMO_MODE_MESSAGE } from './index.js';

const UsageStatsInputSchema = z.object({
  days: z.number().min(1).max(365).default(30).describe('Number of days to include in statistics'),
});

export function registerUsageStatsTool(server: McpServer, client: ModerationClient, demoMode = false) {
  server.tool(
    'get_usage_stats',
    'Get usage statistics for your Vettly account including request counts, costs, and moderation outcomes.',
    {
      days: UsageStatsInputSchema.shape.days,
    },
    {
      title: 'Get Usage Stats',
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

      const input = UsageStatsInputSchema.parse(args);

      try {
        const result = await client.getUsageStats(input.days);

        const text = JSON.stringify(result, null, 2);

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
              text: `Failed to get usage stats: ${error instanceof Error ? error.message : 'Unknown error'}`,
            },
          ],
          isError: true,
        };
      }
    }
  );
}
