#!/usr/bin/env node

/**
 * Payload CMS MCP Server - Stdio Mode
 * 
 * This is the stdio-compatible entry point for IDE integrations like Windsurf, Cursor, etc.
 * It uses stdin/stdout for communication instead of HTTP/SSE.
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { 
  validatePayloadCode, 
  queryValidationRules, 
  executeSqlQuery, 
  FileType,
  generateTemplate,
  TemplateType,
  scaffoldProject,
  validateScaffoldOptions,
  ScaffoldOptions
} from "./lib/payload/index.js";

// Create the MCP server
const server = new McpServer(
  {
    name: "payload-cms-mcp",
    version: "1.0.2",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Echo tool for testing
server.tool("echo", { message: z.string() }, async ({ message }) => ({
  content: [{ type: "text", text: `Tool echo: ${message}` }],
}));

// Validate Payload CMS code
server.tool(
  "validate",
  {
    code: z.string(),
    fileType: z.enum(["collection", "field", "global", "config"]),
  },
  async ({ code, fileType }) => {
    const result = validatePayloadCode(code, fileType as FileType);
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(result, null, 2),
        },
      ],
    };
  }
);

// Query validation rules
server.tool(
  "query",
  {
    query: z.string(),
    fileType: z.enum(["collection", "field", "global", "config"]).optional(),
  },
  async ({ query, fileType }) => {
    const rules = queryValidationRules(query, fileType as FileType | undefined);
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify({ rules }, null, 2),
        },
      ],
    };
  }
);

// Execute SQL-like query
server.tool(
  "mcp_query",
  {
    sql: z.string(),
  },
  async ({ sql }) => {
    try {
      const results = executeSqlQuery(sql);
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify({ results }, null, 2),
          },
        ],
      };
    } catch (error: any) {
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify({ error: error.message }, null, 2),
          },
        ],
      };
    }
  }
);

// Generate Payload CMS 3 code templates
server.tool(
  "generate_template",
  {
    templateType: z.enum([
      "collection",
      "field",
      "global",
      "config",
      "access-control",
      "hook",
      "endpoint",
      "plugin",
      "block",
      "migration",
    ]),
    options: z.record(z.any()),
  },
  async ({ templateType, options }) => {
    try {
      const code = generateTemplate(templateType as TemplateType, options);
      return {
        content: [
          {
            type: "text",
            text: code,
          },
        ],
      };
    } catch (error: any) {
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify({ error: error.message }, null, 2),
          },
        ],
      };
    }
  }
);

// Generate a complete Payload CMS 3 collection
server.tool(
  "generate_collection",
  {
    slug: z.string(),
    fields: z
      .array(
        z.object({
          name: z.string(),
          type: z.string(),
          required: z.boolean().optional(),
          unique: z.boolean().optional(),
        })
      )
      .optional(),
    auth: z.boolean().optional(),
    timestamps: z.boolean().optional(),
    admin: z
      .object({
        useAsTitle: z.string().optional(),
        defaultColumns: z.array(z.string()).optional(),
        group: z.string().optional(),
      })
      .optional(),
    hooks: z.boolean().optional(),
    access: z.boolean().optional(),
    versions: z.boolean().optional(),
  },
  async (options) => {
    try {
      const code = generateTemplate("collection", options);
      return {
        content: [
          {
            type: "text",
            text: code,
          },
        ],
      };
    } catch (error: any) {
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify({ error: error.message }, null, 2),
          },
        ],
      };
    }
  }
);

// Generate a Payload CMS 3 field
server.tool(
  "generate_field",
  {
    name: z.string(),
    type: z.string(),
    required: z.boolean().optional(),
    unique: z.boolean().optional(),
    localized: z.boolean().optional(),
    access: z.boolean().optional(),
    admin: z
      .object({
        description: z.string().optional(),
        readOnly: z.boolean().optional(),
      })
      .optional(),
    validation: z.boolean().optional(),
    defaultValue: z.any().optional(),
  },
  async (options) => {
    try {
      const code = generateTemplate("field", options);
      return {
        content: [
          {
            type: "text",
            text: code,
          },
        ],
      };
    } catch (error: any) {
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify({ error: error.message }, null, 2),
          },
        ],
      };
    }
  }
);

// Scaffold a complete Payload CMS 3 project
server.tool(
  "scaffold_project",
  {
    projectName: z.string(),
    description: z.string().optional(),
    serverUrl: z.string().optional(),
    database: z.enum(["mongodb", "postgres"]).optional(),
    auth: z.boolean().optional(),
    admin: z
      .object({
        user: z.string().optional(),
        bundler: z.enum(["webpack", "vite"]).optional(),
      })
      .optional(),
    collections: z
      .array(
        z.object({
          name: z.string(),
          fields: z
            .array(
              z.object({
                name: z.string(),
                type: z.string(),
                required: z.boolean().optional(),
                unique: z.boolean().optional(),
              })
            )
            .optional(),
          auth: z.boolean().optional(),
          timestamps: z.boolean().optional(),
          admin: z
            .object({
              useAsTitle: z.string().optional(),
              group: z.string().optional(),
            })
            .optional(),
          versions: z.boolean().optional(),
        })
      )
      .optional(),
    globals: z
      .array(
        z.object({
          name: z.string(),
          fields: z
            .array(
              z.object({
                name: z.string(),
                type: z.string(),
              })
            )
            .optional(),
          versions: z.boolean().optional(),
        })
      )
      .optional(),
    blocks: z
      .array(
        z.object({
          name: z.string(),
          fields: z
            .array(
              z.object({
                name: z.string(),
                type: z.string(),
              })
            )
            .optional(),
          imageField: z.boolean().optional(),
          contentField: z.boolean().optional(),
        })
      )
      .optional(),
    plugins: z.array(z.string()).optional(),
    typescript: z.boolean().optional(),
  },
  async (options) => {
    try {
      // Validate options
      const validation = validateScaffoldOptions(options as ScaffoldOptions);
      if (!validation.isValid) {
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                {
                  error: "Invalid scaffold options",
                  details: validation.errors,
                },
                null,
                2
              ),
            },
          ],
        };
      }

      // Generate project scaffold
      const fileStructure = scaffoldProject(options as ScaffoldOptions);

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(
              {
                message: `Successfully scaffolded Payload CMS 3 project: ${options.projectName}`,
                fileStructure,
              },
              null,
              2
            ),
          },
        ],
      };
    } catch (error: any) {
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify({ error: error.message }, null, 2),
          },
        ],
      };
    }
  }
);

// Start the server using stdio transport
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  
  console.error("Payload CMS MCP Server running on stdio");
  console.error("Ready for IDE connections (Windsurf, Cursor, etc.)");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
