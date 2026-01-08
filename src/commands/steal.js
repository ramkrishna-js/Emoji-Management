const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { resizeImage } = require('../utils/image');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('steal')
        .setDescription('Steal an emoji from another server or URL')
        .addStringOption(option => 
            option.setName('emoji')
                .setDescription('The emoji or URL to steal')
                .setRequired(true))
        .addStringOption(option => 
            option.setName('name')
                .setDescription('Name for the new emoji (optional)'))
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageEmojisAndStickers),
    async execute(interaction) {
        await interaction.deferReply();

        const emojiInput = interaction.options.getString('emoji');
        let name = interaction.options.getString('name');
        let url;

        // Check if input is a custom emoji
        const emojiRegex = /<a?:(\w+):(\d+)>/;
        const match = emojiInput.match(emojiRegex);

        if (match) {
            // It's a custom emoji
            const isAnimated = emojiInput.startsWith('<a:');
            name = name || match[1];
            url = `https://cdn.discordapp.com/emojis/${match[2]}.${isAnimated ? 'gif' : 'png'}`;
        } else if (emojiInput.startsWith('http')) {
            // It's a URL
            url = emojiInput;
            if (!name) {
                // Try to infer name from URL or use default
                name = 'stolen_emoji';
            }
        } else {
            return interaction.editReply('Invalid input. Please provide a custom emoji or a valid image URL.');
        }

        try {
            // Fetch image
            const response = await fetch(url);
            if (!response.ok) throw new Error('Failed to fetch image.');
            const arrayBuffer = await response.arrayBuffer();
            const buffer = Buffer.from(arrayBuffer);

            // Resize image
            const resizedBuffer = await resizeImage(buffer);

            // Create emoji
            const emoji = await interaction.guild.emojis.create({ attachment: resizedBuffer, name: name });

            await interaction.editReply(`Successfully stole ${emoji}!`);
        } catch (error) {
            console.error(error);
            await interaction.editReply(`Failed to steal emoji: ${error.message}`);
        }
    },
};
