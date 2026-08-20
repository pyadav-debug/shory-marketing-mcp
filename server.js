const { McpServer } = require("@modelcontextprotocol/sdk/server/mcp.js");
const { StdioServerTransport } = require("@modelcontextprotocol/sdk/server/stdio.js");
const { z } = require("zod");

const server = new McpServer({
  name: "shory-marketing-mcp",
  version: "1.0.0",
});

server.tool(
  "get_ga4_performance",
  "Get GA4 performance data for a selected date range, product, and country.",
  {
    start_date: z.string(),
    end_date: z.string(),
    product: z.string(),
    country: z.string(),
  },
  async ({ start_date, end_date, product, country }) => {
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(
            {
              start_date,
              end_date,
              product,
              country,
              users: 1000,
              sessions: 1250,
              purchases: 100,
              revenue: 25000,
              conversion_rate: 0.08,
            },
            null,
            2
          ),
        },
      ],
    };
  }
);

const transport = new StdioServerTransport();
server.connect(transport);