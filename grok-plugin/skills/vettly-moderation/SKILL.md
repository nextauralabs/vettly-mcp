---
name: vettly-moderation
description: Use Vettly to make policy-governed, auditable moderation decisions for text, image, and video content. Trigger when deciding whether user-generated content should be published, reviewing flagged content, or inspecting moderation policies.
---

# Vettly moderation

Use the Vettly MCP server for content-safety decisions. Do not substitute a general safety opinion when the user asks for a Vettly or policy-based decision.

## Moderating content

1. Identify the content and its type: `text`, `image`, or `video`.
2. Ask for a policy ID if one is not supplied, or call `list_policies` to help the user choose.
3. Call `moderate_content` with the content, policy ID, and content type.
4. Report the returned `action` (`allow`, `warn`, `flag`, or `block`), `safe`/`flagged` state, relevant categories, and `decisionId`.
5. Treat `warn` and `flag` as requiring human review. Never claim that Vettly published, deleted, or otherwise changed content.

For image and video moderation, pass the accessible media URL as `content`; do not download or inspect local files unless the user separately authorizes that workflow.

## Policy and review workflows

- Use `list_policies` to discover policy IDs.
- Use `validate_policy` to check YAML without saving or changing a policy.
- Use `get_recent_decisions` to review recent outcomes, especially flagged content.
- Use `get_usage_stats` for account-level usage questions.

Always distinguish a Vettly result from your own explanation. Preserve the audit `decisionId` so the decision can be followed up later.

## Troubleshooting

- If tool calls report authentication errors, ask the user to set the `VETTLY_API_KEY` environment variable to a valid Vettly API key from https://vettly.dev, then retry.
