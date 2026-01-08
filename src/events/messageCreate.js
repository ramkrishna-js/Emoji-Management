const { Events } = require('discord.js');
const { incrementEmoji } = require('../utils/db');

module.exports = {
    name: Events.MessageCreate,
    execute(message) {
        if (message.author.bot) return;

        // Regex to find custom emojis: <:name:id> or <a:name:id>
        const emojiRegex = /<a?:(\w+):(\d+)>/g;
        let match;

        while ((match = emojiRegex.exec(message.content)) !== null) {
            const emojiName = match[1];
            const emojiId = match[2];
            
            // Increment count in DB
            incrementEmoji(message.guildId, emojiId, emojiName);
        }
    },
};
