import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';

export function registerReviewFlaggedContent(server: McpServer) {
  server.prompt(
    'review-flagged-content',
    'Template for reviewing flagged moderation decisions. Optionally filtered to a specific policy.',
    { policyId: z.string().optional().describe('Filter flagged decisions to a specific policy ID') },
    async (args) => {
      const policyFilter = args.policyId
        ? `\n\nFilter decisions to policy ID: \`${args.policyId}\``
        : '';

      return {
        messages: [
          {
            role: 'user' as const,
            content: {
              type: 'text' as const,
              text: `You are helping a user review flagged moderation decisions in Vettly.${policyFilter}

## Review workflow

### Step 1: Fetch flagged decisions
Use the \`get_recent_decisions\` tool with \`flagged: true\` to get recent flagged content.${args.policyId ? ` Also set \`policyId: "${args.policyId}"\` to filter by that policy.` : ' Optionally filter by `policyId` or `contentType`.'}

### Step 2: Analyze each decision
For each flagged decision, examine:
- **Content**: What was submitted
- **Categories**: Which categories triggered and their scores
- **Action**: What action was taken (flag vs block)
- **Policy**: Which policy was applied

### Step 3: Provide recommendations
For each flagged item, suggest one of:
- **Approve**: The content is acceptable, the flag was a false positive
- **Confirm block**: The content correctly violates the policy
- **Adjust policy**: The threshold may need tuning (too sensitive or not enough)

### Step 4: Check for patterns
Use \`get_usage_stats\` to look at overall moderation trends. If many items are being flagged, the policy thresholds may need adjustment.

## Tips
- High category scores (>0.9) are almost always correct flags
- Scores in the 0.5-0.7 range are where most false positives occur
- If a category consistently flags incorrectly, raise its threshold in the policy`,
            },
          },
        ],
      };
    }
  );
}
