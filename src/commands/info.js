const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('info')
        .setDescription('Get detailed information about an emoji')
        .addStringOption(option => 
            option.setName('emoji')
                .setDescription('The emoji to inspect')
                .setRequired(true)),
    async execute(interaction) {
        const emojiInput = interaction.options.getString('emoji');
        let targetEmoji;

        // Try to find by ID from custom emoji string
        const match = emojiInput.match(/:(\d+)>/);
        if (match) {
            targetEmoji = interaction.guild.emojis.cache.get(match[1]);
        } else {
             // Try to find by name
             targetEmoji = interaction.guild.emojis.cache.find(e => e.name.toLowerCase() === emojiInput.toLowerCase());
        }

        if (!targetEmoji) {
             return interaction.reply({ content: '❌ Could not find that emoji in this server.', ephemeral: true });
        }

        // Fetch author if possible (requires Manage Emojis permission usually, or if the bot added it)
        let author = 'Unknown';
        try {
            const fetchedEmoji = await targetEmoji.fetchAuthor();
            author = fetchedEmoji.tag;
        } catch (e) {
            // Ignore error if we can't fetch author
        }

        const embed = new EmbedBuilder()
            .setTitle(`Emoji Info: ${targetEmoji.name}`)
            .setThumbnail(targetEmoji.url)
            .setColor(0x0099FF)
            .addFields(
                { name: 'Name', value: `\`${targetEmoji.name}\``, inline: true },
                { name: 'ID', value: `\`${targetEmoji.id}\``, inline: true },
                { name: 'Animated?', value: targetEmoji.animated ? 'Yes' : 'No', inline: true },
                { name: 'Created At', value: `<t:${Math.floor(targetEmoji.createdTimestamp / 1000)}:R>`, inline: true },
                { name: 'Author', value: author, inline: true },
                { name: 'Identifier', value: `\`<:${targetEmoji.name}:${targetEmoji.id}>\
``, inline: true }
            )
            .setFooter({ text: `Requested by ${interaction.user.tag}` });

        await interaction.reply({ embeds: [embed] });
    },
};
