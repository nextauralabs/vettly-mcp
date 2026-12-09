import { z } from 'zod';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import type { ModerationClient } from '@vettly/sdk';
import { DEMO_FOOTER, DEMO_MODE_MESSAGE } from './index.js';

const ModerateInputSchema = z.object({
  content: z.string().min(1).max(100000).describe('The content to moderate (text content, or URL for images/video)'),
  policyId: z.string().min(1).describe('The policy ID to use for moderation'),
  contentType: z.enum(['text', 'image', 'video']).default('text').describe('Type of content being moderated'),
});

export function registerModerateTool(server: McpServer, client: ModerationClient, demoMode = false) {
  server.tool(
    'moderate_content',
    'Check text, image, or video content against a Vettly moderation policy. Returns safety assessment with category scores.',
    {
      content: ModerateInputSchema.shape.content,
      policyId: ModerateInputSchema.shape.policyId,
      contentType: ModerateInputSchema.shape.contentType,
    },
    {
      title: 'Moderate Content',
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

      const input = ModerateInputSchema.parse(args);

      try {
        const result = await client.check({
          content: input.content,
          policyId: input.policyId,
          contentType: input.contentType,
        });

        const text = JSON.stringify(
          {
            decisionId: result.decisionId,
            safe: result.safe,
            flagged: result.flagged,
            action: result.action,
            categories: result.categories,
            provider: result.provider,
            latency: result.latency,
            cost: result.cost,
          },
          null,
          2
        );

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
              text: `Moderation failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
            },
          ],
          isError: true,
        };
      }
    }
  );
}
