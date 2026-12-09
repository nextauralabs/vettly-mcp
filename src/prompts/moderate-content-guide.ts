import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';

export function registerModerateContentGuide(server: McpServer) {
  server.prompt(
    'moderate-content-guide',
    'Step-by-step guide to moderating content with Vettly. Explains the workflow: list policies, moderate content, and interpret results.',
    async () => ({
      messages: [
        {
          role: 'user' as const,
          content: {
            type: 'text' as const,
            text: `You are helping a user moderate content with Vettly. Follow this workflow:

## Step 1: List available policies
Use the \`list_policies\` tool to see what moderation policies are configured. Each policy has an ID and defines rules for what content is allowed or flagged.

## Step 2: Moderate content
Use the \`moderate_content\` tool with:
- \`content\`: The text, image URL, or video URL to check
- \`policyId\`: The policy ID from step 1
- \`contentType\`: "text", "image", or "video"

## Step 3: Interpret results
The response includes:
- \`safe\`: Boolean - whether the content passed moderation
- \`flagged\`: Boolean - whether the content was flagged for review
- \`action\`: The recommended action ("allow", "flag", or "block")
- \`categories\`: Breakdown of category scores (e.g. hate speech, violence, sexual content)
- \`decisionId\`: Unique ID for this decision, useful for auditing

## Tips
- Always list policies first so you know which policy ID to use.
- For images and video, pass the URL as the \`content\` parameter.
- Use \`get_recent_decisions\` to review past moderation outcomes.
- Use \`get_usage_stats\` to check your account's usage and remaining quota.`,
          },
        },
      ],
    })
  );
}
