#!/usr/bin/env node

/**
 * Hikari MCP Server for Claude Code
 * Provides project context and tools to Claude
 */

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ListResourcesRequestSchema,
  ReadResourceRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';
import { readFileSync, readdirSync, statSync } from 'fs';
import { join, relative, extname } from 'path';

const PROJECT_ROOT = process.env.PROJECT_ROOT || process.cwd();

const server = new Server(
  {
    name: 'hikari-mcp',
    version: '1.0.0',
  },
  {
    capabilities: {
      tools: {},
      resources: {},
    },
  }
);

// List available tools
server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: 'read_file',
      description: 'Read a file from the Hikari project',
      inputSchema: {
        type: 'object',
        properties: {
          path: {
            type: 'string',
            description: 'Relative path from project root',
          },
        },
        required: ['path'],
      },
    },
    {
      name: 'list_directory',
      description: 'List contents of a directory',
      inputSchema: {
        type: 'object',
        properties: {
          path: {
            type: 'string',
            description: 'Relative directory path',
            default: '.',
          },
          recursive: {
            type: 'boolean',
            description: 'Recursively list subdirectories',
            default: false,
          },
        },
      },
    },
    {
      name: 'get_project_info',
      description: 'Get Hikari project information (dependencies, scripts, structure)',
      inputSchema: {
        type: 'object',
        properties: {},
      },
    },
    {
      name: 'search_files',
      description: 'Search for files by name pattern',
      inputSchema: {
        type: 'object',
        properties: {
          pattern: {
            type: 'string',
            description: 'File name pattern (e.g., "*.tsx", "api")',
          },
          directory: {
            type: 'string',
            description: 'Directory to search in',
            default: '.',
          },
        },
        required: ['pattern'],
      },
    },
    {
      name: 'analyze_component',
      description: 'Analyze a React/Next.js component',
      inputSchema: {
        type: 'object',
        properties: {
          path: {
            type: 'string',
            description: 'Path to component file',
          },
        },
        required: ['path'],
      },
    },
  ],
}));

// Handle tool calls
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    switch (name) {
      case 'read_file': {
        const filePath = join(PROJECT_ROOT, args.path);
        const content = readFileSync(filePath, 'utf-8');
        return {
          content: [{ type: 'text', text: content }],
        };
      }

      case 'list_directory': {
        const dirPath = join(PROJECT_ROOT, args.path || '.');
        const files = listDirectory(dirPath, args.recursive || false);
        return {
          content: [{ type: 'text', text: JSON.stringify(files, null, 2) }],
        };
      }

      case 'get_project_info': {
        const packageJson = JSON.parse(
          readFileSync(join(PROJECT_ROOT, 'package.json'), 'utf-8')
        );

        const info = {
          name: packageJson.name || 'Hikari',
          description: 'Next.js 14 SaaS Starter with Supabase, Stripe, and tRPC',
          framework: 'Next.js 14 (App Router)',
          language: 'TypeScript',
          dependencies: Object.keys(packageJson.dependencies || {}).slice(0, 20),
          devDependencies: Object.keys(packageJson.devDependencies || {}).slice(0, 10),
          scripts: packageJson.scripts,
          structure: getProjectStructure(),
        };

        return {
          content: [{ type: 'text', text: JSON.stringify(info, null, 2) }],
        };
      }

      case 'search_files': {
        const results = searchFiles(
          args.directory || '.',
          args.pattern
        );
        return {
          content: [{ type: 'text', text: JSON.stringify(results, null, 2) }],
        };
      }

      case 'analyze_component': {
        const filePath = join(PROJECT_ROOT, args.path);
        const content = readFileSync(filePath, 'utf-8');
        const analysis = analyzeComponent(content, args.path);
        return {
          content: [{ type: 'text', text: JSON.stringify(analysis, null, 2) }],
        };
      }

      default:
        throw new Error(`Unknown tool: ${name}`);
    }
  } catch (error) {
    return {
      content: [
        {
          type: 'text',
          text: `Error: ${error.message}`,
        },
      ],
      isError: true,
    };
  }
});

// List resources
server.setRequestHandler(ListResourcesRequestSchema, async () => ({
  resources: [
    {
      uri: 'file://package.json',
      name: 'Package Configuration',
      mimeType: 'application/json',
      description: 'Project dependencies and scripts',
    },
    {
      uri: 'file://tsconfig.json',
      name: 'TypeScript Configuration',
      mimeType: 'application/json',
    },
    {
      uri: 'file://next.config.mjs',
      name: 'Next.js Configuration',
      mimeType: 'application/javascript',
    },
    {
      uri: 'file://tailwind.config.js',
      name: 'Tailwind Configuration',
      mimeType: 'application/javascript',
    },
    {
      uri: 'file://schema.sql',
      name: 'Database Schema',
      mimeType: 'text/plain',
      description: 'Supabase database schema',
    },
  ],
}));

