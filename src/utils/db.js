const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, '../../emojis.db'));

// Initialize table
db.prepare(`
  CREATE TABLE IF NOT EXISTS emoji_stats (
    guild_id TEXT,
    emoji_id TEXT,
    emoji_name TEXT,
    count INTEGER DEFAULT 0,
    PRIMARY KEY (guild_id, emoji_id)
  )
`).run();

module.exports = {
  incrementEmoji: (guildId, emojiId, emojiName) => {
    const stmt = db.prepare(`
      INSERT INTO emoji_stats (guild_id, emoji_id, emoji_name, count)
      VALUES (?, ?, ?, 1)
      ON CONFLICT(guild_id, emoji_id) DO UPDATE SET
      count = count + 1,
      emoji_name = excluded.emoji_name
    `);
    stmt.run(guildId, emojiId, emojiName);
  },

  getTopEmojis: (guildId, limit = 10) => {
    const stmt = db.prepare(`
      SELECT emoji_name, count, emoji_id
      FROM emoji_stats
      WHERE guild_id = ?
      ORDER BY count DESC
      LIMIT ?
    `);
    return stmt.all(guildId, limit);
  }
};
