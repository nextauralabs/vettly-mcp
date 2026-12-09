import { z } from 'zod';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import type { ModerationClient } from '@vettly/sdk';
import { DEMO_FOOTER, DEMO_MODE_MESSAGE } from './index.js';

const ValidateInputSchema = z.object({
  yamlContent: z.string().min(1).describe('The YAML policy content to validate'),
});

export function registerValidateTool(server: McpServer, client: ModerationClient, demoMode = false) {
  server.tool(
    'validate_policy',
    'Validate a Vettly policy YAML without saving it. Returns validation results with any syntax or configuration errors.',
    {
      yamlContent: ValidateInputSchema.shape.yamlContent,
    },
    {
      title: 'Validate Policy',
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

      const input = ValidateInputSchema.parse(args);

      try {
        const result = await client.validatePolicy(input.yamlContent);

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
              text: `Validation failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
            },
          ],
          isError: true,
        };
      }
    }
  );
}