// Read resources
server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
  const uri = request.params.uri;
  const filePath = uri.replace('file://', '');
  const fullPath = join(PROJECT_ROOT, filePath);

  const content = readFileSync(fullPath, 'utf-8');
  return {
    contents: [
      {
        uri,
        mimeType: getMimeType(filePath),
        text: content,
      },
    ],
  };
});

// Helper functions
function listDirectory(dirPath, recursive, depth = 0, maxDepth = 3) {
  if (depth > maxDepth) return [];

  const entries = readdirSync(dirPath, { withFileTypes: true });
  const result = [];

  for (const entry of entries) {
    // Skip common ignore patterns
    if (
      entry.name.startsWith('.') ||
      entry.name === 'node_modules' ||
      entry.name === 'dist' ||
      entry.name === 'build'
    ) {
      continue;
    }

    const fullPath = join(dirPath, entry.name);
    const relativePath = relative(PROJECT_ROOT, fullPath);

    if (entry.isDirectory()) {
      result.push({
        type: 'directory',
        name: entry.name,
        path: relativePath,
      });

      if (recursive) {
        const children = listDirectory(fullPath, recursive, depth + 1, maxDepth);
        result.push(...children);
      }
    } else {
      result.push({
        type: 'file',
        name: entry.name,
        path: relativePath,
        extension: extname(entry.name),
      });
    }
  }

  return result;
}

function searchFiles(directory, pattern) {
  const dirPath = join(PROJECT_ROOT, directory);
  const regex = new RegExp(pattern.replace(/\*/g, '.*'));
  const results = [];

  function search(dir) {
    const entries = readdirSync(dir, { withFileTypes: true });

    for (const entry of entries) {
      if (
        entry.name.startsWith('.') ||
        entry.name === 'node_modules' ||
        entry.name === 'dist'
      ) {
        continue;
      }

      const fullPath = join(dir, entry.name);

      if (entry.isDirectory()) {
        search(fullPath);
      } else if (regex.test(entry.name)) {
        results.push(relative(PROJECT_ROOT, fullPath));
      }
    }
  }

  search(dirPath);
  return results;
}

function analyzeComponent(content, filePath) {
  const analysis = {
    file: filePath,
    type: 'unknown',
    imports: [],
    exports: [],
    hooks: [],
    components: [],
    isServerComponent: false,
    isClientComponent: false,
  };

  // Detect component type
  if (content.includes("'use client'") || content.includes('"use client"')) {
    analysis.isClientComponent = true;
    analysis.type = 'client-component';
  } else if (
    content.includes('async function') &&
    (filePath.includes('app/') || filePath.includes('page.tsx'))
  ) {
    analysis.isServerComponent = true;
    analysis.type = 'server-component';
  }

  // Extract imports
  const importMatches = content.matchAll(/import\s+.*?\s+from\s+['"](.+?)['"]/g);
  for (const match of importMatches) {
    analysis.imports.push(match[1]);
  }

  // Extract hooks
  const hookMatches = content.matchAll(/use([A-Z]\w+)/g);
  for (const match of hookMatches) {
    if (!analysis.hooks.includes(match[0])) {
      analysis.hooks.push(match[0]);
    }
  }

  // Extract component names
  const componentMatches = content.matchAll(
    /(?:export\s+)?(?:default\s+)?(?:function|const)\s+([A-Z]\w+)/g
  );
  for (const match of componentMatches) {
    analysis.components.push(match[1]);
  }

  // Check for exports
  if (content.includes('export default')) {
    analysis.exports.push('default');
  }
  if (content.includes('export {')) {
    analysis.exports.push('named');
  }

  return analysis;
}

function getProjectStructure() {
  return {
    'app/': 'Next.js App Router pages and layouts',
    'components/': 'Reusable React components',
    'utils/': 'Utility functions and helpers',
    'lib/': 'Library code',
    'types/': 'TypeScript type definitions',
    'config/': 'Configuration files',
    'server/': 'Server-side code (tRPC)',
    'supabase/': 'Supabase migrations and config',
    'public/': 'Static assets',
  };
}

function getMimeType(filePath) {
  const ext = extname(filePath).toLowerCase();
  const mimeTypes = {
    '.json': 'application/json',
    '.js': 'application/javascript',
    '.mjs': 'application/javascript',
    '.ts': 'text/typescript',
    '.tsx': 'text/typescript',
    '.md': 'text/markdown',
    '.sql': 'text/plain',
    '.css': 'text/css',
  };
  return mimeTypes[ext] || 'text/plain';
}

// Start server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('Hikari MCP Server running');
}

main().catch(console.error);
