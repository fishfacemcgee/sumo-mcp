import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { loadConfig } from './config.js'
import { SumoClient } from './client.js'
import { registerSearchTool } from './tools/search.js'
import { registerRecordsTool } from './tools/records.js'
import { registerCollectorTools } from './tools/collectors.js'

const config = loadConfig()
const client = new SumoClient(config)

const server = new McpServer({
  name: 'sumo-mcp',
  version: '1.0.0',
})

registerSearchTool(server, client)
registerRecordsTool(server, client)
registerCollectorTools(server, client)

const transport = new StdioServerTransport()
await server.connect(transport)
console.error('sumo-mcp server started')
