import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';

export function registerWritePolicy(server: McpServer) {
  server.prompt(
    'write-policy',
    'Guide for writing a Vettly moderation policy in YAML. Optionally tailored to a specific platform type.',
    { platform: z.string().optional().describe('The type of platform (e.g. "kids app", "marketplace", "social media", "dating app")') },
    async (args) => {
      const platformContext = args.platform
        ? `\n\nThe user is building a **${args.platform}**. Tailor your policy suggestions to this platform type - consider what content categories matter most and what thresholds are appropriate.`
        : '';

      return {
        messages: [
          {
            role: 'user' as const,
            content: {
              type: 'text' as const,
              text: `You are helping a user write a Vettly moderation policy in YAML.${platformContext}

## Policy YAML structure

A Vettly policy is a YAML document with a \`name\`, a \`version\` and a list of \`rules\`. Every rule needs \`category\`, \`threshold\`, \`provider\` and \`action\`; the policy fails validation without them. Use YAML comments for notes, since rules have no description field.

\`\`\`yaml
policy:
  name: my-policy
  version: "1.0"
  rules:
    # Block hateful content targeting protected groups
    - category: hate_speech
      threshold: 0.7
      provider: jev
      action: block

    # Send violent content to human review
    - category: violence
      threshold: 0.8
      provider: jev
      action: flag

    # Block explicit sexual content, warn on borderline
    - category: sexual
      threshold: 0.5
      provider: jev
      action: block
      bands:
        - gte: 0.3
          action: warn

    - category: self_harm
      threshold: 0.6
      provider: jev
      action: block
\`\`\`

## Categories
These nine are the only valid values: \`hate_speech\`, \`harassment\`, \`violence\`, \`self_harm\`, \`sexual\`, \`spam\`, \`profanity\`, \`scam\`, \`illegal\`.

## Providers
- \`jev\` - the default for text, on every plan. Also returns the \`minor_context\` and \`sexual_solicitation\` signals.
- \`openai\` or \`openai_gpt\` - use these for image and video rules (Jev is text only).
- \`hive\` - spam and scam detection on Growth and above.

## Actions
- \`allow\` - let the content through
- \`warn\` - let it through and tell the user
- \`flag\` - let it through and mark it for human review
- \`block\` - reject the content

## Optional rule fields
- \`bands\` - lower rungs below \`threshold\`, each \`{ gte, action }\`. Every \`gte\` must be below the threshold; the highest band reached wins.
- \`conditions\` - extra checks that must all hold, each \`{ signal, gte }\`, for example \`{ signal: minor_context, gte: 0.5 }\`.
- \`priority\` - higher numbers are evaluated first.

## Thresholds
- 0.0–0.3: Very sensitive (catches more, higher false positive rate)
- 0.4–0.6: Moderate sensitivity
- 0.7–1.0: High confidence only (fewer false positives)

## Workflow
1. Draft the YAML policy based on the user's requirements
2. Use the \`validate_policy\` tool to check for errors
3. Iterate until validation passes
4. The user can then save the policy via the Vettly dashboard`,
            },
          },
        ],
      };
    }
  );
}
