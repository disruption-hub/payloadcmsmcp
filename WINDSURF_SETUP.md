# Windsurf IDE Setup Guide

This guide shows you how to install and configure the Payload CMS MCP Server with Windsurf IDE using stdio mode.

## ✅ Prerequisites

- **Node.js 18+** installed
- **Windsurf IDE** installed
- This repository cloned locally

## 🚀 Installation Steps

### 1. Install Dependencies

Navigate to the project directory and install dependencies:

```bash
cd /Users/roberskine/Sites/payloadcmsmcp
npm install
```

### 2. Verify Installation

Make sure `tsx` is installed (it should be after running `npm install`):

```bash
npx tsx --version
```

### 3. Test the Stdio Server (Optional)

You can test that the server starts correctly:

```bash
npm run stdio
```

You should see:
```
Payload CMS MCP Server running on stdio
Ready for IDE connections (Windsurf, Cursor, etc.)
```

Press `Ctrl+C` to stop it. The server will wait for input when running normally - this is expected behavior.

## ⚙️ Windsurf Configuration

### Option 1: Using the Shell Script (Recommended)

1. **Open Windsurf Settings**
   - Go to `Settings` → `MCP Servers` (or search for "MCP" in settings)

2. **Add New MCP Server**
   - Click "Add MCP Server" or the `+` button

3. **Configure the Server**
   - **Name:** `Payload CMS 3.0`
   - **Command:** `/Users/roberskine/Sites/payloadcmsmcp/run-stdio.sh`
   - **Transport:** `stdio` (should be default)

4. **Save and Restart**
   - Save the configuration
   - Restart Windsurf or reload the MCP servers

### Option 2: Using npm run stdio

If the shell script doesn't work, you can use npm directly:

1. **Open Windsurf Settings**
   - Go to `Settings` → `MCP Servers`

2. **Add New MCP Server**
   - Click "Add MCP Server" or the `+` button

3. **Configure the Server**
   - **Name:** `Payload CMS 3.0`
   - **Command:** `npm`
   - **Arguments:** `["run", "stdio"]`
   - **Working Directory:** `/Users/roberskine/Sites/payloadcmsmcp`
   - **Transport:** `stdio`

4. **Save and Restart**
   - Save the configuration
   - Restart Windsurf

### Option 3: Using npx tsx directly

For maximum compatibility:

1. **Open Windsurf Settings**
   - Go to `Settings` → `MCP Servers`

2. **Add New MCP Server**
   - Click "Add MCP Server" or the `+` button

3. **Configure the Server**
   - **Name:** `Payload CMS 3.0`
   - **Command:** `npx`
   - **Arguments:** `["tsx", "stdio-server.ts"]`
   - **Working Directory:** `/Users/roberskine/Sites/payloadcmsmcp`
   - **Transport:** `stdio`

4. **Save and Restart**
   - Save the configuration
   - Restart Windsurf

## 🧪 Testing the Integration

Once configured, you should be able to use the MCP server in Windsurf:

### Test with a Simple Echo

Ask Windsurf:
```
Use the Payload CMS MCP server to echo "Hello, World!"
```

### Validate Payload CMS Code

Ask Windsurf:
```
Use the Payload CMS MCP server to validate this collection code:

export const Posts = {
  slug: 'posts',
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    }
  ]
}
```

### Generate a Collection

Ask Windsurf:
```
Use the Payload CMS MCP server to generate a collection for blog posts with title, content, and author fields.
```

## 📋 Available Tools

Once connected, you'll have access to these tools:

- **`echo`** - Test the connection
- **`validate`** - Validate Payload CMS code
- **`query`** - Query validation rules and best practices
- **`mcp_query`** - Execute SQL-like queries
- **`generate_template`** - Generate code templates
- **`generate_collection`** - Generate complete collections
- **`generate_field`** - Generate field definitions
- **`scaffold_project`** - Scaffold entire projects

## 🐛 Troubleshooting

### Server Not Starting

**Check Node.js version:**
```bash
node --version  # Should be 18 or higher
```

**Check if tsx is installed:**
```bash
cd /Users/roberskine/Sites/payloadcmsmcp
npx tsx --version
```

**Reinstall dependencies:**
```bash
cd /Users/roberskine/Sites/payloadcmsmcp
rm -rf node_modules package-lock.json
npm install
```

### Server Not Appearing in Windsurf

1. Make sure you saved the MCP server configuration
2. Restart Windsurf completely
3. Check Windsurf's developer console for error messages
4. Verify the file paths are absolute, not relative

### Permission Errors

Make sure the shell script is executable:
```bash
chmod +x /Users/roberskine/Sites/payloadcmsmcp/run-stdio.sh
```

### "Cannot find module" Errors

Make sure you're in the correct directory and dependencies are installed:
```bash
cd /Users/roberskine/Sites/payloadcmsmcp
npm install
```

## 📖 Example Configuration Files

### Windsurf MCP Settings (JSON format)

If Windsurf uses a JSON configuration file, it might look like this:

```json
{
  "mcpServers": {
    "payload-cms": {
      "command": "/Users/roberskine/Sites/payloadcmsmcp/run-stdio.sh",
      "transport": "stdio"
    }
  }
}
```

Or with npm:

```json
{
  "mcpServers": {
    "payload-cms": {
      "command": "npm",
      "args": ["run", "stdio"],
      "cwd": "/Users/roberskine/Sites/payloadcmsmcp",
      "transport": "stdio"
    }
  }
}
```

## 🎉 Success!

If everything is working, you should see the Payload CMS MCP server available in Windsurf's MCP servers list, and you can use it to generate, validate, and scaffold Payload CMS projects!

## 💡 Tips

1. **Use descriptive prompts**: The more detail you provide, the better the generated code
2. **Validate after generating**: Always validate generated code before using it
3. **Query for best practices**: Use the `query` tool to learn Payload CMS best practices
4. **Start small**: Test with simple collections before scaffolding entire projects

## 🔗 Additional Resources

- [Payload CMS Documentation](https://payloadcms.com/docs)
- [MCP Specification](https://modelcontextprotocol.io/)
- [Project Repository](https://github.com/Matmax-Worldwide/payloadcmsmcp)
