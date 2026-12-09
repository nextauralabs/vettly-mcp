import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { registerModerateContentGuide } from './moderate-content-guide.js';
import { registerWritePolicy } from './write-policy.js';
import { registerReviewFlaggedContent } from './review-flagged-content.js';

export function registerPrompts(server: McpServer) {
  registerModerateContentGuide(server);
  registerWritePolicy(server);
  registerReviewFlaggedContent(server);
}
