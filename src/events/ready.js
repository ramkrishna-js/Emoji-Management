const { Events, ActivityType } = require('discord.js');
const { deployCommands } = require('../utils/deploy');

module.exports = {
    name: Events.ClientReady,
    once: true,
    async execute(client) {
        await deployCommands(client);
        console.log(`Ready! Logged in as ${client.user.tag}`);
        
        client.user.setPresence({
            activities: [{ name: 'your emojis 🕵️', type: ActivityType.Watching }],
            status: 'online',
        });
    },
};
