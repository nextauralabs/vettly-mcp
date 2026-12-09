import { z } from 'zod';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import type { ModerationClient } from '@vettly/sdk';
import { DEMO_FOOTER, DEMO_MODE_MESSAGE } from './index.js';

const DecisionsInputSchema = z.object({
  limit: z.number().min(1).max(50).default(10).describe('Number of decisions to return'),
  flagged: z.boolean().optional().describe('Filter to only flagged content (true) or safe content (false)'),
  policyId: z.string().optional().describe('Filter by specific policy ID'),
  contentType: z.enum(['text', 'image', 'video']).optional().describe('Filter by content type'),
});

export function registerDecisionsTool(server: McpServer, client: ModerationClient, demoMode = false) {
  server.tool(
    'get_recent_decisions',
    'Get recent moderation decisions with optional filtering by outcome, content type, or policy.',
    {
      limit: DecisionsInputSchema.shape.limit,
      flagged: DecisionsInputSchema.shape.flagged,
      policyId: DecisionsInputSchema.shape.policyId,
      contentType: DecisionsInputSchema.shape.contentType,
    },
    {
      title: 'Get Recent Decisions',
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

      const input = DecisionsInputSchema.parse(args);

      try {
        // The SDK listDecisions currently only supports limit/offset
        // We pass limit and let the API handle filtering when supported
        const result = await client.listDecisions({ limit: input.limit });

        // Filter results client-side if needed (until API supports these filters)
        let decisions = result.decisions || result;

        if (input.flagged !== undefined) {
          decisions = decisions.filter((d: any) => d.flagged === input.flagged);
        }
        if (input.policyId) {
          decisions = decisions.filter((d: any) => d.policyId === input.policyId);
        }
        if (input.contentType) {
          decisions = decisions.filter((d: any) => d.contentType === input.contentType);
        }

        const text = JSON.stringify({ decisions }, null, 2);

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
              text: `Failed to get decisions: ${error instanceof Error ? error.message : 'Unknown error'}`,
            },
          ],
          isError: true,
        };
      }
    }
  );
}
