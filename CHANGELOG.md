# Changelog

All notable changes to this project will be documented in this file.

## [1.0.0] - 2026-01-08

### Added
- **Core Bot Logic:** Initialized Discord.js client with event and command handlers.
- **Commands:**
  - `/steal`: Add emojis from other servers or URLs.
  - `/upload`: Upload image attachments as emojis with auto-resizing.
  - `/stats`: View a leaderboard of the most used emojis in the server.
  - `/remove`: Delete emojis by name or ID.
  - `/info`: Get detailed metadata about a specific emoji.
- **Events:**
  - `ready`: Sets bot presence to "Watching your emojis 🕵️" and deploys commands.
  - `interactionCreate`: Handles slash command execution.
  - `messageCreate`: Tracks emoji usage in chat for statistics.
- **Utilities:**
  - Image resizing using `sharp` to meet Discord's 256KB/128x128px limit.
  - SQLite database integration (`better-sqlite3`) for persistent usage tracking.
