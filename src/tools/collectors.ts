import { z } from 'zod'
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import type { SumoClient } from '../client.js'
import { formatToolError } from './error.js'

export function registerCollectorTools(server: McpServer, client: SumoClient) {
  server.tool(
    'list_collectors',
    'List all Sumologic collectors with their status.',
    {},
    async () => {
      try {
        const collectors = await client.listCollectors()

        if (collectors.length === 0) {
          return { content: [{ type: 'text' as const, text: 'No collectors found.' }] }
        }

        const header = 'ID\tName\tType\tAlive'
        const rows = collectors.map((c) => `${c.id}\t${c.name}\t${c.collectorType}\t${c.alive}`)
        const output = `${collectors.length} collectors:\n\n${[header, ...rows].join('\n')}`

        return { content: [{ type: 'text' as const, text: output }] }
      } catch (err) {
        return formatToolError(err)
      }
    }
  )

  server.tool(
    'get_collector',
    'Get details of a specific Sumologic collector by ID.',
    {
      id: z.number().describe('The numeric ID of the collector'),
    },
    async ({ id }) => {
      try {
        const collector = await client.getCollector(id)
        return { content: [{ type: 'text' as const, text: JSON.stringify(collector, null, 2) }] }
      } catch (err) {
        return formatToolError(err)
      }
    }
  )
}
