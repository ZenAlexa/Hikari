import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ListResourcesRequestSchema,
  ReadResourceRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';
import { z } from 'zod';
import fs from 'fs/promises';
import path from 'path';

/**
 * MCP Server for Hikari project
 * Provides context about the codebase, database, and project structure
 */
export class HikariMCPServer {
  private server: Server;
  private projectRoot: string;

  constructor(projectRoot: string) {
    this.projectRoot = projectRoot;
    this.server = new Server(
      {
        name: 'hikari-mcp-server',
        version: '1.0.0',
      },
      {
        capabilities: {
          tools: {},
          resources: {},
        },
      }
    );

    this.setupHandlers();
  }

  private setupHandlers() {
    // List available tools
    this.server.setRequestHandler(ListToolsRequestSchema, async () => ({
      tools: [
        {
          name: 'read_file',
          description: 'Read a file from the project',
          inputSchema: {
            type: 'object',
            properties: {
              path: {
                type: 'string',
                description: 'Relative path to the file from project root',
              },
            },
            required: ['path'],
          },
        },
        {
          name: 'list_files',
          description: 'List files in a directory',
          inputSchema: {
            type: 'object',
            properties: {
              path: {
                type: 'string',
                description: 'Relative path to the directory',
              },
              pattern: {
                type: 'string',
                description: 'Optional glob pattern to filter files',
              },
            },
            required: ['path'],
          },
        },
        {
          name: 'search_code',
          description: 'Search for code patterns in the project',
          inputSchema: {
            type: 'object',
            properties: {
              query: {
                type: 'string',
                description: 'Search query or regex pattern',
              },
              filePattern: {
                type: 'string',
                description: 'Optional file pattern to limit search',
              },
            },
            required: ['query'],
          },
        },
        {
          name: 'get_database_schema',
          description: 'Get the database schema information',
          inputSchema: {
            type: 'object',
            properties: {
              table: {
                type: 'string',
                description: 'Optional specific table name',
              },
            },
          },
        },
        {
          name: 'get_project_structure',
          description: 'Get an overview of the project structure',
          inputSchema: {
            type: 'object',
            properties: {
              depth: {
                type: 'number',
                description: 'Depth of directory tree to show',
                default: 2,
              },
            },
          },
        },
        {
          name: 'get_dependencies',
          description: 'Get project dependencies from package.json',
          inputSchema: {
            type: 'object',
            properties: {},
          },
        },
        {
          name: 'analyze_component',
          description: 'Analyze a React component and its dependencies',
          inputSchema: {
            type: 'object',
            properties: {
              componentPath: {
                type: 'string',
                description: 'Path to the component file',
              },
            },
            required: ['componentPath'],
          },
        },
      ],
    }));

    // Handle tool calls
    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;

      try {
        switch (name) {
          case 'read_file':
            return await this.handleReadFile(args as { path: string });

          case 'list_files':
            return await this.handleListFiles(
              args as { path: string; pattern?: string }
            );

          case 'search_code':
            return await this.handleSearchCode(
              args as { query: string; filePattern?: string }
            );

          case 'get_database_schema':
            return await this.handleGetDatabaseSchema(
              args as { table?: string }
            );

          case 'get_project_structure':
            return await this.handleGetProjectStructure(
              args as { depth?: number }
            );

          case 'get_dependencies':
            return await this.handleGetDependencies();

          case 'analyze_component':
            return await this.handleAnalyzeComponent(
              args as { componentPath: string }
            );

          default:
            throw new Error(`Unknown tool: ${name}`);
        }
      } catch (error) {
        return {
          content: [
            {
              type: 'text' as const,
              text: `Error: ${error instanceof Error ? error.message : 'Unknown error'}`,
            },
          ],
        };
      }
    });

    // List resources
    this.server.setRequestHandler(ListResourcesRequestSchema, async () => ({
      resources: [
        {
          uri: 'file:///package.json',
          name: 'Package Dependencies',
          mimeType: 'application/json',
          description: 'Project dependencies and scripts',
        },
        {
          uri: 'file:///schema.sql',
          name: 'Database Schema',
          mimeType: 'text/plain',
          description: 'Supabase database schema',
        },
        {
          uri: 'file:///README.md',
          name: 'Project README',
          mimeType: 'text/markdown',
          description: 'Project documentation',
        },
        {
          uri: 'file:///tsconfig.json',
          name: 'TypeScript Configuration',
          mimeType: 'application/json',
          description: 'TypeScript compiler options',
        },
      ],
    }));

    // Read resources
    this.server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
      const uri = request.params.uri;
      const filePath = uri.replace('file://', '');
      const fullPath = path.join(this.projectRoot, filePath);

      try {
        const content = await fs.readFile(fullPath, 'utf-8');
        return {
          contents: [
            {
              uri,
              mimeType: this.getMimeType(filePath),
              text: content,
            },
          ],
        };
      } catch (error) {
        throw new Error(`Failed to read resource: ${error}`);
      }
    });
  }

  // Tool handlers
  private async handleReadFile(args: { path: string }) {
    const fullPath = path.join(this.projectRoot, args.path);
    const content = await fs.readFile(fullPath, 'utf-8');

    return {
      content: [
        {
          type: 'text' as const,
          text: content,
        },
      ],
    };
  }

  private async handleListFiles(args: { path: string; pattern?: string }) {
    const fullPath = path.join(this.projectRoot, args.path);
    const entries = await fs.readdir(fullPath, { withFileTypes: true });

    const files = entries
      .filter((entry) => {
        if (args.pattern) {
          return entry.name.match(new RegExp(args.pattern));
        }
        return true;
      })
      .map((entry) => ({
        name: entry.name,
        type: entry.isDirectory() ? 'directory' : 'file',
      }));

    return {
      content: [
        {
          type: 'text' as const,
          text: JSON.stringify(files, null, 2),
        },
      ],
    };
  }

  private async handleSearchCode(args: { query: string; filePattern?: string }) {
    // This is a simplified implementation
    // In production, you'd use a proper search library like ripgrep
    return {
      content: [
        {
          type: 'text' as const,
          text: 'Code search not fully implemented. Use read_file to examine specific files.',
        },
      ],
    };
  }

  private async handleGetDatabaseSchema(args: { table?: string }) {
    const schemaPath = path.join(this.projectRoot, 'schema.sql');
    const schema = await fs.readFile(schemaPath, 'utf-8');

    return {
      content: [
        {
          type: 'text' as const,
          text: schema,
        },
      ],
    };
  }

  private async handleGetProjectStructure(args: { depth?: number }) {
    const structure = await this.buildDirectoryTree(this.projectRoot, args.depth || 2);

    return {
      content: [
        {
          type: 'text' as const,
          text: structure,
        },
      ],
    };
  }

  private async handleGetDependencies() {
    const packageJsonPath = path.join(this.projectRoot, 'package.json');
    const packageJson = JSON.parse(await fs.readFile(packageJsonPath, 'utf-8'));

    const info = {
      dependencies: packageJson.dependencies || {},
      devDependencies: packageJson.devDependencies || {},
      scripts: packageJson.scripts || {},
    };

    return {
      content: [
        {
          type: 'text' as const,
          text: JSON.stringify(info, null, 2),
        },
      ],
    };
  }

  private async handleAnalyzeComponent(args: { componentPath: string }) {
    const fullPath = path.join(this.projectRoot, args.componentPath);
    const content = await fs.readFile(fullPath, 'utf-8');

    // Extract imports
    const imports = content
      .split('\n')
      .filter((line) => line.trim().startsWith('import'))
      .map((line) => line.trim());

    // Extract component name
    const componentMatch = content.match(
      /(?:export\s+(?:default\s+)?(?:function|const)\s+)(\w+)/
    );
    const componentName = componentMatch ? componentMatch[1] : 'Unknown';

    const analysis = {
      componentName,
      imports,
      hasProps: content.includes('props') || content.includes('Props'),
      hasState: content.includes('useState'),
      hasEffects: content.includes('useEffect'),
      hasContext: content.includes('useContext'),
      isServerComponent: !content.includes('use client'),
    };

    return {
      content: [
        {
          type: 'text' as const,
          text: JSON.stringify(analysis, null, 2),
        },
      ],
    };
  }

  // Helper methods
  private async buildDirectoryTree(
    dirPath: string,
    maxDepth: number,
    currentDepth: number = 0,
    prefix: string = ''
  ): Promise<string> {
    if (currentDepth >= maxDepth) return '';

    const entries = await fs.readdir(dirPath, { withFileTypes: true });
    const filtered = entries.filter(
      (entry) => !entry.name.startsWith('.') && entry.name !== 'node_modules'
    );

    let tree = '';
    for (let i = 0; i < filtered.length; i++) {
      const entry = filtered[i];
      const isLast = i === filtered.length - 1;
      const connector = isLast ? '└── ' : '├── ';

      tree += `${prefix}${connector}${entry.name}\n`;

      if (entry.isDirectory()) {
        const newPrefix = prefix + (isLast ? '    ' : '│   ');
        tree += await this.buildDirectoryTree(
          path.join(dirPath, entry.name),
          maxDepth,
          currentDepth + 1,
          newPrefix
        );
      }
    }

    return tree;
  }

  private getMimeType(filePath: string): string {
    const ext = path.extname(filePath).toLowerCase();
    const mimeTypes: Record<string, string> = {
      '.json': 'application/json',
      '.md': 'text/markdown',
      '.ts': 'text/typescript',
      '.tsx': 'text/typescript',
      '.js': 'text/javascript',
      '.jsx': 'text/javascript',
      '.sql': 'text/plain',
      '.txt': 'text/plain',
    };
    return mimeTypes[ext] || 'text/plain';
  }

  async start() {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error('Hikari MCP Server running on stdio');
  }
}

// Start server if run directly
if (import.meta.url === `file://${process.argv[1]}`) {
  const projectRoot = process.cwd();
  const server = new HikariMCPServer(projectRoot);
  server.start().catch(console.error);
}
