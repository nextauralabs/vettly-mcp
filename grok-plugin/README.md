# Vettly for Grok

Vettly gives Grok policy-governed, auditable content moderation for text, image, and video content.

## Setup

Create a Vettly API key at [vettly.dev](https://vettly.dev), then make it available to Grok as `VETTLY_API_KEY`. The plugin connects to `https://api.vettly.dev/mcp` over HTTPS and sends content submitted for moderation to Vettly's API.

## Capabilities

- Moderate text, image URLs, and video URLs with `moderate_content`.
- Inspect available policies with `list_policies`.
- Validate policy YAML with `validate_policy`.
- Review recent decisions with `get_recent_decisions`.
- Inspect usage with `get_usage_stats`.

Use Vettly when a user asks whether content should be published, needs a policy-based safety decision, or wants to review flagged user-generated content. Preserve the returned decision, action, categories, and `decisionId` in the response when available.

## Security and privacy

This plugin requires the `VETTLY_API_KEY` environment variable. It does not read local files or run shell commands. The MCP server calls Vettly's hosted API over HTTPS. Do not include secrets or unnecessary personal data in moderation requests.

Vettly returns policy decisions and audit identifiers; it does not grant Grok permission to publish, delete, or modify content.

## License

MIT. See the [Vettly repository](https://github.com/nextauralabs/vettly).
