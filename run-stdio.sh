#!/bin/bash
# Payload CMS MCP Server - Stdio Launcher
# This script runs the MCP server in stdio mode for IDE integrations

cd "$(dirname "$0")"
exec npx tsx stdio-server.ts
