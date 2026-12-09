#!/usr/bin/env node
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { createVettlyMcpServer } from '../server.js';

async function main() {
  const apiKey = process.env.VETTLY_API_KEY;

  if (!apiKey) {
    console.error('No VETTLY_API_KEY set - starting in demo mode (limited to 10 requests/day).');
    console.error('Get your free API key at https://vettly.dev');
  }

  const server = createVettlyMcpServer({
    apiKey,
    apiUrl: process.env.VETTLY_API_URL,
  });

  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});
