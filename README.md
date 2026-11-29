# samemory

agentの共有メモリをMCPサーバーにするためのツール

# Install

- Claude Code

```json
{
  "mcpServers": {
    "samemory": {
      "type": "stdio",
      "command": "bunx",
      "args": ["samemory"]
    }
  }
}
```

- Codex

```toml
[mcp_servers.samemory]
command = "bunx"
args = ["samemory"]
enabled = true
```

- OpenCode

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "samemory": {
      "type": "local",
      "command": ["bunx", "samemory"],
      "enabled": true
    }
  }
}
```

# 記憶の保存形式

```json
{
  "id": "string",
  "category": "lessons | patterns | context| commands| preferences",
  "tags": "string[]",
  "created": "isoDatetime",
  "agent": "string",
  "title": "string",
  "summary": "string",
  "content": "string"
}
```
